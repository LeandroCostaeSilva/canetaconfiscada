const fs = require('fs');

const code = fs.readFileSync('raw_eventos.js', 'utf8');
const evs = eval(code.replace('console.log(JSON.stringify(evs));', 'evs'));

const regexParaguaia = /t36|j36|lipoless|tirzec|gluconex|glucone|tirzedral|tirzedra|\btg\b|synedica|rapha|slimex|tirzepatide there|tirzemax/i;

console.log("=== RELATÓRIO DE AUDITORIA ETL: 34 EVENTOS CONSOLIDADOS ===");
console.log("ID | Código | Data | UF | Município | Camada | Paraguaias GLP-1 | Outras GLP-1 | Peptídeos Fora | Total");

let totalParagGlp1Geral = 0;
let totalOutrasGlp1Geral = 0;
let totalPeptideosGeral = 0;

evs.forEach((ev) => {
  let paragGlp1 = 0;
  let outrasGlp1 = 0;
  let pept = 0;

  ev.produtos.forEach((p) => {
    const isParag = regexParaguaia.test((p.marca || '') + ' ' + (p.nome || ''));
    if (p.categoria === 'nucleo_glp1') {
      if (isParag) {
        paragGlp1 += p.quantidade;
      } else {
        outrasGlp1 += p.quantidade;
      }
    } else if (p.categoria === 'peptideo_fora_nucleo') {
      pept += p.quantidade;
    }
  });

  totalParagGlp1Geral += paragGlp1;
  totalOutrasGlp1Geral += outrasGlp1;
  totalPeptideosGeral += pept;

  const totalEv = paragGlp1 + outrasGlp1 + pept;
  console.log(`${ev.id.padEnd(3)}| ${ev.codigo_publico} | ${ev.data_fato} | ${ev.uf_sigla} | ${ev.municipio.padEnd(16)} | ${ev.camada.padEnd(11)} | ${String(paragGlp1).padStart(7)} | ${String(outrasGlp1).padStart(7)} | ${String(pept).padStart(7)} | ${String(totalEv).padStart(7)}`);
});

console.log("--------------------------------------------------------------------------------------------------");
console.log(`TOTAIS GERAIS:`);
console.log(`- Canetas Paraguaias (núcleo GLP-1): ${totalParagGlp1Geral.toLocaleString('pt-BR')} unidades`);
console.log(`- Outros Produtos do Núcleo GLP-1 (Ozempic/Mounjaro falsificados): ${totalOutrasGlp1Geral.toLocaleString('pt-BR')} unidades`);
console.log(`- Total Núcleo GLP-1 (Paraguaias + Outras): ${(totalParagGlp1Geral + totalOutrasGlp1Geral).toLocaleString('pt-BR')} unidades`);
console.log(`- Peptídeos Fora do Núcleo (BPC-157, TB-500, etc): ${totalPeptideosGeral.toLocaleString('pt-BR')} unidades`);
console.log(`- Total Geral de Unidades: ${(totalParagGlp1Geral + totalOutrasGlp1Geral + totalPeptideosGeral).toLocaleString('pt-BR')} unidades`);
