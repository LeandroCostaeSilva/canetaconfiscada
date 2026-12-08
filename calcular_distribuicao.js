const fs = require('fs');

// Ler raw_eventos.js
const code = fs.readFileSync('raw_eventos.js', 'utf8');
const evs = eval(code.replace('console.log(JSON.stringify(evs));', 'evs'));

console.log('Total eventos em EVENTOS_CONSOLIDADOS:', evs.length);

const meses = [
  "2025-10", "2025-11", "2025-12", "2026-01",
  "2026-02", "2026-03", "2026-04", "2026-05",
  "2026-06", "2026-07", "2026-08", "2026-09",
];

const regexParaguaia = /t36|j36|lipoless|tirzec|gluconex|glucone|tirzedral|tirzedra|\btg\b|synedica|rapha|slimex|tirzepatide there|tirzemax/i;

const resultado = meses.map((mes) => {
  const eventosNoMes = evs.filter((e) => e.data_fato && e.data_fato.startsWith(mes));
  
  let glp1_total = 0;
  let glp1_paraguaias = 0;
  let glp1_outras = 0;
  let peptideos = 0;
  let fisicas = 0;
  let regulatorias = 0;
  let judiciais = 0;

  eventosNoMes.forEach((ev) => {
    if (ev.camada === 'fisica') fisicas++;
    if (ev.camada === 'regulatoria') regulatorias++;
    if (ev.camada === 'judicial') judiciais++;

    ev.produtos.forEach((p) => {
      const isParag = regexParaguaia.test((p.marca || '') + ' ' + (p.nome || ''));
      if (p.categoria === 'nucleo_glp1') {
        glp1_total += p.quantidade;
        if (isParag) {
          glp1_paraguaias += p.quantidade;
        } else {
          glp1_outras += p.quantidade;
        }
      } else if (p.categoria === 'peptideo_fora_nucleo') {
        peptideos += p.quantidade;
      }
    });
  });

  return {
    mes,
    eventos: eventosNoMes.length,
    glp1_total,
    glp1_paraguaias,
    glp1_outras,
    peptideos,
    fisicas,
    regulatorias,
    judiciais
  };
});

console.log(JSON.stringify(resultado, null, 2));
