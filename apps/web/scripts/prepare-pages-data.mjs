import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(webRoot, "..", "..");

const jsonPath = path.join(repoRoot, "pipeline", "data", "eventos_consolidados.json");
const outDir = path.join(webRoot, "public", "static-api");

const JANELA_12_MESES = [
  "2026-01", "2026-02", "2026-03", "2026-04",
  "2026-05", "2026-06", "2026-07", "2026-08",
  "2026-09", "2026-10", "2026-11", "2026-12",
];
const DATA_CORTE_12_MESES = "2026-01-01";
const REGEX_CANETAS_PARAGUAIAS =
  /t36|j36|lipoless|tirzec|gluconex|glucone|tirzedral|tirzedra|\bt\.?\s?g\.?\b|synedica|rapha|slimex|tirzepatide there|tirzemax|tz gold|retagen|liberty pharma|ayus genetics|\br\.?\s?t\.?\s?120\b/i;

function isCanetaParaguaia(produto) {
  const texto = `${produto.nome || ""} ${produto.marca || ""} ${produto.principio_ativo || ""} ${produto.situacao || ""}`;
  return REGEX_CANETAS_PARAGUAIAS.test(texto);
}

function gerarCSVEventos(eventos) {
  const colunas = [
    "codigo_publico",
    "camada",
    "tipos_medida",
    "data_fato",
    "uf_sigla",
    "municipio",
    "precisao_geo",
    "lat",
    "lng",
    "produtos",
    "categorias",
    "unidades_totais",
    "confianca",
    "fontes_urls",
  ];

  const linhas = eventos.map((ev) => {
    const produtosStr = ev.produtos
      .map((p) => `${p.nome} [${p.principio_ativo}] (${p.quantidade} ${p.unidade}s) [Origem: ${p.origem_fabricacao || "exterior"}]`)
      .join("; ");
    const categoriasStr = Array.from(new Set(ev.produtos.map((p) => p.categoria))).join(";");
    const fontesStr = ev.fontes.map((f) => f.url).join("; ");
    const totalUnidades = ev.produtos.reduce((acc, p) => acc + (p.quantidade || 0), 0);

    return [
      ev.codigo_publico,
      ev.camada,
      (ev.tipos_medida || []).join(";"),
      ev.data_fato,
      ev.uf_sigla,
      ev.municipio,
      ev.precisao_geo,
      String(ev.lat),
      String(ev.lng),
      produtosStr,
      categoriasStr,
      String(totalUnidades),
      String(ev.confianca),
      fontesStr,
    ];
  });

  return [
    colunas.join(","),
    ...linhas.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")),
  ].join("\n");
}

if (!fs.existsSync(jsonPath)) {
  console.error(`Arquivo consolidado nao encontrado: ${jsonPath}`);
  process.exit(1);
}

const todosEventos = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
const eventosAtivos = todosEventos.filter((e) => e && e.produtos && e.data_fato >= DATA_CORTE_12_MESES);

fs.mkdirSync(outDir, { recursive: true });

fs.writeFileSync(
  path.join(outDir, "eventos.json"),
  JSON.stringify({ total: eventosAtivos.length, eventos: eventosAtivos }, null, 2),
  "utf-8"
);

const dados = JANELA_12_MESES.map((mes) => {
  const eventosNoMes = eventosAtivos.filter((e) => e.data_fato.startsWith(mes));
  let unidadesCanetasParaguaias = 0;
  let unidadesMarcasRegulares = 0;
  let unidadesPeptideosForaNucleo = 0;
  let unidadesNacional = 0;
  let unidadesExterior = 0;

  for (const ev of eventosNoMes) {
    for (const p of ev.produtos) {
      const qtd = p.quantidade || 0;
      if (p.categoria === "nucleo_glp1") {
        if (isCanetaParaguaia(p)) {
          unidadesCanetasParaguaias += qtd;
        } else {
          unidadesMarcasRegulares += qtd;
        }
      } else if (p.categoria === "peptideo_fora_nucleo") {
        unidadesPeptideosForaNucleo += qtd;
      }

      if (p.origem_fabricacao === "nacional") {
        unidadesNacional += qtd;
      } else {
        unidadesExterior += qtd;
      }
    }
  }

  return {
    mes,
    total_eventos: eventosNoMes.length,
    unidades_nucleo_glp1: unidadesCanetasParaguaias + unidadesMarcasRegulares,
    unidades_canetas_paraguaias: unidadesCanetasParaguaias,
    unidades_marcas_regulares_falsificadas: unidadesMarcasRegulares,
    unidades_peptideos_fora_nucleo: unidadesPeptideosForaNucleo,
    apreensoes_fisicas: eventosNoMes.filter((e) => e.camada === "fisica").length,
    medidas_regulatorias: eventosNoMes.filter((e) => e.camada === "regulatoria").length,
    unidades_fabricacao_nacional: unidadesNacional,
    unidades_fabricacao_exterior: unidadesExterior,
  };
});

const serie = {
  periodo: "Últimos 12 Meses",
  inicio: JANELA_12_MESES[0],
  fim: JANELA_12_MESES[JANELA_12_MESES.length - 1],
  total_periodo_unidades: dados.reduce((acc, c) => acc + c.unidades_nucleo_glp1 + c.unidades_peptideos_fora_nucleo, 0),
  total_periodo_eventos: dados.reduce((acc, c) => acc + c.total_eventos, 0),
  total_canetas_paraguaias: dados.reduce((acc, c) => acc + c.unidades_canetas_paraguaias, 0),
  total_marcas_regulares_falsificadas: dados.reduce((acc, c) => acc + c.unidades_marcas_regulares_falsificadas, 0),
  total_peptideos_fora_nucleo: dados.reduce((acc, c) => acc + c.unidades_peptideos_fora_nucleo, 0),
  total_fabricacao_nacional: dados.reduce((acc, c) => acc + c.unidades_fabricacao_nacional, 0),
  total_fabricacao_exterior: dados.reduce((acc, c) => acc + c.unidades_fabricacao_exterior, 0),
  dados,
};

fs.writeFileSync(path.join(outDir, "serie-12m.json"), JSON.stringify(serie, null, 2), "utf-8");
fs.writeFileSync(path.join(outDir, "eventos.csv"), "\uFEFF" + gerarCSVEventos(eventosAtivos), "utf-8");

console.log(`Static API gerada em ${outDir}: ${eventosAtivos.length} eventos (${serie.total_periodo_unidades} unidades).`);
