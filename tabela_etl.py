import json
import re

with open("pipeline/paraguayan_events.json", "r", encoding="utf-8") as f:
    paraguay_events = json.load(f)

# Carregar eventos 1 a 20 de eventosService.ts
with open("raw_eventos.js", "r", encoding="utf-8") as f:
    content = f.read()

# Vamos avaliar usando node
print("Total eventos paraguaios:", len(paraguay_events))
