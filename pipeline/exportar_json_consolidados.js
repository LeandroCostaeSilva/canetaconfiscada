const fs = require('fs');
const path = require('path');

const rawCode = fs.readFileSync(path.join(__dirname, '..', 'raw_eventos.js'), 'utf8');
const evs = eval(rawCode.replace('console.log(JSON.stringify(evs));', 'evs'));

const dest = path.join(__dirname, 'data', 'eventos_consolidados.json');
fs.writeFileSync(dest, JSON.stringify(evs, null, 2), 'utf8');
console.log(`Sucesso: ${evs.length} eventos exportados para ${dest}`);
