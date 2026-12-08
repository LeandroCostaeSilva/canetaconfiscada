import json
import os

caminho = os.path.join(os.path.dirname(__file__), "data", "eventos_consolidados.json")
with open(caminho, "r", encoding="utf-8") as f:
    eventos = json.load(f)

def definir_origem(evento, produto):
    cod = evento.get("codigo_publico", "")
    nome = (produto.get("nome") or "").lower()
    marca = (produto.get("marca") or "").lower()
    sit = (produto.get("situacao") or "").lower()
    
    # Eventos de produção/manipulação/envase nacional
    eventos_nacionais = {
        "EVT-2026-000055", # São Paulo / Mooca - Lab artesanal de envase clandestino
        "EVT-2026-000015", # Rio de Janeiro / Tijuca - Drogaria e farmácia de manipulação
        "EVT-2026-000041", # Belo Horizonte / Lourdes - Clínica de estética com manipulação ilícita
        "EVT-2026-000120", # Brasília / DF - Fórmulas magistrais manipuladas irregularmente
        "EVT-2026-000118", # Belém / PA - Fórmulas exclusivas manipuladas em consultório
        "EVT-2026-000116", # Fortaleza / CE - Envase e circulação regional (SlimPen Nordeste)
        "EVT-2026-000117", # Cuiabá / MT - Envase para academias (LipoPen MT)
    }
    
    if cod in eventos_nacionais:
        return "nacional"
    return "exterior"

total_nac = 0
total_ext = 0
produtos_nacionais = []
produtos_exteriores = []

for e in eventos:
    for p in e.get("produtos", []):
        orig = definir_origem(e, p)
        p["origem_fabricacao"] = orig
        qtd = p.get("quantidade", 0)
        if orig == "nacional":
            total_nac += qtd
            produtos_nacionais.append((e["codigo_publico"], e["municipio"], p["nome"], qtd))
        else:
            total_ext += qtd
            produtos_exteriores.append((e["codigo_publico"], e["municipio"], p["nome"], qtd))

print("=== PRODUTOS DE FABRICAÇÃO NACIONAL ===")
for item in produtos_nacionais:
    print(f"[{item[0]}] {item[1]}: {item[2]} ({item[3]} un)")

print(f"\nTotal Nacional: {total_nac} un")
print(f"Total Exterior: {total_ext} un")
print(f"Total Geral: {total_nac + total_ext} un")
print(f"Percentual Nacional: {(total_nac / (total_nac + total_ext)) * 100:.1f}%")
print(f"Percentual Exterior: {(total_ext / (total_nac + total_ext)) * 100:.1f}%")
