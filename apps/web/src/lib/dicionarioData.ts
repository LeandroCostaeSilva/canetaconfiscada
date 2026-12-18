export interface ItemDicionario {
  termo: string;
  detalhes: string;
  categoria: "nucleo_glp1" | "peptideo_fora_nucleo";
  camada: "nucleo_principio" | "nucleo_marca" | "coloquial" | "marca_irregular" | "ampliada";
  ativo: boolean;
}

export const ITENS_DICIONARIO_OFICIAIS: ItemDicionario[] = [
  // ===========================================================================
  // Coluna 1: Núcleo GLP-1 & Análogos Diretos (nucleo_glp1)
  // ===========================================================================
  {
    termo: "Semaglutida",
    detalhes: "Lotes falsificados de marcas regulares (Ozempic, Wegovy, Rybelsus)",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Tirzepatida",
    detalhes: "Lotes falsificados da marca regular Mounjaro; apresentações de Tirzepatida sem registro no Brasil (Zepbound, contrabando/lotes paraguaios)",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Liraglutida",
    detalhes: "Lotes falsificados de marcas regulares (Saxenda, Victoza)",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Retatrutida / Cagrilintida",
    detalhes: "Pesquisa clínica e manipulações ilícitas",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Dulaglutida",
    detalhes: "Trulicity (caneta pré-preenchida de administração semanal)",
    categoria: "nucleo_glp1",
    camada: "nucleo_marca",
    ativo: true
  },
  {
    termo: "Exenatida",
    detalhes: "Byetta, Bydureon (formulações sintéticas pioneiras de exendina)",
    categoria: "nucleo_glp1",
    camada: "nucleo_marca",
    ativo: true
  },
  {
    termo: "Lixisenatida",
    detalhes: "Adlyxin, Soliqua (co-formulação com insulina glargina)",
    categoria: "nucleo_glp1",
    camada: "nucleo_marca",
    ativo: true
  },
  {
    termo: "Zepbound (Tirzepatida Sem Registro)",
    detalhes: "Marca comercial de Tirzepatida aprovada no exterior (FDA/EUA), porém SEM registro perante a ANVISA no Brasil. Apreensões por importação ilegal e contrabando.",
    categoria: "nucleo_glp1",
    camada: "nucleo_marca",
    ativo: true
  },
  {
    termo: "Tirzepatida Paraguaia",
    detalhes: "Lotes falsos e contrabando sem rastreabilidade de temperatura",
    categoria: "nucleo_glp1",
    camada: "coloquial",
    ativo: true
  },
  {
    termo: "Ozempic (Lotes Falsificados)",
    detalhes: "Lotes falsificados da marca regular Ozempic (adulterados com insulina ou solução salina)",
    categoria: "nucleo_glp1",
    camada: "coloquial",
    ativo: true
  },
  {
    termo: "Caneta Emagrecedora Clandestina",
    detalhes: "Dispositivos reutilizáveis montados em laboratórios informais",
    categoria: "nucleo_glp1",
    camada: "coloquial",
    ativo: true
  },
  {
    termo: "T36 ou J36",
    detalhes: "Caneta paraguaia alegando Tirzepatida (Resolução-RE ANVISA nº 3.626)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Lipoless ou Lipoless MD",
    detalhes: "Caneta clandestina alegando Tirzepatida (Resoluções-RE nº 690, 641 e 3.480)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Tirzec",
    detalhes: "Caneta paraguaia alegando Tirzepatida 15mg (Resolução-RE nº 690 e 641)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Gluconex ou Glucone",
    detalhes: "Marca irregular alegando Tirzepatida/Semaglutida (Resolução-RE nº 1.519)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Tirzedral ou Tirzedra",
    detalhes: "Caneta clandestina alegando Tirzepatida (Resolução-RE nº 1.519)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "TG ou T.G. (T.G. 15)",
    detalhes: "Caneta/frasco paraguaio de Tirzepatida 15mg (Resoluções-RE nº 214 e 690; apreendida em São Luís/MA e Operação Alcance Regulatório RO; laudos PF/ANVISA detectaram ausência de princípio ativo)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Synedica",
    detalhes: "Produto irregular alegando Tirzepatida (Resolução-RE nº 214)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Rapha",
    detalhes: "Caneta alegando Tirzepatide com Pyridoxine (Resolução-RE nº 2.238)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Slimex / Slimex MD",
    detalhes: "Caneta clandestina alegando Tirzepatida (Resolução-RE nº 1.847)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Tirzepatide There",
    detalhes: "Apresentação clandestina alegando Tirzepatida (Resolução-RE nº 2.238)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Tirzemax",
    detalhes: "Caneta irregular de Tirzepatida (Resolução-RE nº 2.238)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "TZ Gold",
    detalhes: "Produto irregular alegando Tirzepatida 20mg/0,6mL (Resolução-RE ANVISA nº 4.622/2026)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Retagen / Liberty Pharma / Ayus Genetics",
    detalhes: "Marcas de retatrutida e tirzepatida sem registro alvo de proibição nacional (RE nº 4.035 e 4.622/2026)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },

  // ===========================================================================
  // Coluna 2: Peptídeos Sintéticos Fora do Núcleo (peptideo_fora_nucleo)
  // ===========================================================================
  {
    termo: "BPC-157",
    detalhes: "Body Protection Compound 157",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "TB-500",
    detalhes: "Thymosin Beta-4 sintético",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Ipamorelin / GHRP-6",
    detalhes: "Secretagogos do hormônio do crescimento",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Fragmentos peptídicos injetáveis",
    detalhes: "De uso humano proibido (AOD-9604, HGH Frag 176-191)",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "CJC-1295 / DAC",
    detalhes: "Análogo peptídico sintético para estímulo de GH sem aprovação",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Melanotan II",
    detalhes: "Peptídeo de bronzeamento com elevado risco cardiovascular e cutâneo",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "PT-141 (Bremelanotide)",
    detalhes: "Agonista melanocortina clandestino comercializado em clínicas estéticas",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "IGF-1 LR3 / DES",
    detalhes: "Peptídeo anabolizante de alto risco oncológico e cardíaco",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Epithalon / Epitalon",
    detalhes: "Tetrapeptídeo sintético comercializado como antienvelhecimento sem registro",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "AOD-9604",
    detalhes: "Peptídeo derivado de GH vendido ilicitamente como queima de gordura",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "GHK-Cu",
    detalhes: "Peptídeo de cobre injetável/oral sem registro proibido pela ANVISA (RE nº 4.035 e 4.622/2026)",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "MOTS-c",
    detalhes: "Peptídeo mitocondrial sintético de pesquisa retido em alfândegas sem registro sanitário",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Peptídeos Sintéticos Diversos / Peptídeos de Pesquisa",
    detalhes: "Frascos liofilizados e ampolas rotulados como 'research peptides' fora do núcleo GLP-1 apreendidos em rotas interestaduais",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Boldenona / Esteroides Anabolizantes Associados",
    detalhes: "Anabolizantes clandestinos frequentemente envasados ou transportados nos mesmos laboratórios e rotas de emagrecedores ilegais",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "IFA Tirzepatida / Retatrutida (Condor RE nº 4.422/2026)",
    detalhes: "Insumos farmacêuticos ativos objeto de recolhimento e suspensão nacional pela ANVISA em 12/11/2026",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "R.T. 120 (RT 120)",
    detalhes: "Apresentação clandestina associada à retatrutida/tirzepatida comercializada do Paraguai sem registro (apreendida na Operação Alcance Regulatório da PF em RO)",
    categoria: "nucleo_glp1",
    camada: "marca_irregular",
    ativo: true
  },
  {
    termo: "Suspensão Cautelar IFAs GLP-1 (Dicol ANVISA 16/12/2026 — 270 dias)",
    detalhes: "Suspensão da importação de IFAs de tirzepatida e semaglutida para manipulação + revogação da NT 200/2025 após laudos PF/ANVISA/USP detectarem fungos, bactérias e frascos sem ativo",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  }
];
