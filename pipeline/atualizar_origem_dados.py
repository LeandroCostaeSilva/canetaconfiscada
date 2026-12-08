import json
import re
import os

EVENTOS_NACIONAIS = {
    "EVT-2026-000055", # São Paulo / Mooca - Lab artesanal de envase clandestino
    "EVT-2026-000015", # Rio de Janeiro / Tijuca - Drogaria e farmácia de manipulação
    "EVT-2026-000041", # Belo Horizonte / Lourdes - Clínica de estética com manipulação ilícita
    "EVT-2026-000120", # Brasília / DF - Fórmulas magistrais manipuladas irregularmente
    "EVT-2026-000118", # Belém / PA - Fórmulas exclusivas manipuladas em consultório
    "EVT-2026-000116", # Fortaleza / CE - Envase e circulação regional (SlimPen Nordeste)
    "EVT-2026-000117", # Cuiabá / MT - Envase para academias (LipoPen MT)
}

def classificar_origem(cod_evento, produto):
    if cod_evento in EVENTOS_NACIONAIS:
        return "nacional"
    return "exterior"

def atualizar_eventos_consolidados_json(json_path):
    with open(json_path, "r", encoding="utf-8") as f:
        eventos = json.load(f)
    
    total_nac = 0
    total_ext = 0
    for e in eventos:
        cod = e.get("codigo_publico", "")
        for p in e.get("produtos", []):
            orig = classificar_origem(cod, p)
            p["origem_fabricacao"] = orig
            if orig == "nacional":
                total_nac += p.get("quantidade", 0)
            else:
                total_ext += p.get("quantidade", 0)
                
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(eventos, f, ensure_ascii=False, indent=2)
    print(f"Atualizado {json_path}: Nac={total_nac}, Ext={total_ext}")
    return eventos

def atualizar_codigo_js_ou_ts(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Vamos analisar os eventos em blocos de evento ou usar json reconstruído se for raw_eventos.js
    # Em raw_eventos.js: "const evs = [ ... ];"
    # Em eventosService.ts: "export const EVENTOS_CONSOLIDADOS: EventoExibicao[] = [ ... ];"
    
    # Podemos parsear via regex cada bloco de produto dentro de cada evento
    # Uma forma limpa e 100% segura é encontrar cada evento pelo codigo_publico: "EVT-..."
    # e dentro dele encontrar cada bloco de produto: { nome: ..., situacao: ... }
    # e adicionar origem_fabricacao: "nacional" ou "exterior",
    
    # Vamos verificar se o arquivo já tem origem_fabricacao
    if "origem_fabricacao" in content:
        print(f"{file_path} já contém origem_fabricacao, ignorando ou atualizando.")
        return

    # Vamos iterar por eventos
    # Divide por "codigo_publico:"
    partes = content.split("codigo_publico:")
    header = partes[0]
    novas_partes = [header]

    for p_bloco in partes[1:]:
        match_cod = re.search(r'["\'](EVT-[0-9]{4}-[0-9]+)["\']', p_bloco)
        if not match_cod:
            novas_partes.append(p_bloco)
            continue
        cod = match_cod.group(1)
        origem = "nacional" if cod in EVENTOS_NACIONAIS else "exterior"

        # Agora dentro deste p_bloco, vamos procurar onde tem `forma_farmaceutica:` ou `situacao:`
        # Em cada produto, inserimos `origem_fabricacao: "${origem}",`
        # Exemplo de produto:
        # {
        #   nome: "...",
        #   ...
        #   situacao: "...",
        # }
        # Podemos adicionar antes ou depois de situacao
        
        # Vamos usar uma substituição segura: logo após `situacao:` ... \n
        def repl_prod(m):
            indent = m.group(1)
            resto_situacao = m.group(2)
            return f'{indent}situacao:{resto_situacao}\n{indent}origem_fabricacao: "{origem}",'

        # Padrão: (\s+)situacao:([^\n]+)
        # Atenção: não substituir fora de produtos se houver
        bloco_atualizado = re.sub(r'(\s+)situacao:([^\n]+)', repl_prod, p_bloco)
        novas_partes.append(bloco_atualizado)

    novo_conteudo = "codigo_publico:".join(novas_partes)
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(novo_conteudo)
    print(f"Atualizado {file_path}")

if __name__ == "__main__":
    raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    json_path = os.path.join(raiz, "pipeline", "data", "eventos_consolidados.json")
    raw_path = os.path.join(raiz, "raw_eventos.js")
    service_path = os.path.join(raiz, "apps", "web", "src", "lib", "eventosService.ts")

    atualizar_eventos_consolidados_json(json_path)
    atualizar_codigo_js_ou_ts(raw_path)
    atualizar_codigo_js_ou_ts(service_path)
