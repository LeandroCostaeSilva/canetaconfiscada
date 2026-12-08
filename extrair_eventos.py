import json
import re

with open("apps/web/src/lib/eventosService.ts", "r", encoding="utf-8") as f:
    code = f.read()

# Vamos extrair a lista EVENTOS_CONSOLIDADOS
# O início é: export const EVENTOS_CONSOLIDADOS: EventoExibicao[] = [
start_idx = code.find("export const EVENTOS_CONSOLIDADOS: EventoExibicao[] = [")
if start_idx != -1:
    list_str = code[start_idx + len("export const EVENTOS_CONSOLIDADOS: EventoExibicao[] = "):]
    # Encontrar o fim da lista: ];
    # Vamos usar regex para capturar cada objeto ou fazer uma limpeza de TS para JSON
    end_idx = list_str.find("];")
    raw_array = list_str[:end_idx + 1]
    
    # Salvar para inspecionar
    with open("raw_eventos.js", "w", encoding="utf-8") as out:
        out.write("const evs = " + raw_array + ";\nconsole.log(JSON.stringify(evs));\n")

print("Arquivo raw_eventos.js gerado")
