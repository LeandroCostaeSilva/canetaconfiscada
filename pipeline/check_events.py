import re

with open("apps/web/src/lib/eventosService.ts", "r", encoding="utf-8") as f:
    content = f.read()

matches = re.findall(r'codigo_publico:\s*"([^"]+)"', content)
print(f"Total events in eventosService.ts: {len(matches)}")
for idx, code in enumerate(matches, 1):
    print(f"{idx}: {code}")
