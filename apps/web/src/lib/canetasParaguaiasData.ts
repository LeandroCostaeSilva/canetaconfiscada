export interface MarcaParaguaia {
  id: string;
  marca: string;
  variacoes: string[];
  principioAlegado: string;
  resolucaoRE: string;
  dataPublicacao: string;
  acaoFiscal: string;
  procedencia: string;
  status: "Apreensão & Proibição Total" | "Proibição de Importação & Recolhimento" | "Apreensão Cautelar";
  detalhes: string;
  linkAnvisaLegis: string;
}

export const LINK_ANVISALEGIS_OFICIAL =
  "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirLegislacao&cod_modulo=310&cod_menu=9434";

export const MARCAS_PARAGUAIAS_OFICIAIS: MarcaParaguaia[] = [
  {
    id: "t36-j36",
    marca: "T36 ou J36",
    variacoes: ["T36", "J36", "T-36", "Mounjaro do Paraguai"],
    principioAlegado: "Tirzepatida (15 mg / 36 mg)",
    resolucaoRE: "Resolução-RE nº 3.626",
    dataPublicacao: "14/09/2026",
    acaoFiscal:
      "Apreensão, proibição de importação, armazenamento, distribuição, comercialização, propaganda, transporte e uso no território nacional.",
    procedencia: "Paraguai / Sem fabricante regularizado",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Caneta injetável paraguaia divulgada ilegalmente como equivalente de baixo custo à Tirzepatida. Proibição expressa de ingresso inclusive em bagagem acompanhada para uso próprio por ausência total de registro na Anvisa.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "lipoless-lipoless-md",
    marca: "Lipoless ou Lipoless MD",
    variacoes: ["Lipoless", "Lipoless MD", "Lipoless 10mg", "Lipoless 12.5mg", "Lipoless 15mg"],
    principioAlegado: "Tirzepatida (10 mg, 12,5 mg e 15 mg)",
    resolucaoRE: "Resolução-RE nº 690 (e RE nº 641 e RE nº 3.480)",
    dataPublicacao: "23/02/2026",
    acaoFiscal:
      "Apreensão de todos os lotes e proibição de comercialização, distribuição, fabricação, importação e uso em todo o Brasil.",
    procedencia: "Paraguai (atribuído a Laboratórios Éticos / canais clandestinos)",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Caneta de procedência clandestina que circula na rota de contrabando fronteiriço e comércio eletrônico sem registro. Risco sanitário elevado por falta de testes de esterilidade e pureza.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "tirzec",
    marca: "Tirzec",
    variacoes: ["Tirzec", "Tirzec Pen", "Tirzec 15mg", "Tirzec Paraguai"],
    principioAlegado: "Tirzepatida (15 mg)",
    resolucaoRE: "Resolução-RE nº 690 e RE nº 641",
    dataPublicacao: "23/02/2026 (RE 690) e 18/02/2026 (RE 641)",
    acaoFiscal:
      "Proibição de importação, comercialização, distribuição, transporte e uso; determinação de apreensão e recolhimento de todos os lotes.",
    procedencia: "Paraguai (rotulado como Quimfa S/A)",
    status: "Proibição de Importação & Recolhimento",
    detalhes:
      "Produto importado e introduzido irregularmente via fronteira terrestre sem aprovação da Anvisa. Ausência de garantia de refrigeração obrigatória da cadeia biológica.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "gluconex-glucone",
    marca: "Gluconex ou Glucone",
    variacoes: ["Gluconex", "Glucone", "Gluconex Pen"],
    principioAlegado: "Tirzepatida / Semaglutida",
    resolucaoRE: "Resolução-RE nº 1.519",
    dataPublicacao: "13/04/2026",
    acaoFiscal:
      "Apreensão e proibição de comercialização, distribuição, importação, propaganda e uso no país.",
    procedencia: "Paraguai / Fabricante desconhecido",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Canetas comercializadas como solução emagrecedora. Fabricadas por empresas não cadastradas e sem autorização de funcionamento, configurando crime contra a saúde pública.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "tirzedral-tirzedra",
    marca: "Tirzedral ou Tirzedra",
    variacoes: ["Tirzedral", "Tirzedra", "Tirzedral Pen"],
    principioAlegado: "Tirzepatida",
    resolucaoRE: "Resolução-RE nº 1.519",
    dataPublicacao: "13/04/2026",
    acaoFiscal:
      "Apreensão física em fiscalizações de fronteira e proibição de distribuição, comercialização, importação e consumo.",
    procedencia: "Paraguai / Origem clandestina",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Fórmula fraudulenta ofertada em clínicas estéticas clandestinas e marketplaces. Nenhum registro, estudo de biodisponibilidade ou inspeção fabril da Anvisa.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "tg-t-g",
    marca: "TG ou T.G. (T.G. 15)",
    variacoes: ["TG", "T.G.", "TG 15mg", "T.G. 15", "T.G. Tirzepatida"],
    principioAlegado: "Tirzepatida (15 mg / 0,5 mL)",
    resolucaoRE: "Resolução-RE nº 214 (e RE nº 690)",
    dataPublicacao: "20/01/2026",
    acaoFiscal:
      "Apreensão e proibição imediata de comercialização, distribuição, fabricação, importação, divulgação e uso.",
    procedencia: "Paraguai / Laboratórios não registrados",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Alvo de apreensões recorrentes em aeroportos (São Luís/MA, 800 frascos) e na Operação Alcance Regulatório (RO). Laudos conjuntos PF/ANVISA (dez/2026) detectaram amostras de T.G. sem princípio ativo ou com contaminação microbiológica.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "synedica",
    marca: "Synedica",
    variacoes: ["Synedica", "Synedica Pen", "Synedica Tirzepatide"],
    principioAlegado: "Tirzepatida (fórmula injetável)",
    resolucaoRE: "Resolução-RE nº 214",
    dataPublicacao: "20/01/2026",
    acaoFiscal:
      "Apreensão, interdição cautelar e proibição de comercialização, distribuição, fabricação, importação, divulgação e uso.",
    procedencia: "Paraguai / Empresa desconhecida",
    status: "Apreensão Cautelar",
    detalhes:
      "Medicamento falsificado ou sem registro divulgado indevidamente em redes sociais como caneta injetável pronta para emagrecimento rápido. Alto risco de choque e contaminação microbiológica.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "rapha",
    marca: "Rapha",
    variacoes: ["Rapha", "Rapha Pen", "Rapha Tirzepatide/Pyridoxine"],
    principioAlegado: "Tirzepatide / Pyridoxine (Tirzepatida + Vitamina B6)",
    resolucaoRE: "Resolução-RE nº 2.238",
    dataPublicacao: "02/06/2026",
    acaoFiscal:
      "Proibição de comercialização, importação, distribuição, fabricação, propaganda e uso; determinação de apreensão em todas as apresentações.",
    procedencia: "Rótulo internacional / Rota de importação e trânsito paraguaio",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Caneta com suposta associação de tirzepatida e piridoxina sem qualquer aprovação de segurança clínica ou farmacocinética no Brasil.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "slimex",
    marca: "Slimex",
    variacoes: ["Slimex", "Slimex MD", "Slimex Tirzepatida"],
    principioAlegado: "Tirzepatida",
    resolucaoRE: "Resolução-RE nº 1.847",
    dataPublicacao: "2026",
    acaoFiscal:
      "Apreensão, bloqueio de plataformas de divulgação, proibição de comercialização, importação, distribuição, transporte e uso.",
    procedencia: "Paraguai / Origem desconhecida",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Dispositivo injetável comercializado clandestinamente. As análises de produtos apreendidos dessa linha frequentemente revelam dosagens divergentes do rótulo e ausência de esterilidade.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "tirzepatide-there",
    marca: "Tirzepatide There",
    variacoes: ["Tirzepatide There", "There Pen", "There Tirzepatide"],
    principioAlegado: "Tirzepatida",
    resolucaoRE: "Resolução-RE nº 2.238",
    dataPublicacao: "02/06/2026",
    acaoFiscal:
      "Apreensão de todos os lotes e proibição completa de fabricação, importação, distribuição, venda e consumo.",
    procedencia: "Mercado paralelo transfronteiriço / Empresa não identificada",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Apresentação clandestina de tirzepatida inserida no mercado paralelo sem qualquer cadastro ou auditoria sanitária de boas práticas de fabricação (BPF).",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "tirzemax",
    marca: "Tirzemax",
    variacoes: ["Tirzemax", "Tirzemax Pen", "Tirzemax 15mg"],
    principioAlegado: "Tirzepatida",
    resolucaoRE: "Resolução-RE nº 2.238",
    dataPublicacao: "02/06/2026",
    acaoFiscal:
      "Apreensão física de lotes, proibição de comercialização, distribuição, divulgação, transporte e importação no território brasileiro.",
    procedencia: "Paraguai / Mercado clandestino",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Mais uma variação comercial ilegítima formulada para simular o Mounjaro. Alvo de mandados de busca e apreensão da Vigilância Sanitária e forças de segurança.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "tz-gold",
    marca: "TZ Gold",
    variacoes: ["TZ Gold", "TZ Gold 20mg", "TZ Gold Tirzepatida"],
    principioAlegado: "Tirzepatida (20 mg/0,6 mL)",
    resolucaoRE: "Resolução-RE nº 4.622",
    dataPublicacao: "26/11/2026",
    acaoFiscal:
      "Apreensão imediata e proibição total de comercialização, distribuição, importação, propaganda e uso em todo o Brasil.",
    procedencia: "Fabricante não identificado / Mercado clandestino",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Produto clandestino apresentado como tirzepatida sem qualquer registro sanitário ou comprovação de segurança e eficácia perante a ANVISA.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "retagen-liberty-ayus",
    marca: "Retagen / Liberty Pharma / Ayus Genetics",
    variacoes: ["Retagen 40mg", "Liberty Pharma", "Ayus Genetics", "Retatrutide Ayus Genetics 20mg", "GHK-Cu Ayus Genetics 100mg", "Peptídeos do Brasil"],
    principioAlegado: "Retatrutida / Tirzepatida / GHK-Cu",
    resolucaoRE: "Resoluções-RE nº 4.035 e nº 4.622",
    dataPublicacao: "14/10/2026 e 26/11/2026",
    acaoFiscal:
      "Apreensão e proibição imediata de fabricação, importação, propaganda, comércio eletrônico e uso humano.",
    procedencia: "E-commerce clandestino / Origem desconhecida",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Linha de emagrecedores experimentais (retatrutida sem registro aprovado em nenhum país do mundo) e peptídeos fora do núcleo (GHK-Cu 100mg) comercializados em lojas virtuais como produtos de pesquisa.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "rt-120",
    marca: "R.T. 120 / RT 120",
    variacoes: ["R.T. 120", "RT 120", "Retatrutide RT120"],
    principioAlegado: "Retatrutida / Tirzepatida (120 mg)",
    resolucaoRE: "Proibição Geral ANVISA (Retatrutida) & Op. Alcance Regulatório PF",
    dataPublicacao: "01/12/2026",
    acaoFiscal:
      "Apreensão em operações da Polícia Federal, prisão em flagrante por contrabando/Art. 273 CP e proibição total de comercialização por ausência de registro no Brasil e no mundo.",
    procedencia: "Paraguai (Ciudad del Este) / Mercado clandestino",
    status: "Apreensão & Proibição Total",
    detalhes:
      "Apresentação clandestina identificada em Rondônia (Ji-Paraná e Porto Velho) na Operação Alcance Regulatório da PF (01/12/2026) ao lado da marca paraguaia T.G. 15.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
  {
    id: "suspensao-ifas-glp1-dez2026",
    marca: "IFAs GLP-1 para Manipulação & Revisão RDC 67/2007",
    variacoes: ["IFA Semaglutida", "IFA Tirzepatida", "NT 200/2025 Revogada", "Suspensão 270 dias"],
    principioAlegado: "Tirzepatida / Semaglutida / Agonistas GLP-1",
    resolucaoRE: "Decisão Dicol ANVISA (23ª ROP) — Suspensão 270 dias + Revisão RDC 67/2007",
    dataPublicacao: "16/12/2026",
    acaoFiscal:
      "Suspensão cautelar por 270 dias da importação de IFAs agonistas de GLP-1 para farmácias de manipulação, revogação da NT 200/2025 e exigência de análise INCQS/Fiocruz para novos lotes.",
    procedencia: "Importação de Insumos Farmacêuticos Ativos (IFAs)",
    status: "Proibição de Importação & Recolhimento",
    detalhes:
      "Motivada por estudo pericial conjunto PF/ANVISA/USP divulgado em 16/12/2026 que constatou fungos, bactérias, ausência de princípio ativo e misturas não autorizadas em amostras apreendidas. Medicamentos industrializados regulares não foram afetados.",
    linkAnvisaLegis: LINK_ANVISALEGIS_OFICIAL,
  },
];
