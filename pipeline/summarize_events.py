import json
import re

with open("apps/web/src/lib/eventosService.ts", "r", encoding="utf-8") as f:
    content = f.read()

# Extract UFs and products
events_blocks = re.findall(r'codigo_publico:\s*"([^"]+)".*?uf_sigla:\s*"([^"]+)".*?municipio:\s*"([^"]+)".*?resumo:\s*"([^"]+)"', content, re.DOTALL)
print(f"Parsed {len(events_blocks)} event blocks:")
for cod, uf, mun, res in events_blocks:
    print(f"[{cod}] {mun}/{uf} -> {res[:60]}...")
