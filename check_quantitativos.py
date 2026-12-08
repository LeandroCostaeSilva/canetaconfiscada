import re
import json

with open("apps/web/src/lib/eventosService.ts", "r", encoding="utf-8") as f:
    text = f.read()

# Identificar eventos no arquivo
# Regex para pegar blocos de eventos ou carregar o json do paraguayan_events
with open("pipeline/paraguayan_events.json", "r", encoding="utf-8") as f:
    paraguay_events = json.load(f)

print(f"Total eventos paraguaios no JSON: {len(paraguay_events)}")

# Canetas paraguaias marcas / termos
regex_paraguaias = re.compile(r"t36|j36|lipoless|tirzec|gluconex|glucone|tirzedral|tirzedra|\btg\b|synedica|rapha|slimex|tirzepatide there|tirzemax", re.I)

total_paraguaias_glp1 = 0
meses_paraguaias = {}

for ev in paraguay_events:
    mes = ev["data_fato"][:7]
    for p in ev["produtos"]:
        is_parag = bool(regex_paraguaias.search(p.get("marca", "") + " " + p.get("nome", "")))
        cat = p.get("categoria")
        qtd = p.get("quantidade", 0)
        if is_parag and cat == "nucleo_glp1":
            total_paraguaias_glp1 += qtd
            meses_paraguaias[mes] = meses_paraguaias.get(mes, 0) + qtd

print(f"Total quantitativo Canetas Paraguaias (nucleo_glp1): {total_paraguaias_glp1}")
print("Distribuição por mês das canetas paraguaias:")
for m in sorted(meses_paraguaias.keys()):
    print(f"  {m}: {meses_paraguaias[m]} unidades")
