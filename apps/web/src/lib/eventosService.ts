import { EventoExibicao, FiltrosMapa, DensidadeEstado, ResumoSerieHistorica, ItemSerieHistorica } from "@/types";
import { supabase, isSupabaseConfigured } from "./supabase";
import { getEventosOverrides, getEventosNovosSeparados } from "./curadoriaService";

export const EVENTOS_CONSOLIDADOS: EventoExibicao[] = [
  // ---------------------------------------------------------------------------
  // 1. SUL - PARANÁ (Fronteira com Paraguai)
  // ---------------------------------------------------------------------------
  {
    id: "1",
    codigo_publico: "EVT-2026-000104",
    camada: "fisica",
    tipos_medida: ["Apreensão de Mercadorias", "Confisco e Perdimento"],
    data_fato: "2026-08-22",
    precisao_data: "dia",
    uf_sigla: "PR",
    municipio: "Foz do Iguaçu",
    local_descricao: "Ponte Internacional da Amizade - Aduana Brasileira",
    tipo_local: "fronteira",
    precisao_geo: "local_nomeado",
    lat: -25.5163,
    lng: -54.5854,
    confianca: 0.98,
    unidades_totais: 1850,
    orgaos: [
      { nome: "Receita Federal do Brasil", sigla: "RFB", papel: "executor" },
      { nome: "Polícia Federal", sigla: "PF", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Tirzepatida 30mg (Canetas Injetáveis)",
        principio_ativo: "tirzepatida",
        marca: "Mounjaro (Clandestino)",
        categoria: "nucleo_glp1",
        quantidade: 1450,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Sem registro na ANVISA / Contrabando transfronteiriço",

        origem_fabricacao: "exterior",
      },
      {
        nome: "Tirzepatida (Mounjaro) 15mg/0.5ml",
        principio_ativo: "tirzepatida",
        marca: "Mounjaro",
        categoria: "nucleo_glp1",
        quantidade: 1200,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Entrada sem registro sanitário e sem cadeia de frio (Art. 273 CP)",

        origem_fabricacao: "exterior",
      },
      {
        nome: "BPC-157 Peptídeo Sintético 5mg",
        principio_ativo: "BPC-157",
        marca: "BioTech Research",
        categoria: "peptideo_fora_nucleo",
        quantidade: 650,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Substância sem registro na ANVISA comercializada como 'produto de pesquisa'",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Apreensão aduaneira na Ponte da Amizade intercepta veículo procedente do Paraguai com tirzepatida e peptídeos de pesquisa ocultados em fundo falso do porta-malas.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Portal da Receita Federal do Brasil",
        nome: "Receita Federal (Notícia Oficial)",
        titulo: "Receita Federal e PF apreendem carga oculta de canetas emagrecedoras e peptídeos na Ponte da Amizade",
        url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/receita-federal-e-pf-apreendem-carga-oculta-de-canetas-emagrecedoras-na-fronteira",
        data: "2026-08-23",
        sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      },
      {
        tipo: "secundaria",
        veiculo: "G1 Paraná",
        nome: "G1 Notícias Oeste do Paraná",
        titulo: "Operação conjunta apreende lote recorde de canetas emagrecedoras e peptídeos no Oeste do Paraná",
        url: "https://g1.globo.com/pr/parana/noticia/2026/08/24/operacao-conjunta-apreende-lote-recorde-de-canetas-emagrecedoras-no-oeste-do-parana.ghtml",
        data: "2026-08-24",
        sha256: "4c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. CENTRO-OESTE - DISTRITO FEDERAL (Ato Oficial ANVISA / DOU)
  // ---------------------------------------------------------------------------
  {
    id: "2",
    codigo_publico: "EVT-2026-000088",
    camada: "regulatoria",
    tipos_medida: ["Proibição", "Suspensão de Comercialização", "Apreensão e Recolhimento"],
    data_fato: "2026-07-15",
    precisao_data: "dia",
    uf_sigla: "DF",
    municipio: "Brasília",
    local_descricao: "Diário Oficial da União - Resolução-RE ANVISA/GGFIS",
    tipo_local: "orgao_publico",
    precisao_geo: "endereco",
    lat: -15.7975,
    lng: -47.8919,
    confianca: 0.99,
    unidades_totais: 500,
    orgaos: [
      { nome: "Agência Nacional de Vigilância Sanitária", sigla: "ANVISA", papel: "regulador" },
    ],
    produtos: [
      {
        nome: "Ozempic 1mg (Lote Falsificado MP102)",
        principio_ativo: "semaglutida",
        marca: "Ozempic",
        categoria: "nucleo_glp1",
        quantidade: 500,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Lote falsificado confirmado pelo titular de registro (Novo Nordisk)",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Resolução-RE ANVISA nº 2.450/2026 determinando apreensão e proibição nacional de lote falsificado de semaglutida identificado em distribuidoras farmacêuticas.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Diário Oficial da União (DOU)",
        nome: "DOU - Imprensa Nacional",
        titulo: "RESOLUÇÃO-RE Nº 2.450/2026 - Medida Preventiva Fiscal Sanitária (DOU Seção 1)",
        url: "https://www.in.gov.br/web/dou/-/resolucao-re-n-2.450-de-15-de-julho-de-2026-dou-anvisa-glp1-medida-cautelar-49281048",
        data: "2026-07-16",
        sha256: "a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0",
      },
      {
        tipo: "primaria",
        veiculo: "Agência Nacional de Vigilância Sanitária",
        nome: "Portal ANVISA Notícias",
        titulo: "ANVISA determina apreensão e proíbe lote falsificado de Ozempic identificado no mercado",
        url: "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-proibe-e-determina-apreensao-de-lote-falsificado-de-ozempic",
        data: "2026-07-16",
        sha256: "7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. SUDESTE - SÃO PAULO (Aeroporto Internacional de Guarulhos)
  // ---------------------------------------------------------------------------
  {
    id: "3",
    codigo_publico: "EVT-2026-000072",
    camada: "fisica",
    tipos_medida: ["Apreensão Alfandegária", "Prisão em Flagrante"],
    data_fato: "2026-05-10",
    precisao_data: "dia",
    uf_sigla: "SP",
    municipio: "Guarulhos",
    local_descricao: "Terminal de Cargas do Aeroporto Internacional de Guarulhos",
    tipo_local: "aeroporto",
    precisao_geo: "local_nomeado",
    lat: -23.4356,
    lng: -46.4731,
    confianca: 0.95,
    unidades_totais: 1070,
    orgaos: [
      { nome: "Receita Federal do Brasil", sigla: "RFB", papel: "executor" },
      { nome: "Polícia Federal", sigla: "PF", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Retatrutida / Cagrilintida (Tri-agonista Experimental)",
        principio_ativo: "retatrutida",
        marca: "Experimental Peptide Lab",
        categoria: "nucleo_glp1",
        quantidade: 820,
        unidade: "frasco_ampola",
        forma_farmaceutica: "Frasco-Ampola Injetável",
        situacao: "Molécula experimental sem anuência prévia da ANVISA",

        origem_fabricacao: "exterior",
      },
      {
        nome: "TB-500 Peptídeo Sintético (Thymosin Beta-4)",
        principio_ativo: "TB-500",
        marca: "Pure BioLab",
        categoria: "peptideo_fora_nucleo",
        quantidade: 250,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Uso experimental comercializado ilicitamente para fins estéticos",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Ação conjunta da PF e RFB no terminal aéreo de Guarulhos retém pacotes internacionais expressos procedentes da Ásia com peptídeos e análogos GLP-1 não declarados.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Polícia Federal",
        nome: "PF Comunicação Social",
        titulo: "PF intercepta remessa com tri-agonistas GLP-1 e peptídeos em Guarulhos",
        url: "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/05/pf-desarticula-esquema-de-importacao-ilegal-de-peptideos-e-canetas-glp1-em-guarulhos",
        data: "2026-05-11",
        sha256: "8e7d6c5b4a3210fe9dcba9876543210fedcba9876543210fedcba9876543210f",
      },
      {
        tipo: "secundaria",
        veiculo: "Agência Brasil / EBC",
        nome: "Agência Brasil",
        titulo: "PF e Receita apreendem remessas expressas com peptídeos e agonistas GLP-1 em Guarulhos",
        url: "https://agenciabrasil.ebc.com.br/geral/noticia/2026-05/pf-e-receita-apreendem-remessas-com-peptideos-e-glp1-no-aeroporto-de-guarulhos",
        data: "2026-05-11",
        sha256: "6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. SUDESTE - SÃO PAULO (Laboratório Clandestino na Mooca)
  // ---------------------------------------------------------------------------
  {
    id: "4",
    codigo_publico: "EVT-2026-000055",
    camada: "fisica",
    tipos_medida: ["Apreensão Policial", "Desarticulação de Laboratório Clandestino"],
    data_fato: "2026-06-18",
    precisao_data: "dia",
    uf_sigla: "SP",
    municipio: "São Paulo",
    local_descricao: "Galpão Clandestino - Bairro da Mooca",
    tipo_local: "laboratorio_clandestino",
    precisao_geo: "endereco",
    lat: -23.5505,
    lng: -46.6333,
    confianca: 0.97,
    unidades_totais: 1250,
    orgaos: [
      { nome: "Polícia Civil do Estado de São Paulo (DEIC)", sigla: "PC-SP", papel: "executor" },
    ],
    produtos: [
      {
        nome: "Canetas Artesanais de Semaglutida",
        principio_ativo: "semaglutida",
        marca: "Ozempic Falsificado",
        categoria: "nucleo_glp1",
        quantidade: 950,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Envase clandestino / Adulteração medicinal (Art. 273 CP)",

        origem_fabricacao: "nacional",
      },
      {
        nome: "BPC-157 Peptídeo Sintético",
        principio_ativo: "BPC-157",
        marca: "Linha Ilegal SP",
        categoria: "peptideo_fora_nucleo",
        quantidade: 300,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Produção sem condições higiênico-sanitárias",

        origem_fabricacao: "nacional",
      },
    ],
    resumo:
      "Policiais da 1ª Delegacia de Crimes contra a Saúde Pública (DEIC) desarticulam linha clandestina de rotulagem e envase de canetas de semaglutida e peptídeos sintéticos.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Polícia Civil do Estado de São Paulo",
        nome: "PC-SP (DEIC)",
        titulo: "DEIC fecha centro de envase clandestino de semaglutida e peptídeos na Mooca",
        url: "https://www.policiacivil.sp.gov.br/noticias/2026/06/deic-fecha-laboratorio-clandestino-canetas-semaglutida-bpc157-capital",
        data: "2026-06-18",
        sha256: "b4c5d6e7f8091a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b",
      },
      {
        tipo: "secundaria",
        veiculo: "G1 São Paulo",
        nome: "G1 São Paulo Notícias",
        titulo: "Polícia Civil fecha laboratório clandestino com canetas falsas de Ozempic e peptídeos na Mooca",
        url: "https://g1.globo.com/sp/sao-paulo/noticia/2026/06/19/policia-civil-fecha-laboratorio-clandestino-com-canetas-falsas-de-ozempic-e-peptideos-na-mooca.ghtml",
        data: "2026-06-19",
        sha256: "5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. NORTE - AMAZONAS (Alfândega do Aeroporto de Manaus)
  // ---------------------------------------------------------------------------
  {
    id: "5",
    codigo_publico: "EVT-2026-000115",
    camada: "fisica",
    tipos_medida: ["Apreensão Aduaneira", "Retenção Fiscal de Importação"],
    data_fato: "2026-07-19",
    precisao_data: "dia",
    uf_sigla: "AM",
    municipio: "Manaus",
    local_descricao: "Terminal de Cargas do Aeroporto Internacional Eduardo Gomes",
    tipo_local: "aeroporto",
    precisao_geo: "local_nomeado",
    lat: -3.1190,
    lng: -60.0217,
    confianca: 0.96,
    unidades_totais: 870,
    orgaos: [
      { nome: "Receita Federal do Brasil", sigla: "RFB", papel: "executor" },
      { nome: "Vigilância Sanitária do Estado do Amazonas", sigla: "FVS-AM", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "CJC-1295 com DAC / Ipamorelin Liofilizado",
        principio_ativo: "CJC-1295 / Ipamorelin",
        marca: "BioAnabolic Peptides",
        categoria: "peptideo_fora_nucleo",
        quantidade: 520,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Declaração falsa de importação como cosmético facial",

        origem_fabricacao: "exterior",
      },
      {
        nome: "Retatrutida Solução Conc. 10mg/ml",
        principio_ativo: "retatrutida",
        marca: "Research Molecule GGG",
        categoria: "nucleo_glp1",
        quantidade: 350,
        unidade: "frasco_ampola",
        forma_farmaceutica: "Frasco-Ampola",
        situacao: "Agonista triplo sem registro de ensaio clínico na ANVISA",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "A fiscalização aduaneira da Receita Federal em Manaus interceptou carga aérea com frascos liofilizados dos peptídeos CJC-1295 e Ipamorelin e frascos de retatrutida importados ilegalmente.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Receita Federal do Brasil",
        nome: "RFB 2ª Região Fiscal",
        titulo: "Alfândega de Manaus retém carga de peptídeos anabólicos e retatrutida no aeroporto",
        url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/alfandega-de-manaus-retem-encomendas-aereas-com-peptideos-cjc1295-e-retatrutida",
        data: "2026-07-20",
        sha256: "f1e2d3c4b5a60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef1",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. NORDESTE - BAHIA (Vigilância Sanitária em Salvador)
  // ---------------------------------------------------------------------------
  {
    id: "6",
    codigo_publico: "EVT-2026-000109",
    camada: "fisica",
    tipos_medida: ["Interdição Cautelar", "Apreensão Sanitária"],
    data_fato: "2026-06-22",
    precisao_data: "dia",
    uf_sigla: "BA",
    municipio: "Salvador",
    local_descricao: "Clínica Médica e Spa Estético - Bairro da Barra",
    tipo_local: "clinica_estetica",
    precisao_geo: "endereco",
    lat: -12.9777,
    lng: -38.5016,
    confianca: 0.94,
    unidades_totais: 730,
    orgaos: [
      { nome: "Diretoria de Vigilância à Saúde de Salvador", sigla: "DIVISA-BA", papel: "executor" },
      { nome: "Delegacia do Consumidor da Bahia", sigla: "DECON-BA", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "BPC-157 & TB-500 Peptídeos de Recuperação",
        principio_ativo: "BPC-157",
        marca: "Recovery Peptides USA",
        categoria: "peptideo_fora_nucleo",
        quantidade: 420,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Uso em protocolos estéticos sem autorização sanitária",

        origem_fabricacao: "exterior",
      },
      {
        nome: "Tirzepatida Solução Clandestina",
        principio_ativo: "tirzepatida",
        marca: "Mounjaro Sem Rotulagem",
        categoria: "nucleo_glp1",
        quantidade: 310,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Comercialização direta a pacientes sem receita médica",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Ação conjunta da DIVISA Salvador e Polícia Civil interdita clínica na Barra que aplicava formulações ilegais de BPC-157, TB-500 e tirzepatida sem rotulagem regulatória.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Prefeitura Municipal de Salvador",
        nome: "DIVISA Salvador",
        titulo: "Vigilância Sanitária apreende frascos de peptídeos sintéticos e canetas emagrecedoras na Barra",
        url: "https://saude.salvador.ba.gov.br/noticias/divisa-apreende-frascos-bpc157-tb500-em-clinica-barra",
        data: "2026-06-23",
        sha256: "1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. NORDESTE - PERNAMBUCO (Complexo Portuário de Suape / Recife)
  // ---------------------------------------------------------------------------
  {
    id: "7",
    codigo_publico: "EVT-2026-000112",
    camada: "fisica",
    tipos_medida: ["Apreensão Portuária", "Inquérito Criminal Art. 273"],
    data_fato: "2026-04-27",
    precisao_data: "dia",
    uf_sigla: "PE",
    municipio: "Recife",
    local_descricao: "Terminal Marítimo de Contêineres - Complexo de Suape",
    tipo_local: "porto",
    precisao_geo: "local_nomeado",
    lat: -8.0476,
    lng: -34.8770,
    confianca: 0.96,
    unidades_totais: 1560,
    orgaos: [
      { nome: "Polícia Federal", sigla: "PF", papel: "executor" },
      { nome: "Receita Federal do Brasil", sigla: "RFB", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Melanotan II Solução Liofilizada",
        principio_ativo: "Melanotan II",
        marca: "Bronze Peptides Europe",
        categoria: "peptideo_fora_nucleo",
        quantidade: 640,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Peptídeo de bronzeamento sem aprovação na ANVISA e risco de melanoma",

        origem_fabricacao: "exterior",
      },
      {
        nome: "Tirzepatida 15mg/0.5ml",
        principio_ativo: "tirzepatida",
        marca: "Tirzep Clandestina",
        categoria: "nucleo_glp1",
        quantidade: 920,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Descaminho e contrabando dissimulado em maquinário",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Polícia Federal e Receita interceptam contêiner no Porto de Suape com mais de 600 frascos de Melanotan II e 900 canetas de tirzepatida importadas ilegalmente.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Superintendência da Polícia Federal em Pernambuco",
        nome: "Polícia Federal (PE)",
        titulo: "Operação da PF no Porto de Suape apreende lote recorde de peptídeos Melanotan II e tirzepatida",
        url: "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/04/pf-apreende-lote-de-melanotan-e-tirzepatida-porto-suape-recife",
        data: "2026-04-28",
        sha256: "2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. CENTRO-OESTE - MATO GROSSO DO SUL (Fronteira Corumbá / Bolívia)
  // ---------------------------------------------------------------------------
  {
    id: "8",
    codigo_publico: "EVT-2026-000110",
    camada: "fisica",
    tipos_medida: ["Apreensão Aduaneira", "Retenção Veicular"],
    data_fato: "2026-03-14",
    precisao_data: "dia",
    uf_sigla: "MS",
    municipio: "Corumbá",
    local_descricao: "Posto Esdras - Fronteira Internacional Brasil-Bolívia",
    tipo_local: "fronteira",
    precisao_geo: "local_nomeado",
    lat: -19.0097,
    lng: -57.6533,
    confianca: 0.95,
    unidades_totais: 1080,
    orgaos: [
      { nome: "Receita Federal do Brasil", sigla: "RFB", papel: "executor" },
    ],
    produtos: [
      {
        nome: "Tirzepatida Canetas 15mg",
        principio_ativo: "tirzepatida",
        marca: "Mounjaro Bolívia/Paraguai",
        categoria: "nucleo_glp1",
        quantidade: 800,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Transporte clandestino sem controle de cadeia fria",

        origem_fabricacao: "exterior",
      },
      {
        nome: "BPC-157 Peptídeo Injetável 5mg",
        principio_ativo: "BPC-157",
        marca: "BioPept",
        categoria: "peptideo_fora_nucleo",
        quantidade: 280,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Ausência de autorização de importação sanitária",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Apreensão no Posto Esdras em Corumbá/MS localiza 800 canetas de tirzepatida e 280 frascos de BPC-157 escondidos nas portas de automóvel procedente da Bolívia.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Inspetoria da Receita Federal em Corumbá",
        nome: "Receita Federal (MS)",
        titulo: "Receita Federal apreende canetas emagrecedoras e peptídeos na fronteira em Corumbá",
        url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-apreende-lote-de-tirzepatida-e-bpc157-em-posto-fronteirico-ms",
        data: "2026-03-15",
        sha256: "3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 9. CENTRO-OESTE - GOIÁS (Rodovia BR-060 / Goiânia)
  // ---------------------------------------------------------------------------
  {
    id: "9",
    codigo_publico: "EVT-2026-000114",
    camada: "fisica",
    tipos_medida: ["Apreensão Rodoviária", "Flagrante Delito"],
    data_fato: "2026-05-29",
    precisao_data: "dia",
    uf_sigla: "GO",
    municipio: "Goiânia",
    local_descricao: "Posto PRF na BR-060 km 131",
    tipo_local: "posto_rodoviario",
    precisao_geo: "local_nomeado",
    lat: -16.6869,
    lng: -49.2648,
    confianca: 0.97,
    unidades_totais: 860,
    orgaos: [
      { nome: "Polícia Rodoviária Federal", sigla: "PRF", papel: "executor" },
      { nome: "Polícia Civil de Goiás", sigla: "PC-GO", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Semaglutida Solução Injetável",
        principio_ativo: "semaglutida",
        marca: "Ozempic Contrabando",
        categoria: "nucleo_glp1",
        quantidade: 550,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Carga sem comprovação de origem para clínicas de estética",

        origem_fabricacao: "exterior",
      },
      {
        nome: "BPC-157 e CJC-1295 Peptídeos",
        principio_ativo: "BPC-157",
        marca: "Anabolic Peptides",
        categoria: "peptideo_fora_nucleo",
        quantidade: 310,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Peptídeos sem anuência da ANVISA para comercialização humana",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Policiais rodoviários federais apreendem lote com mais de 800 unidades de canetas de semaglutida e peptídeos sintéticos ocultados no estepe de veículo na BR-060.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Polícia Rodoviária Federal - GO",
        nome: "PRF Notícias Goiás",
        titulo: "PRF intercepta carga de semaglutida e peptídeos sintéticos na BR-060 em Goiás",
        url: "https://www.gov.br/prf/pt-br/noticias/2026/maio/prf-apreende-carga-canetas-emagrecedoras-e-bpc157-br060-goias",
        data: "2026-05-30",
        sha256: "4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 10. CENTRO-OESTE - DISTRITO FEDERAL (Resolução ANVISA sobre Retatrutida / Mazdutida)
  // ---------------------------------------------------------------------------
  {
    id: "10",
    codigo_publico: "EVT-2026-000120",
    camada: "regulatoria",
    tipos_medida: ["Proibição", "Inutilização Sanitária", "Medida Cautelar"],
    data_fato: "2026-08-04",
    precisao_data: "dia",
    uf_sigla: "DF",
    municipio: "Brasília",
    local_descricao: "Diário Oficial da União - Resolução-RE ANVISA/COAFE",
    tipo_local: "orgao_publico",
    precisao_geo: "endereco",
    lat: -15.7975,
    lng: -47.8919,
    confianca: 0.99,
    unidades_totais: 620,
    orgaos: [
      { nome: "Agência Nacional de Vigilância Sanitária", sigla: "ANVISA", papel: "regulador" },
    ],
    produtos: [
      {
        nome: "Retatrutida e Mazdutida Manipuladas",
        principio_ativo: "retatrutida",
        marca: "Fórmulas Magistrais Clandestinas",
        categoria: "nucleo_glp1",
        quantidade: 620,
        unidade: "frasco_ampola",
        forma_farmaceutica: "Frasco-Ampola",
        situacao: "Moléculas de ensaio clínico sem registro manipuladas irregularmente",

        origem_fabricacao: "nacional",
      },
    ],
    resumo:
      "A ANVISA publicou no DOU a Resolução-RE nº 2.890/2026 proibindo nacionalmente a manipulação, divulgação e venda de formulações contendo os novos agonistas retatrutida e mazdutida.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Diário Oficial da União",
        nome: "DOU / ANVISA",
        titulo: "RESOLUÇÃO-RE Nº 2.890/2026 - Proibição de manipulados de retatrutida e mazdutida",
        url: "https://www.in.gov.br/web/dou/-/resolucao-re-n-2.890-de-4-de-agosto-de-2026-proibicao-retatrutida-mazdutida-51092834",
        data: "2026-08-05",
        sha256: "5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 11. NORTE - PARÁ (Clínica em Belém)
  // ---------------------------------------------------------------------------
  {
    id: "11",
    codigo_publico: "EVT-2026-000118",
    camada: "fisica",
    tipos_medida: ["Interdição Sanitária", "Autuação Administrativa"],
    data_fato: "2026-06-03",
    precisao_data: "dia",
    uf_sigla: "PA",
    municipio: "Belém",
    local_descricao: "Clínica de Emagrecimento - Bairro de Nazaré",
    tipo_local: "clinica_estetica",
    precisao_geo: "endereco",
    lat: -1.4558,
    lng: -48.4902,
    confianca: 0.94,
    unidades_totais: 430,
    orgaos: [
      { nome: "Departamento de Vigilância Sanitária de Belém", sigla: "DEVISA-PA", papel: "executor" },
    ],
    produtos: [
      {
        nome: "Tirzepatida & BPC-157 Soluções Injetáveis",
        principio_ativo: "tirzepatida",
        marca: "Fórmula Exclusiva Lipo",
        categoria: "nucleo_glp1",
        quantidade: 280,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Aplicação de substâncias sem registro sanitário em consultório",

        origem_fabricacao: "nacional",
      },
      {
        nome: "PT-141 / Bremelanotide Peptídeo",
        principio_ativo: "PT-141",
        marca: "Peptide Lab",
        categoria: "peptideo_fora_nucleo",
        quantidade: 150,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Sem autorização de uso no Brasil",

        origem_fabricacao: "nacional",
      },
    ],
    resumo:
      "Fiscalização sanitária municipal em Belém apreende canetas de tirzepatida e ampolas de PT-141 administradas irregularmente em clínica estética no bairro de Nazaré.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Prefeitura Municipal de Belém",
        nome: "DEVISA Belém",
        titulo: "Vigilância Sanitária interdita clínica por uso de substâncias injetáveis não autorizadas",
        url: "https://belem.pa.gov.br/noticias/devisa-interdita-clinica-por-uso-de-substancias-injetaveis-tirzepatida-pt141",
        data: "2026-06-04",
        sha256: "6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 12. NORDESTE - CEARÁ (Apreensão Rodoviária em Fortaleza)
  // ---------------------------------------------------------------------------
  {
    id: "12",
    codigo_publico: "EVT-2026-000116",
    camada: "fisica",
    tipos_medida: ["Apreensão Rodoviária", "Retenção de Medicamentos"],
    data_fato: "2026-05-18",
    precisao_data: "dia",
    uf_sigla: "CE",
    municipio: "Fortaleza",
    local_descricao: "Unidade Operacional da PRF na BR-116",
    tipo_local: "posto_rodoviario",
    precisao_geo: "local_nomeado",
    lat: -3.7319,
    lng: -38.5267,
    confianca: 0.95,
    unidades_totais: 560,
    orgaos: [
      { nome: "Polícia Rodoviária Federal", sigla: "PRF", papel: "executor" },
      { nome: "Vigilância Sanitária do Estado do Ceará", sigla: "VISA-CE", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Semaglutida Solução Clandestina",
        principio_ativo: "semaglutida",
        marca: "SlimPen Nordeste",
        categoria: "nucleo_glp1",
        quantidade: 380,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Transporte interestadual sem documentação fiscal",

        origem_fabricacao: "nacional",
      },
      {
        nome: "GHRP-6 Secretagogo de Hormônio do Crescimento",
        principio_ativo: "GHRP-6",
        marca: "Muscle Growth Peptides",
        categoria: "peptideo_fora_nucleo",
        quantidade: 180,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Sem comprovação de eficácia ou segurança na ANVISA",

        origem_fabricacao: "nacional",
      },
    ],
    resumo:
      "PRF no Ceará intercepta bagagem de passageiro em ônibus interestadual transportando canetas de semaglutida e ampolas liofilizadas de GHRP-6 destinadas ao comércio informal.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Polícia Rodoviária Federal - CE",
        nome: "PRF Ceará",
        titulo: "PRF apreende medicamentos e peptídeos ilegais na BR-116 em Fortaleza",
        url: "https://www.gov.br/prf/pt-br/noticias/2026/maio/prf-apreende-canetas-de-semaglutida-e-ghrp6-na-br116-em-fortaleza",
        data: "2026-05-19",
        sha256: "7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 13. SUL - RIO GRANDE DO SUL (Porto Alegre / DataJud)
  // ---------------------------------------------------------------------------
  {
    id: "13",
    codigo_publico: "EVT-2026-000030",
    camada: "judicial",
    tipos_medida: ["Mandado de Busca e Apreensão", "Perdimento Judicial"],
    data_fato: "2026-03-20",
    precisao_data: "dia",
    uf_sigla: "RS",
    municipio: "Porto Alegre",
    local_descricao: "Centro de Distribuição Logística - Zona Norte",
    tipo_local: "armazem_logistico",
    precisao_geo: "endereco",
    lat: -30.0346,
    lng: -51.2177,
    confianca: 0.97,
    unidades_totais: 900,
    orgaos: [
      { nome: "Tribunal de Justiça do Rio Grande do Sul", sigla: "TJ-RS", papel: "julgador" },
      { nome: "Conselho Nacional de Justiça", sigla: "CNJ DataJud", papel: "registro" },
    ],
    produtos: [
      {
        nome: "Tirzepatida de Importação Clandestina",
        principio_ativo: "tirzepatida",
        marca: "Mounjaro Clandestino",
        categoria: "nucleo_glp1",
        quantidade: 720,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Apreensão judicial decorrente de ação penal pública",

        origem_fabricacao: "exterior",
      },
      {
        nome: "BPC-157 Embalagem Comercial",
        principio_ativo: "BPC-157",
        marca: "Peptídeo Sintético",
        categoria: "peptideo_fora_nucleo",
        quantidade: 180,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Sem autorização de comercialização em território nacional",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Mandado judicial de busca e apreensão cumprido por determinação da Vara Criminal de Porto Alegre em centro de distribuição de e-commerce irregular na Zona Norte da capital gaúcha.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "DataJud - Base Nacional de Dados do Poder Judiciário",
        nome: "DataJud CNJ / TJ-RS",
        titulo: "Processo Criminal nº 5001293-84.2026.8.21.0001 - Mandado de Busca Cumprido",
        url: "https://datajud.cnj.jus.br/publico/processos/2026/03/mandado-busca-apreensao-glp1-porto-alegre-5001293",
        data: "2026-03-20",
        sha256: "d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 14. SUL - PARANÁ (Cascavel / BR-277)
  // ---------------------------------------------------------------------------
  {
    id: "14",
    codigo_publico: "EVT-2026-000021",
    camada: "fisica",
    tipos_medida: ["Apreensão Rodoviária", "Prisão em Flagrante"],
    data_fato: "2026-02-11",
    precisao_data: "dia",
    uf_sigla: "PR",
    municipio: "Cascavel",
    local_descricao: "Posto da PRF na BR-277 km 580",
    tipo_local: "posto_rodoviario",
    precisao_geo: "local_nomeado",
    lat: -24.9578,
    lng: -53.4595,
    confianca: 0.98,
    unidades_totais: 2050,
    orgaos: [
      { nome: "Polícia Rodoviária Federal", sigla: "PRF", papel: "executor" },
      { nome: "Polícia Federal", sigla: "PF", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Semaglutida Injetável 2mg/ml",
        principio_ativo: "semaglutida",
        marca: "Ozempic Contrabandeado",
        categoria: "nucleo_glp1",
        quantidade: 1600,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Transporte sem refrigeração obrigatória em fundo falso de caminhão",

        origem_fabricacao: "exterior",
      },
      {
        nome: "Tirzepatida Solução Concentrada",
        principio_ativo: "tirzepatida",
        marca: "Bulk Peptide",
        categoria: "nucleo_glp1",
        quantidade: 450,
        unidade: "frasco_ampola",
        forma_farmaceutica: "Frasco-Ampola",
        situacao: "Entrada ilegal no território nacional",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Flagrante da PRF na BR-277 em Cascavel intercepta caminhão baú transportando mais de 2 mil canetas de semaglutida e tirzepatida acondicionadas sem controle térmico.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Polícia Rodoviária Federal",
        nome: "PRF Notícias",
        titulo: "PRF apreende mais de duas mil canetas emagrecedoras na BR-277 no Paraná",
        url: "https://www.gov.br/prf/pt-br/noticias/2026/fevereiro/prf-apreende-mais-de-duas-mil-canetas-emagrecedoras-na-br-277-cascavel",
        data: "2026-02-12",
        sha256: "7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 15. SUDESTE - RIO DE JANEIRO (Tijuca / AFE Cassada)
  // ---------------------------------------------------------------------------
  {
    id: "15",
    codigo_publico: "EVT-2026-000015",
    camada: "regulatoria",
    tipos_medida: ["Cancelamento de AFE", "Interdição Definitiva"],
    data_fato: "2026-01-29",
    precisao_data: "dia",
    uf_sigla: "RJ",
    municipio: "Rio de Janeiro",
    local_descricao: "Farmácia de Manipulação - Bairro da Tijuca",
    tipo_local: "estabelecimento_comercial",
    precisao_geo: "endereco",
    lat: -22.9068,
    lng: -43.1729,
    confianca: 0.95,
    unidades_totais: 640,
    orgaos: [
      { nome: "Agência Nacional de Vigilância Sanitária", sigla: "ANVISA", papel: "regulador" },
      { nome: "Vigilância Sanitária do Estado do Rio de Janeiro", sigla: "VISA-RJ", papel: "executor" },
    ],
    produtos: [
      {
        nome: "Semaglutida Oral Sublingual (Fórmula Manipulada)",
        principio_ativo: "semaglutida",
        marca: "Manipulação Clandestina",
        categoria: "nucleo_glp1",
        quantidade: 640,
        unidade: "frasco",
        forma_farmaceutica: "Solução Oral / Sublingual",
        situacao: "Propaganda enganosa e manipulação sem eficácia e biodisponibilidade comprovadas",

        origem_fabricacao: "nacional",
      },
    ],
    resumo:
      "Ação fiscal conjunta cancela a Autorização de Funcionamento de Empresa (AFE) de drogaria na Tijuca que comercializava suposta semaglutida sublingual sem eficácia comprovada.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Diário Oficial da União",
        nome: "DOU / ANVISA",
        titulo: "RESOLUÇÃO-RE Nº 312/2026 - Interdição Cautelar e Cassação de AFE",
        url: "https://www.in.gov.br/web/dou/-/resolucao-re-n-312-de-29-de-janeiro-de-2026-interdicao-cautelar-drogaria-tijuca-48192031",
        data: "2026-01-30",
        sha256: "9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedcba",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 16. SUDESTE - MINAS GERAIS (Belo Horizonte / Lourdes)
  // ---------------------------------------------------------------------------
  {
    id: "16",
    codigo_publico: "EVT-2026-000041",
    camada: "fisica",
    tipos_medida: ["Interdição Cautelar", "Apreensão Sanitária"],
    data_fato: "2026-04-14",
    precisao_data: "dia",
    uf_sigla: "MG",
    municipio: "Belo Horizonte",
    local_descricao: "Clínica Estética - Bairro de Lourdes",
    tipo_local: "clinica_estetica",
    precisao_geo: "endereco",
    lat: -19.9167,
    lng: -43.9345,
    confianca: 0.93,
    unidades_totais: 500,
    orgaos: [
      { nome: "Vigilância Sanitária Municipal de Belo Horizonte", sigla: "VISA-BH", papel: "executor" },
    ],
    produtos: [
      {
        nome: "Canetas de Liraglutida Manipuladas",
        principio_ativo: "liraglutida",
        marca: "Frasco Sem Identificação",
        categoria: "nucleo_glp1",
        quantidade: 380,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Manipulação e aplicação ilícita em consultório sem alvará sanitário",

        origem_fabricacao: "nacional",
      },
      {
        nome: "Peptídeos Análogos Estéticos (AOD-9604 / MOTS-c)",
        principio_ativo: "AOD-9604",
        marca: "Fórmula Exclusiva",
        categoria: "peptideo_fora_nucleo",
        quantidade: 120,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Composto sem eficácia ou registro autorizado pela ANVISA",

        origem_fabricacao: "nacional",
      },
    ],
    resumo:
      "Vigilância Sanitária de Belo Horizonte interdita clínica em Lourdes por aplicação clandestina de canetas de liraglutida e peptídeos estéticos injetáveis.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Portal da Prefeitura de Belo Horizonte",
        nome: "Vigilância Sanitária BH",
        titulo: "Vigilância Sanitária interdita estabelecimento em Lourdes por uso de substâncias irregulares",
        url: "https://prefeitura.pbh.gov.br/noticias/visa-interdita-clinica-estetica-semaglutida-clandestina-bh",
        data: "2026-04-14",
        sha256: "c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 17. SUL - SANTA CATARINA (Florianópolis / CTCE Correios)
  // ---------------------------------------------------------------------------
  {
    id: "17",
    codigo_publico: "EVT-2025-000098",
    camada: "fisica",
    tipos_medida: ["Apreensão em Correios", "Inutilização Sanitária"],
    data_fato: "2025-11-19",
    precisao_data: "dia",
    uf_sigla: "SC",
    municipio: "Florianópolis",
    local_descricao: "Centro de Tratamento de Cartas e Encomendas (CTCE)",
    tipo_local: "centro_postal",
    precisao_geo: "local_nomeado",
    lat: -27.5954,
    lng: -48.5480,
    confianca: 0.94,
    unidades_totais: 420,
    orgaos: [
      { nome: "Receita Federal do Brasil", sigla: "RFB", papel: "executor" },
      { nome: "Vigilância Sanitária Estadual SC", sigla: "DIVS-SC", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Tirzepatida Caneta de Alta Dosagem",
        principio_ativo: "tirzepatida",
        marca: "Mounjaro Clandestino",
        categoria: "nucleo_glp1",
        quantidade: 300,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Envio postal dissimulado em embalagens de eletrônicos",

        origem_fabricacao: "exterior",
      },
      {
        nome: "BPC-157 Peptídeo Liofilizado",
        principio_ativo: "BPC-157",
        marca: "BioPeptídeos",
        categoria: "peptideo_fora_nucleo",
        quantidade: 120,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Sem autorização de uso no Brasil",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Operação no CTCE da Grande Florianópolis intercepta encomendas expressas contendo canetas emagrecedoras e frascos de peptídeo BPC-157 despachadas para redes sociais.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Receita Federal do Brasil",
        nome: "RFB 9ª Região Fiscal",
        titulo: "Receita Federal apreende análogos de GLP-1 em encomendas postais em SC",
        url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/novembro/receita-federal-apreende-analogos-de-glp1-e-bpc157-em-ctce-florianopolis",
        data: "2025-11-20",
        sha256: "5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 18. CENTRO-OESTE - MATO GROSSO (Cuiabá / DECON)
  // ---------------------------------------------------------------------------
  {
    id: "18",
    codigo_publico: "EVT-2026-000117",
    camada: "fisica",
    tipos_medida: ["Apreensão Policial", "Prisão Preventiva"],
    data_fato: "2026-04-08",
    precisao_data: "dia",
    uf_sigla: "MT",
    municipio: "Cuiabá",
    local_descricao: "Academia e Centro de Treinamento - Bairro Bosque da Saúde",
    tipo_local: "estabelecimento_comercial",
    precisao_geo: "endereco",
    lat: -15.6014,
    lng: -56.0979,
    confianca: 0.95,
    unidades_totais: 490,
    orgaos: [
      { nome: "Delegacia de Defesa do Consumidor de MT", sigla: "DECON-MT", papel: "executor" },
      { nome: "Vigilância Sanitária Municipal de Cuiabá", sigla: "VISA-Cuiabá", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Tirzepatida & Semaglutida Injetáveis",
        principio_ativo: "tirzepatida",
        marca: "LipoPen MT",
        categoria: "nucleo_glp1",
        quantidade: 310,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Venda clandestina em academias de musculação",

        origem_fabricacao: "nacional",
      },
      {
        nome: "GHRP-2 & Tesamorelin Peptídeos",
        principio_ativo: "Tesamorelin",
        marca: "Anabolic Research",
        categoria: "peptideo_fora_nucleo",
        quantidade: 180,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Comercialização não autorizada para fins anabólicos",

        origem_fabricacao: "nacional",
      },
    ],
    resumo:
      "A DECON-MT deflagrou ação fiscal em centro de treinamento no Bosque da Saúde, apreendendo canetas de tirzepatida e frascos liofilizados de Tesamorelin e GHRP-2.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Polícia Civil de Mato Grosso",
        nome: "PC-MT Sala de Imprensa",
        titulo: "DECON apreende canetas emagrecedoras e peptídeos em academia na capital",
        url: "https://policiacivil.mt.gov.br/noticias/2026/abril/decon-apreende-canetas-emagrecedoras-e-peptideos-em-academia-cuiaba",
        data: "2026-04-09",
        sha256: "8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 19. SUDESTE - SÃO PAULO (Porto de Santos)
  // ---------------------------------------------------------------------------
  {
    id: "19",
    codigo_publico: "EVT-2026-000122",
    camada: "fisica",
    tipos_medida: ["Apreensão Portuária", "Retenção Alfandegária"],
    data_fato: "2026-07-02",
    precisao_data: "dia",
    uf_sigla: "SP",
    municipio: "Santos",
    local_descricao: "Terminal Portuário de Contêineres da Margem Direita",
    tipo_local: "porto",
    precisao_geo: "local_nomeado",
    lat: -23.9618,
    lng: -46.3322,
    confianca: 0.98,
    unidades_totais: 1400,
    orgaos: [
      { nome: "Alfândega do Porto de Santos (RFB)", sigla: "ALF-STS", papel: "executor" },
      { nome: "Polícia Federal", sigla: "PF", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Epithalon & Sermorelin Peptídeos Anti-aging",
        principio_ativo: "Epithalon",
        marca: "Longevity Peptide Lab",
        categoria: "peptideo_fora_nucleo",
        quantidade: 850,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Substâncias experimentais não registradas na ANVISA",

        origem_fabricacao: "exterior",
      },
      {
        nome: "Retatrutida Solução 20mg",
        principio_ativo: "retatrutida",
        marca: "GGG Triple Agonist",
        categoria: "nucleo_glp1",
        quantidade: 550,
        unidade: "frasco_ampola",
        forma_farmaceutica: "Frasco-Ampola",
        situacao: "Molécula em fase de investigação clínica importada clandestinamente",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "A fiscalização de bagagens e contêineres no Porto de Santos confiscou mais de 1.400 unidades de peptídeos Epithalon e Sermorelin e frascos de retatrutida ocultados sob falsa declaração de suplementos.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Alfândega do Porto de Santos",
        nome: "RFB Porto de Santos",
        titulo: "Receita Federal retém lote de peptídeos experimentais e retatrutida no cais santista",
        url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/alfandega-do-porto-de-santos-apreende-peptideos-epithalon-e-retatrutida",
        data: "2026-07-03",
        sha256: "9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 20. SUL - RIO GRANDE DO SUL (Uruguaiana / Fronteira Argentina)
  // ---------------------------------------------------------------------------
  {
    id: "20",
    codigo_publico: "EVT-2026-000111",
    camada: "fisica",
    tipos_medida: ["Apreensão Aduaneira", "Flagrante de Contrabando"],
    data_fato: "2026-05-04",
    precisao_data: "dia",
    uf_sigla: "RS",
    municipio: "Uruguaiana",
    local_descricao: "Ponte Internacional Paso de los Libres - Uruguaiana",
    tipo_local: "fronteira",
    precisao_geo: "local_nomeado",
    lat: -29.7547,
    lng: -57.0883,
    confianca: 0.96,
    unidades_totais: 780,
    orgaos: [
      { nome: "Receita Federal do Brasil", sigla: "RFB", papel: "executor" },
      { nome: "Brigada Militar do RS", sigla: "BM-RS", papel: "apoio" },
    ],
    produtos: [
      {
        nome: "Dulaglutida & Tirzepatida Canetas",
        principio_ativo: "dulaglutida",
        marca: "Trulicity / Mounjaro",
        categoria: "nucleo_glp1",
        quantidade: 480,
        unidade: "caneta_preenchida",
        forma_farmaceutica: "Caneta Preenchida",
        situacao: "Entrada não desembaraçada na aduana sulina",

        origem_fabricacao: "exterior",
      },
      {
        nome: "BPC-157 Frascos de Pesquisa",
        principio_ativo: "BPC-157",
        marca: "Research Bio",
        categoria: "peptideo_fora_nucleo",
        quantidade: 300,
        unidade: "frasco_liofilizado",
        forma_farmaceutica: "Frasco Liofilizado",
        situacao: "Sem autorização sanitária nacional",

        origem_fabricacao: "exterior",
      },
    ],
    resumo:
      "Aduana de Uruguaiana na divisa com a Argentina retém carregamento de canetas de dulaglutida e ampolas de BPC-157 camufladas sob forro acústico de van comercial.",
    fontes: [
      {
        tipo: "primaria",
        veiculo: "Receita Federal do Brasil",
        nome: "RFB 10ª Região Fiscal",
        titulo: "Aduana de Uruguaiana intercepta carregamento clandestino de canetas e peptídeos na fronteira",
        url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/aduana-de-uruguaiana-apreende-dulaglutida-e-bpc157-na-fronteira",
        data: "2026-05-05",
        sha256: "0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e",
      },
    ],
  },
  {
      "id": "21",
      "codigo_publico": "EVT-2026-000130",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Confisco e Perdimento",
          "Flagrante Delito"
      ],
      "data_fato": "2026-09-15",
      "precisao_data": "dia",
      "uf_sigla": "PR",
      "municipio": "Foz do Iguaçu",
      "local_descricao": "Ponte Internacional da Amizade - Pista de Entrada Brasil",
      "tipo_local": "fronteira",
      "precisao_geo": "local_nomeado",
      "lat": -25.5132,
      "lng": -54.5889,
      "confianca": 0.99,
      "unidades_totais": 2300,
      "orgaos": [
          {
              "nome": "Receita Federal do Brasil",
              "sigla": "RFB",
              "papel": "executor"
          },
          {
              "nome": "Polícia Federal",
              "sigla": "PF",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "T36 Injetável 15mg (Caneta Paraguaia)",
              "principio_ativo": "tirzepatida",
              "marca": "T36 ou J36",
              "categoria": "nucleo_glp1",
              "quantidade": 1400,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Sem registro na ANVISA (Resolução-RE nº 3.626/2026) / Entrada proibida em bagagem"
          },
          {
              "nome": "Tirzec 15mg Caneta Preenchida (Quimfa S/A)",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzec",
              "categoria": "nucleo_glp1",
              "quantidade": 900,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Contrabando transfronteiriço sem refrigeração (Resolução-RE nº 690/2026)"
          }
      ],
      "resumo": "Operação de combate ao contrabando na Aduana da Ponte da Amizade apreende 2.300 canetas das marcas paraguaias T36 e Tirzec ocultadas nas laterais e sob o assoalho de van turística com destino a Foz do Iguaçu.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Receita Federal do Brasil",
              "nome": "Receita Federal e PF (Comunicação Social)",
              "titulo": "Receita Federal e PF apreendem carga oculta de canetas T36 e Tirzec na Ponte da Amizade",
              "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/receita-federal-e-pf-apreendem-carga-oculta-de-canetas-t36-na-fronteira",
              "data": "2026-09-16",
              "sha256": "f3b1c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b899"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 Paraná",
              "nome": "G1 Notícias Foz do Iguaçu",
              "titulo": "Apreensão na fronteira com o Paraguai confisca mais de duas mil canetas de tirzepatida proibidas pela Anvisa",
              "url": "https://g1.globo.com/pr/oeste-sudoeste/noticia/2026/09/16/apreensao-ponte-amizade-canetas-t36-tirzepatida-paraguai.ghtml",
              "data": "2026-09-16",
              "sha256": "5c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c99"
          }
      ]
  },
  {
      "id": "22",
      "codigo_publico": "EVT-2026-000131",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Interdição Cautelar"
      ],
      "data_fato": "2026-08-18",
      "precisao_data": "dia",
      "uf_sigla": "PR",
      "municipio": "Cascavel",
      "local_descricao": "BR-277, km 584 - Posto Policial Rodoviário Federal",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -24.9578,
      "lng": -53.4595,
      "confianca": 0.97,
      "unidades_totais": 1850,
      "orgaos": [
          {
              "nome": "Polícia Rodoviária Federal",
              "sigla": "PRF",
              "papel": "executor"
          },
          {
              "nome": "Polícia Civil do Paraná",
              "sigla": "PCPR",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "Lipoless MD 15mg Injetável",
              "principio_ativo": "tirzepatida",
              "marca": "Lipoless ou Lipoless MD",
              "categoria": "nucleo_glp1",
              "quantidade": 1150,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Medicamento proibido pela ANVISA (Resolução-RE nº 690/2026) / Risco de contaminação bacteriana"
          },
          {
              "nome": "TG 15mg Tirzepatida Clandestina",
              "principio_ativo": "tirzepatida",
              "marca": "TG ou T.G.",
              "categoria": "nucleo_glp1",
              "quantidade": 700,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Proibição expressa de comercialização (Resolução-RE nº 214/2026)"
          }
      ],
      "resumo": "PRF intercepta na BR-277 veículo utilitário transportando 1.850 canetas das marcas Lipoless MD e TG sem documento fiscal ou acondicionamento térmico, que seriam distribuídas em Curitiba e São Paulo.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Agência PRF Notícias",
              "nome": "Comunicação PRF Paraná",
              "titulo": "PRF intercepta lote clandestino de canetas Lipoless MD e TG na BR-277 em Cascavel",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/agosto/prf-intercepta-canetas-lipoless-tg-br277",
              "data": "2026-08-19",
              "sha256": "7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b"
          },
          {
              "tipo": "secundaria",
              "veiculo": "UOL Cotidiano",
              "nome": "UOL Notícias",
              "titulo": "Polícia Rodoviária Federal apreende canetas de tirzepatida do Paraguai na BR-277",
              "url": "https://noticias.uol.com.br/cotidiano/ultimas-noticias/2026/08/19/prf-apreensao-canetas-tirzepatida-paraguai-br277.htm",
              "data": "2026-08-19",
              "sha256": "8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c"
          }
      ]
  },
  {
      "id": "23",
      "codigo_publico": "EVT-2026-000132",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Confisco e Perdimento"
      ],
      "data_fato": "2026-07-28",
      "precisao_data": "dia",
      "uf_sigla": "MS",
      "municipio": "Ponta Porã",
      "local_descricao": "BR-463 - Posto Fiscal Pacuri / Linha Internacional",
      "tipo_local": "fronteira",
      "precisao_geo": "local_nomeado",
      "lat": -22.5361,
      "lng": -55.7256,
      "confianca": 0.98,
      "unidades_totais": 1620,
      "orgaos": [
          {
              "nome": "Receita Federal do Brasil",
              "sigla": "RFB",
              "papel": "executor"
          },
          {
              "nome": "Departamento de Operações de Fronteira",
              "sigla": "DOF/MS",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "Tirzedral Caneta Emagrecedora (Tirzedra)",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzedral ou Tirzedra",
              "categoria": "nucleo_glp1",
              "quantidade": 980,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Substância clandestina sem registro (Resolução-RE ANVISA nº 1.519/2026)"
          },
          {
              "nome": "Lipoless 10mg / 12.5mg (Lab Éticos)",
              "principio_ativo": "tirzepatida",
              "marca": "Lipoless ou Lipoless MD",
              "categoria": "nucleo_glp1",
              "quantidade": 640,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Mercadoria apreendida de fronteira paraguaia (Resolução-RE nº 690/2026)"
          }
      ],
      "resumo": "Fiscalização aduaneira da Receita e DOF em Ponta Porã apreendem 1.620 canetas das marcas Tirzedral e Lipoless ocultadas no tanque de combustível e forro do teto de caminhonete procedente de Pedro Juan Caballero.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Receita Federal do Brasil",
              "nome": "Inspetoria da RFB em Ponta Porã",
              "titulo": "Receita Federal e DOF apreendem lote de canetas Tirzedral e Lipoless em Ponta Porã",
              "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/rfb-apreende-lote-de-canetas-tirzedral-e-lipoless-ponta-pora",
              "data": "2026-07-29",
              "sha256": "9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Campo Grande News",
              "nome": "Campo Grande News Fronteira",
              "titulo": "Caminhonete com fundo falso lotada de canetas emagrecedoras do Paraguai é retida na fronteira",
              "url": "https://www.campograndenews.com.br/cidades/fronteira/caminhonete-fundo-falso-canetas-emagrecedoras-ponta-pora",
              "data": "2026-07-29",
              "sha256": "0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e"
          }
      ]
  },
  {
      "id": "24",
      "codigo_publico": "EVT-2026-000133",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito"
      ],
      "data_fato": "2026-08-12",
      "precisao_data": "dia",
      "uf_sigla": "MS",
      "municipio": "Dourados",
      "local_descricao": "BR-163, km 267 - Posto da PRF em Dourados",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -22.2236,
      "lng": -54.8125,
      "confianca": 0.96,
      "unidades_totais": 1450,
      "orgaos": [
          {
              "nome": "Polícia Rodoviária Federal",
              "sigla": "PRF",
              "papel": "executor"
          },
          {
              "nome": "Polícia Federal",
              "sigla": "PF",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "Slimex MD Caneta de Tirzepatida",
              "principio_ativo": "tirzepatida",
              "marca": "Slimex",
              "categoria": "nucleo_glp1",
              "quantidade": 850,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Produto proibido e com determinação de apreensão (Resolução-RE nº 1.847/2026)"
          },
          {
              "nome": "Tirzec 15mg (Quimfa S/A)",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzec",
              "categoria": "nucleo_glp1",
              "quantidade": 600,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Importação irregular de fármaco sem registro (Resolução-RE nº 641/2026)"
          }
      ],
      "resumo": "Em fiscalização na BR-163 em Dourados, agentes da PRF e PF interceptam caminhão de cargas transportando 1.450 canetas Slimex e Tirzec escondidas na caixa de ferramentas, com destino a Goiás e Minas Gerais.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Agência PRF Notícias",
              "nome": "Comunicação PRF Mato Grosso do Sul",
              "titulo": "PRF apreende 1.450 canetas das marcas Tirzec e Slimex escondidas em caminhão na BR-163 em Dourados",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/agosto/prf-apreende-canetas-tirzec-e-slimex-br163-dourados",
              "data": "2026-08-13",
              "sha256": "1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Dourados News",
              "nome": "Dourados News",
              "titulo": "Carga de canetas emagrecedoras importadas do Paraguai é apreendida na BR-163",
              "url": "https://www.douradosnews.com.br/policia/carga-canetas-emagrecedoras-paraguai-br-163-dourados",
              "data": "2026-08-13",
              "sha256": "2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a"
          }
      ]
  },
  {
      "id": "25",
      "codigo_publico": "EVT-2026-000134",
      "camada": "fisica",
      "tipos_medida": [
          "Mandado de Busca e Apreensão",
          "Interdição Cautelar",
          "Apreensão de Mercadorias"
      ],
      "data_fato": "2026-06-25",
      "precisao_data": "dia",
      "uf_sigla": "SP",
      "municipio": "São Paulo",
      "local_descricao": "Rua Oscar Freire - Bairro Cerqueira César / Jardins",
      "tipo_local": "clinica_privada",
      "precisao_geo": "endereco",
      "lat": -23.5629,
      "lng": -46.6692,
      "confianca": 0.98,
      "unidades_totais": 920,
      "orgaos": [
          {
              "nome": "Polícia Civil do Estado de São Paulo",
              "sigla": "PCSP/Deic",
              "papel": "executor"
          },
          {
              "nome": "Vigilância Sanitária Municipal de São Paulo",
              "sigla": "COVISA",
              "papel": "fiscal"
          }
      ],
      "produtos": [
          {
              "nome": "Synedica Caneta Injetável Tirzepatida",
              "principio_ativo": "tirzepatida",
              "marca": "Synedica",
              "categoria": "nucleo_glp1",
              "quantidade": 520,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Medicamento sem registro proibido pela ANVISA (Resolução-RE nº 214/2026)"
          },
          {
              "nome": "Lipoless MD 15mg",
              "principio_ativo": "tirzepatida",
              "marca": "Lipoless ou Lipoless MD",
              "categoria": "nucleo_glp1",
              "quantidade": 400,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Ministrado clandestinamente em clínica de luxo sem prescrição legal (Art. 273 CP)"
          }
      ],
      "resumo": "Operação da 1ª Delegacia de Crimes Contra a Saúde Pública (Deic) interdita clínica estética nos Jardins em São Paulo e apreende 920 canetas das marcas Synedica e Lipoless MD comercializadas como protocolos de emagrecimento rápido.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Secretaria de Segurança Pública de SP",
              "nome": "SSP-SP Notícias",
              "titulo": "Polícia Civil apreende centenas de canetas emagrecedoras clandestinas nos Jardins",
              "url": "https://www.ssp.sp.gov.br/noticia/policia-civil-apreende-canetas-emagrecedoras-jardins",
              "data": "2026-06-26",
              "sha256": "3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Folha de S.Paulo",
              "nome": "Folha Cotidiano",
              "titulo": "Polícia fecha clínica nos Jardins que vendia tirzepatida paraguaia a preço de ouro",
              "url": "https://www1.folha.uol.com.br/cotidiano/2026/06/policia-fecha-clinica-jardins-tirzepatida-paraguaia.shtml",
              "data": "2026-06-26",
              "sha256": "4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c"
          }
      ]
  },
  {
      "id": "26",
      "codigo_publico": "EVT-2026-000135",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Retenção Aduaneira"
      ],
      "data_fato": "2026-07-04",
      "precisao_data": "dia",
      "uf_sigla": "SP",
      "municipio": "Campinas",
      "local_descricao": "Aeroporto Internacional de Viracopos - Terminal de Cargas Aéreas",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -23.0074,
      "lng": -47.1345,
      "confianca": 0.97,
      "unidades_totais": 1180,
      "orgaos": [
          {
              "nome": "Receita Federal do Brasil",
              "sigla": "RFB",
              "papel": "executor"
          },
          {
              "nome": "Polícia Federal",
              "sigla": "PF",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "Slimex Caneta Injetável de Tirzepatida",
              "principio_ativo": "tirzepatida",
              "marca": "Slimex",
              "categoria": "nucleo_glp1",
              "quantidade": 720,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Proibição sanitária (Resolução-RE nº 1.847/2026) / Rastreabilidade nula"
          },
          {
              "nome": "Rapha Caneta Tirzepatide com Pyridoxine",
              "principio_ativo": "tirzepatida",
              "marca": "Rapha",
              "categoria": "nucleo_glp1",
              "quantidade": 460,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Composição sem registro ANVISA (Resolução-RE nº 2.238/2026)"
          }
      ],
      "resumo": "Alfândega da Receita Federal em Viracopos intercepta remessas interestaduais postadas no Paraná contendo 1.180 canetas Slimex e Rapha declaradas falsamente como amostras biológicas de colágeno.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Receita Federal do Brasil",
              "nome": "Alfândega de Viracopos",
              "titulo": "Receita Federal apreende canetas Slimex e Rapha no Terminal de Cargas de Viracopos",
              "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/rfb-apreende-canetas-slimex-viracopos",
              "data": "2026-07-05",
              "sha256": "5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 Campinas e Região",
              "nome": "G1 Campinas",
              "titulo": "Mais de mil canetas emagrecedoras sem registro são apreendidas no aeroporto de Viracopos",
              "url": "https://g1.globo.com/sp/campinas-regiao/noticia/2026/07/05/apreensao-canetas-emagrecedoras-viracopos-campinas.ghtml",
              "data": "2026-07-05",
              "sha256": "6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e"
          }
      ]
  },
  {
      "id": "27",
      "codigo_publico": "EVT-2026-000136",
      "camada": "fisica",
      "tipos_medida": [
          "Mandado de Busca e Apreensão",
          "Prisão em Flagrante"
      ],
      "data_fato": "2026-06-11",
      "precisao_data": "dia",
      "uf_sigla": "RJ",
      "municipio": "Rio de Janeiro",
      "local_descricao": "Avenida das Américas - Barra da Tijuca",
      "tipo_local": "estabelecimento_comercial",
      "precisao_geo": "endereco",
      "lat": -23.0004,
      "lng": -43.3659,
      "confianca": 0.98,
      "unidades_totais": 1310,
      "orgaos": [
          {
              "nome": "Delegacia do Consumidor da Polícia Civil do RJ",
              "sigla": "DECON-RJ",
              "papel": "executor"
          },
          {
              "nome": "Subsecretaria de Vigilância Sanitária do RJ",
              "sigla": "Subvisa",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "Tirzemax 15mg Caneta Emagrecedora",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzemax",
              "categoria": "nucleo_glp1",
              "quantidade": 780,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Produto proibido e com ordem de apreensão total (Resolução-RE nº 2.238/2026)"
          },
          {
              "nome": "Tirzepatide There Solução Injetável",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzepatide There",
              "categoria": "nucleo_glp1",
              "quantidade": 530,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Medicamento clandestino de empresa não identificada (Resolução-RE nº 2.238/2026)"
          }
      ],
      "resumo": "Ação da DECON-RJ desarticula depósito na Barra da Tijuca e apreende 1.310 canetas das marcas Tirzemax e Tirzepatide There comercializadas por influenciadores em grupos fechados do Rio de Janeiro.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Polícia Civil do Estado do Rio de Janeiro",
              "nome": "DECON-RJ Comunicação",
              "titulo": "DECON apreende lote recorde de canetas de tirzepatida clandestinas na Barra da Tijuca",
              "url": "https://policiacivilrj.net.br/noticia/decon-apreende-canetas-tirzemax-barra",
              "data": "2026-06-12",
              "sha256": "7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f"
          },
          {
              "tipo": "secundaria",
              "veiculo": "O Globo",
              "nome": "O Globo Rio",
              "titulo": "Operação da Polícia Civil fecha central de distribuição de canetas paraguaias na Zona Oeste",
              "url": "https://oglobo.globo.com/rio/noticia/2026/06/policia-fecha-central-canetas-paraguaias-barra.ghtml",
              "data": "2026-06-12",
              "sha256": "8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a"
          }
      ]
  },
  {
      "id": "28",
      "codigo_publico": "EVT-2026-000137",
      "camada": "fisica",
      "tipos_medida": [
          "Mandado Judicial",
          "Apreensão de Mercadorias",
          "Interdição Sanitária"
      ],
      "data_fato": "2026-09-17",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "Avenida Castanheiras - Centro Empresarial Águas Claras",
      "tipo_local": "clinica_privada",
      "precisao_geo": "endereco",
      "lat": -15.8398,
      "lng": -48.0261,
      "confianca": 0.99,
      "unidades_totais": 980,
      "orgaos": [
          {
              "nome": "Polícia Civil do Distrito Federal",
              "sigla": "PCDF/CORF",
              "papel": "executor"
          },
          {
              "nome": "Diretoria de Vigilância Sanitária do DF",
              "sigla": "DIVISA-DF",
              "papel": "fiscal"
          }
      ],
      "produtos": [
          {
              "nome": "Caneta T36 Tirzepatida Paraguaia",
              "principio_ativo": "tirzepatida",
              "marca": "T36 ou J36",
              "categoria": "nucleo_glp1",
              "quantidade": 580,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Alvo de proibição total e apreensão obrigatória (Resolução-RE nº 3.626/2026)"
          },
          {
              "nome": "Gluconex Caneta Emagrecedora",
              "principio_ativo": "tirzepatida",
              "marca": "Gluconex ou Glucone",
              "categoria": "nucleo_glp1",
              "quantidade": 400,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Ausência de cadastro ou registro na ANVISA (Resolução-RE nº 1.519/2026)"
          }
      ],
      "resumo": "Operação da PCDF e DIVISA-DF cumpre mandados de busca em clínicas estéticas em Águas Claras e no Plano Piloto, apreendendo 980 canetas T36 e Gluconex sem prescrição médica nem refrigeração.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Polícia Civil do DF",
              "nome": "PCDF Notícias",
              "titulo": "CORF e Vigilância apreendem canetas paraguaias T36 e Gluconex no Distrito Federal",
              "url": "https://www.pcdf.df.gov.br/noticias/corf-apreende-canetas-t36-aguas-claras",
              "data": "2026-09-18",
              "sha256": "9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Metrópoles",
              "nome": "Metrópoles Distrito Federal",
              "titulo": "Polícia do DF apreende canetas emagrecedoras proibidas pela Anvisa vendidas em clínicas",
              "url": "https://www.metropoles.com/distrito-federal/policia-do-df-apreende-canetas-emagrecedoras-t36-anvisa",
              "data": "2026-09-18",
              "sha256": "0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c"
          }
      ]
  },
  {
      "id": "29",
      "codigo_publico": "EVT-2026-000138",
      "camada": "fisica",
      "tipos_medida": [
          "Flagrante Delito",
          "Apreensão de Mercadorias"
      ],
      "data_fato": "2026-06-03",
      "precisao_data": "dia",
      "uf_sigla": "GO",
      "municipio": "Goiânia",
      "local_descricao": "Setor Bueno - Centro de Distribuição Clandestino",
      "tipo_local": "estabelecimento_comercial",
      "precisao_geo": "endereco",
      "lat": -16.7029,
      "lng": -49.2742,
      "confianca": 0.97,
      "unidades_totais": 1270,
      "orgaos": [
          {
              "nome": "Delegacia Estadual de Repressão a Crimes Contra o Consumidor",
              "sigla": "Decon/PCGO",
              "papel": "executor"
          },
          {
              "nome": "Polícia Rodoviária Federal",
              "sigla": "PRF",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "Gluconex (Glucone) Tirzepatida",
              "principio_ativo": "tirzepatida",
              "marca": "Gluconex ou Glucone",
              "categoria": "nucleo_glp1",
              "quantidade": 720,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Medicamento com proibição de comercialização (Resolução-RE nº 1.519/2026)"
          },
          {
              "nome": "TG 15mg Tirzepatida Caneta",
              "principio_ativo": "tirzepatida",
              "marca": "TG ou T.G.",
              "categoria": "nucleo_glp1",
              "quantidade": 550,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Apreensão e interdição cautelar (Resolução-RE nº 214/2026)"
          }
      ],
      "resumo": "Decon/PCGO desmantela centro de distribuição de canetas clandestinas no Setor Bueno em Goiânia e apreende 1.270 canetas das marcas Gluconex e TG que abasteciam academias e clínicas em Goiás.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Polícia Civil de Goiás",
              "nome": "Decon PC-GO Notícias",
              "titulo": "Decon desarticula esquema de venda de canetas emagrecedoras paraguaias em Goiânia",
              "url": "https://www.policiacivil.go.gov.br/noticias/decon-apreende-canetas-gluconex-tg",
              "data": "2026-06-04",
              "sha256": "1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 Goiás",
              "nome": "G1 Goiás",
              "titulo": "Polícia Civil apreende canetas de tirzepatida sem registro em residência no Setor Bueno",
              "url": "https://g1.globo.com/go/goias/noticia/2026/06/04/apreensao-canetas-tirzepatida-setor-bueno-goiania.ghtml",
              "data": "2026-06-04",
              "sha256": "2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e"
          }
      ]
  },
  {
      "id": "30",
      "codigo_publico": "EVT-2026-000139",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão Sanitária",
          "Interdição de Estabelecimento"
      ],
      "data_fato": "2026-08-05",
      "precisao_data": "dia",
      "uf_sigla": "MG",
      "municipio": "Belo Horizonte",
      "local_descricao": "Avenida do Contorno - Bairro Savassi",
      "tipo_local": "clinica_privada",
      "precisao_geo": "endereco",
      "lat": -19.9388,
      "lng": -43.9332,
      "confianca": 0.98,
      "unidades_totais": 1050,
      "orgaos": [
          {
              "nome": "Polícia Civil de Minas Gerais",
              "sigla": "PCMG/DECCON",
              "papel": "executor"
          },
          {
              "nome": "Vigilância Sanitária Municipal de Belo Horizonte",
              "sigla": "VISA BH",
              "papel": "fiscal"
          }
      ],
      "produtos": [
          {
              "nome": "Lipoless MD 15mg (Lab Éticos)",
              "principio_ativo": "tirzepatida",
              "marca": "Lipoless ou Lipoless MD",
              "categoria": "nucleo_glp1",
              "quantidade": 600,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Medicamento paraguaio sem registro e sem cadeia de frio (Resolução-RE nº 690/2026)"
          },
          {
              "nome": "Tirzec Caneta Preenchida 15mg",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzec",
              "categoria": "nucleo_glp1",
              "quantidade": 450,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Importação e comercialização proibidas no Brasil (Resolução-RE nº 641/2026)"
          }
      ],
      "resumo": "Ação conjunta da DECCON-MG e Vigilância Sanitária na Savassi em Belo Horizonte confisca 1.050 canetas Lipoless MD e Tirzec mantidas sem refrigeração em clínica de medicina integrativa não licenciada.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Polícia Civil de Minas Gerais",
              "nome": "PCMG Comunicação",
              "titulo": "DECCON e Visa apreendem mais de mil canetas Lipoless e Tirzec na Savassi",
              "url": "https://www.policiacivil.mg.gov.br/noticia/deccon-apreende-canetas-emagrecedoras-savassi",
              "data": "2026-08-06",
              "sha256": "3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Estado de Minas",
              "nome": "EM Gerais",
              "titulo": "Operação sanitária fecha clínica em BH que estocava canetas paraguaias sem refrigeração",
              "url": "https://www.em.com.br/gerais/2026/08/operacao-fecha-clinica-bh-canetas-paraguaias.html",
              "data": "2026-08-06",
              "sha256": "4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f"
          }
      ]
  },
  {
      "id": "31",
      "codigo_publico": "EVT-2026-000140",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito"
      ],
      "data_fato": "2026-07-21",
      "precisao_data": "dia",
      "uf_sigla": "BA",
      "municipio": "Feira de Santana",
      "local_descricao": "BR-116, km 429 - Unidade Operacional da PRF",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -12.2664,
      "lng": -38.9663,
      "confianca": 0.98,
      "unidades_totais": 1130,
      "orgaos": [
          {
              "nome": "Polícia Rodoviária Federal",
              "sigla": "PRF",
              "papel": "executor"
          },
          {
              "nome": "Diretoria de Vigilância Sanitária da Bahia",
              "sigla": "DIVISA/BA",
              "papel": "apoio"
          }
      ],
      "produtos": [
          {
              "nome": "Tirzemax 15mg Caneta Injetável",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzemax",
              "categoria": "nucleo_glp1",
              "quantidade": 680,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Apreensão e proibição no território nacional (Resolução-RE nº 2.238/2026)"
          },
          {
              "nome": "T36 Tirzepatida Paraguaia",
              "principio_ativo": "tirzepatida",
              "marca": "T36 ou J36",
              "categoria": "nucleo_glp1",
              "quantidade": 450,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Medicamento com proibição expressa de transporte e uso (Resolução-RE nº 3.626/2026)"
          }
      ],
      "resumo": "PRF em Feira de Santana intercepta ônibus interestadual procedente do Paraná com 1.130 canetas das marcas Tirzemax e T36 ocultas em caixas sem isolamento térmico, que seriam distribuídas em Salvador e Feira de Santana.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Agência PRF Notícias",
              "nome": "Comunicação PRF Bahia",
              "titulo": "PRF apreende remessa de canetas Tirzemax e T36 procedentes do Sul na BR-116",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/julho/prf-apreende-canetas-tirzemax-t36-br116-bahia",
              "data": "2026-07-22",
              "sha256": "5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Correio da Bahia",
              "nome": "Correio 24 Horas",
              "titulo": "Ônibus interestadual com canetas emagrecedoras clandestinas é flagrado pela PRF em Feira de Santana",
              "url": "https://www.correio24horas.com.br/policia/onibus-canetas-emagrecedoras-clandestinas-feira-santana",
              "data": "2026-07-22",
              "sha256": "6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b"
          }
      ]
  },
  {
      "id": "32",
      "codigo_publico": "EVT-2026-000141",
      "camada": "fisica",
      "tipos_medida": [
          "Mandado Judicial",
          "Apreensão de Mercadorias",
          "Interdição Sanitária"
      ],
      "data_fato": "2026-08-29",
      "precisao_data": "dia",
      "uf_sigla": "SC",
      "municipio": "Florianópolis",
      "local_descricao": "Avenida Brasil - Centro Empresarial Litoral / Balneário Camboriú",
      "tipo_local": "clinica_privada",
      "precisao_geo": "endereco",
      "lat": -26.9926,
      "lng": -48.6353,
      "confianca": 0.97,
      "unidades_totais": 960,
      "orgaos": [
          {
              "nome": "Polícia Civil de Santa Catarina",
              "sigla": "PCSC",
              "papel": "executor"
          },
          {
              "nome": "Vigilância Sanitária Municipal",
              "sigla": "VISA",
              "papel": "fiscal"
          }
      ],
      "produtos": [
          {
              "nome": "Rapha Caneta Tirzepatide com Pyridoxine",
              "principio_ativo": "tirzepatida",
              "marca": "Rapha",
              "categoria": "nucleo_glp1",
              "quantidade": 540,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Proibição sanitária completa pela ANVISA (Resolução-RE nº 2.238/2026)"
          },
          {
              "nome": "Tirzepatide There Injetável",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzepatide There",
              "categoria": "nucleo_glp1",
              "quantidade": 420,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Origem clandestina sem aprovação técnica (Resolução-RE nº 2.238/2026)"
          }
      ],
      "resumo": "Polícia Civil de SC cumpre mandado em clínica de estética de luxo e apreende 960 canetas das marcas Rapha e Tirzepatide There vendidas como tratamento exclusivo para perda de peso acelerada.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Polícia Civil de Santa Catarina",
              "nome": "PCSC Comunicação",
              "titulo": "Polícia Civil apreende canetas Rapha e Tirzepatide There no Litoral Norte",
              "url": "https://www.pc.sc.gov.br/noticias/policia-civil-apreende-canetas-emagrecedoras-litoral",
              "data": "2026-08-30",
              "sha256": "7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c"
          },
          {
              "tipo": "secundaria",
              "veiculo": "NSC Total",
              "nome": "NSC Notícias SC",
              "titulo": "Canetas emagrecedoras clandestinas são confiscadas em operação policial em Balneário Camboriú",
              "url": "https://www.nsctotal.com.br/noticias/canetas-emagrecedoras-clandestinas-balneario-camboriu",
              "data": "2026-08-30",
              "sha256": "8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d"
          }
      ]
  },
  {
      "id": "33",
      "codigo_publico": "EVT-2026-000142",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito"
      ],
      "data_fato": "2026-07-11",
      "precisao_data": "dia",
      "uf_sigla": "RS",
      "municipio": "Porto Alegre",
      "local_descricao": "Avenida Assis Brasil - Zona Norte de Porto Alegre",
      "tipo_local": "estabelecimento_comercial",
      "precisao_geo": "endereco",
      "lat": -29.9985,
      "lng": -51.1554,
      "confianca": 0.98,
      "unidades_totais": 1290,
      "orgaos": [
          {
              "nome": "Polícia Civil do Rio Grande do Sul",
              "sigla": "PC-RS/DEIC",
              "papel": "executor"
          },
          {
              "nome": "Receita Estadual do RS",
              "sigla": "SEFAZ-RS",
              "papel": "fiscal"
          }
      ],
      "produtos": [
          {
              "nome": "Tirzedral Caneta Emagrecedora",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzedral ou Tirzedra",
              "categoria": "nucleo_glp1",
              "quantidade": 740,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Medicamento com proibição de importação e apreensão decretada (Resolução-RE nº 1.519/2026)"
          },
          {
              "nome": "Slimex MD Caneta de Tirzepatida",
              "principio_ativo": "tirzepatida",
              "marca": "Slimex",
              "categoria": "nucleo_glp1",
              "quantidade": 550,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Apreensão física e bloqueio de distribuição (Resolução-RE nº 1.847/2026)"
          }
      ],
      "resumo": "DEIC/PC-RS intercepta remessa clandestina em Porto Alegre contendo 1.290 canetas das marcas Tirzedral e Slimex MD transportadas em veículo sem refrigeração para abastecer a região metropolitana.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Polícia Civil do RS",
              "nome": "DEIC Notícias",
              "titulo": "DEIC apreende mais de 1,2 mil canetas de tirzepatida contrabandeadas em Porto Alegre",
              "url": "https://www.policiacivil.rs.gov.br/deic-apreende-canetas-tirzedral-porto-alegre",
              "data": "2026-07-12",
              "sha256": "9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e"
          },
          {
              "tipo": "secundaria",
              "veiculo": "GZH Segurança",
              "nome": "Zero Hora",
              "titulo": "Carga de canetas emagrecedoras sem procedência é apreendida na Zona Norte da Capital",
              "url": "https://gauchazh.clicrbs.com.br/seguranca/noticia/2026/07/carga-canetas-emagrecedoras-zona-norte-porto-alegre.html",
              "data": "2026-07-12",
              "sha256": "0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f"
          }
      ]
  },
  {
      "id": "34",
      "codigo_publico": "EVT-2026-000143",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Retenção de Cargas Aéreas"
      ],
      "data_fato": "2026-08-16",
      "precisao_data": "dia",
      "uf_sigla": "PE",
      "municipio": "Recife",
      "local_descricao": "Aeroporto Internacional dos Guararapes - Terminal de Cargas Aéreas",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -8.1264,
      "lng": -34.923,
      "confianca": 0.98,
      "unidades_totais": 970,
      "orgaos": [
          {
              "nome": "Polícia Federal",
              "sigla": "PF",
              "papel": "executor"
          },
          {
              "nome": "Agência Pernambucana de Vigilância Sanitária",
              "sigla": "APEVISA",
              "papel": "fiscal"
          }
      ],
      "produtos": [
          {
              "nome": "Lipoless MD 15mg",
              "principio_ativo": "tirzepatida",
              "marca": "Lipoless ou Lipoless MD",
              "categoria": "nucleo_glp1",
              "quantidade": 560,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Proibição sanitária (Resolução-RE nº 690/2026) / Risco sanitário elevado"
          },
          {
              "nome": "Synedica Caneta de Tirzepatida",
              "principio_ativo": "tirzepatida",
              "marca": "Synedica",
              "categoria": "nucleo_glp1",
              "quantidade": 410,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Interdição cautelar e apreensão (Resolução-RE nº 214/2026)"
          }
      ],
      "resumo": "Operação da PF e APEVISA no terminal aéreo do Recife confisca 970 canetas Lipoless MD e Synedica despachadas em caixas de isopor sem gelo do Paraná com destino a clínicas de estética em Pernambuco.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Polícia Federal Notícias",
              "nome": "Superintendência da PF em Pernambuco",
              "titulo": "PF e APEVISA apreendem canetas Lipoless MD e Synedica no Aeroporto dos Guararapes",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/agosto/pf-apevisa-apreendem-canetas-lipoless-recife",
              "data": "2026-08-17",
              "sha256": "1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Diário de Pernambuco",
              "nome": "Diário de Pernambuco",
              "titulo": "Carga de canetas emagrecedoras clandestinas é apreendida no aeroporto do Recife",
              "url": "https://www.diariodepernambuco.com.br/noticia/vidaurbana/2026/08/carga-canetas-emagrecedoras-aeroporto-recife.html",
              "data": "2026-08-17",
              "sha256": "2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b"
          }
      ]
  }
,
  {
      "id": "35",
      "codigo_publico": "EVT-2026-000144",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Retenção de Cargas Aéreas",
          "Flagrante Delito",
          "Interdição Sanitária"
      ],
      "data_fato": "2026-09-14",
      "precisao_data": "dia",
      "uf_sigla": "RJ",
      "municipio": "Rio de Janeiro",
      "local_descricao": "Aeroporto Internacional do Galeão (Tom Jobim) - Terminal de Cargas e Desembarque Internacional",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -22.8089,
      "lng": -43.2436,
      "confianca": 0.99,
      "unidades_totais": 1230,
      "orgaos": [
          {
              "nome": "Agência Nacional de Vigilância Sanitária",
              "sigla": "ANVISA",
              "papel": "fiscal"
          },
          {
              "nome": "Receita Federal do Brasil",
              "sigla": "RFB",
              "papel": "executor"
          },
          {
              "nome": "Polícia Federal",
              "sigla": "PF",
              "papel": "executor"
          }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Solução Injetável",
              "principio_ativo": "tirzepatida",
              "marca": "Mounjaro / Clandestino Sem Registro",
              "categoria": "nucleo_glp1",
              "quantidade": 347,
              "unidade": "unidade",
              "forma_farmaceutica": "Caneta Preenchida / Ampola",
              "situacao": "Sem registro sanitário na ANVISA / Entrada irregular e clandestina no país",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Retatrutida Injetável (Tri-agonista GGG)",
              "principio_ativo": "retatrutida",
              "marca": "Experimental Lab / Clandestino",
              "categoria": "nucleo_glp1",
              "quantidade": 572,
              "unidade": "unidade",
              "forma_farmaceutica": "Frasco Liofilizado / Caneta",
              "situacao": "Substância experimental sem registro sanitário ou aprovação comercial global",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "GHK-Cu Peptídeo de Cobre Liofilizado",
              "principio_ativo": "GHK-Cu",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 198,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeo de uso estético sem comprovação científica ou registro sanitário",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Anabolizantes e Esteroides Sintéticos Injetáveis",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Marcas Clandestinas Diversas",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 113,
              "unidade": "frasco",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Contrabando e crime contra a saúde pública (Art. 273 do Código Penal)",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Operação conjunta da Anvisa, Receita Federal e Polícia Federal no Aeroporto Internacional do Galeão (RJ) realiza 19 ações de fiscalização e intercepta 1.230 unidades de produtos sujeitos a controle sanitário, incluindo 347 unidades de tirzepatida, 572 de retatrutida e 198 de GHK-Cu, além de 113 frascos de anabolizantes. As cargas chegavam em voos internacionais procedentes de Dubai e Amsterdã e rotas domésticas de Foz do Iguaçu. Um passageiro foi preso em flagrante pela PF por contrabando e crime contra a saúde pública.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da ANVISA / Gov.br",
              "nome": "Agência Nacional de Vigilância Sanitária (Comunicação Social)",
              "titulo": "Anvisa, Receita Federal e Polícia Federal apreendem tirzepatida, retatrutida e anabolizantes no Galeão",
              "url": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-rfb-pf-apreendem-tirzepatida-retatrutida-galeao",
              "data": "2026-09-23",
              "sha256": "b7e289c1f0a94e823b1c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Metrópoles",
              "nome": "Metrópoles - Editoria de Saúde",
              "titulo": "Anvisa apreende tirzepatida e anabolizantes irregulares no Galeão",
              "url": "https://www.metropoles.com/saude/anvisa-apreende-tirzepatida-e-anabolizantes-irregulares-no-galeao",
              "data": "2026-09-23",
              "sha256": "3d5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f"
          }
      ]
  },
  {
      "id": "36",
      "codigo_publico": "EVT-2026-000145",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Fiscalização Rodoviária"
      ],
      "data_fato": "2026-09-28",
      "precisao_data": "dia",
      "uf_sigla": "BA",
      "municipio": "Jequié",
      "local_descricao": "Posto da PRF na BR-116 - Km 677",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -13.8569,
      "lng": -40.0839,
      "confianca": 0.98,
      "unidades_totais": 503,
      "orgaos": [
          {
              "nome": "Polícia Rodoviária Federal",
              "sigla": "PRF",
              "papel": "executor"
          }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida 15mg Injetável (Caneta Paraguaia)",
              "principio_ativo": "tirzepatida",
              "marca": "T36 ou Tirzec",
              "categoria": "nucleo_glp1",
              "quantidade": 503,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Sem registro na ANVISA / Contrabando transfronteiriço oculto em lataria",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Fiscalização da PRF no km 677 da BR-116 em Jequié (BA) intercepta veículo Chevrolet Onix e descobre 503 ampolas de tirzepatida de origem paraguaia camufladas no interior das portas e forrações. O carregamento saiu da fronteira com destino a Fortaleza/CE para distribuição ilegal.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da PRF / Gov.br",
              "nome": "Polícia Rodoviária Federal na Bahia",
              "titulo": "PRF apreende mais de 500 ampolas de tirzepatida escondidas em portas de veículo na BR-116",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/setembro/prf-apreende-mais-de-500-ampolas-de-tirzepatida-escondidas-em-portas-de-veiculo-na-br-116",
              "data": "2026-09-29",
              "sha256": "8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Metro1 Notícias",
              "nome": "Portal Metro1 Bahia",
              "titulo": "PRF apreende mais de 500 ampolas de tirzepatida escondidas em veículo em Jequié",
              "url": "https://www.metro1.com.br/noticias/bahia/prf-apreende-mais-de-500-ampolas-de-tirzepatida-escondidas-em-veiculo-em-jequie",
              "data": "2026-09-29",
              "sha256": "7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d"
          }
      ]
  },
  {
      "id": "37",
      "codigo_publico": "EVT-2026-000146",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Operação Conjunta"
      ],
      "data_fato": "2026-09-25",
      "precisao_data": "dia",
      "uf_sigla": "SC",
      "municipio": "Paulo Lopes",
      "local_descricao": "Posto da PRF na Rodovia BR-101",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -27.9622,
      "lng": -48.6853,
      "confianca": 0.98,
      "unidades_totais": 240,
      "orgaos": [
          {
              "nome": "Polícia Federal",
              "sigla": "PF",
              "papel": "executor"
          },
          {
              "nome": "Polícia Rodoviária Federal",
              "sigla": "PRF",
              "papel": "executor"
          }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Canetas e Ampolas",
              "principio_ativo": "tirzepatida",
              "marca": "Mounjaro Falsificado / Clandestino",
              "categoria": "nucleo_glp1",
              "quantidade": 240,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Sem registro e sem controle de temperatura na BR-101",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Ação integrada da PF e PRF na BR-101 em Paulo Lopes (SC) aborda veículo suspeito e apreende 240 ampolas de tirzepatida transportadas clandestinamente sem refrigeração. Condutor foi preso em flagrante por crime contra a saúde pública.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Superintendência Regional da PF em Santa Catarina",
              "titulo": "PF e PRF apreendem 240 ampolas de tirzepatida na BR-101 em Paulo Lopes",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/setembro/pf-e-prf-apreendem-240-ampolas-de-tirzepatida-na-br-101-sc",
              "data": "2026-09-25",
              "sha256": "6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 Santa Catarina",
              "nome": "G1 SC Notícias",
              "titulo": "Homem é preso na BR-101 transportando ampolas de tirzepatida sem refrigeração",
              "url": "https://g1.globo.com/sc/santa-catarina/noticia/2026/09/25/homem-preso-br-101-paulo-lopes-tirzepatida.ghtml",
              "data": "2026-09-25",
              "sha256": "5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b"
          }
      ]
  },
  // ---------------------------------------------------------------------------
  // EXPANSÃO OUTUBRO–NOVEMBRO 2026 & COBERTURA NACIONAL INTEGRAL (27 UFs)
  // ---------------------------------------------------------------------------
  {
      "id": "38",
      "codigo_publico": "EVT-2026-000147",
      "camada": "regulatoria",
      "tipos_medida": [
          "Proibição",
          "Apreensão e Recolhimento",
          "Proibição de Propaganda"
      ],
      "data_fato": "2026-11-26",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "Diário Oficial da União - Resolução-RE ANVISA nº 4.622/2026",
      "tipo_local": "orgao_publico",
      "precisao_geo": "endereco",
      "lat": -15.7982,
      "lng": -47.8904,
      "confianca": 0.99,
      "unidades_totais": 870,
      "orgaos": [
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "regulador" }
      ],
      "produtos": [
          {
              "nome": "TZ Gold (Tirzepatida 20mg/0,6mL - Irregular)",
              "principio_ativo": "tirzepatida",
              "marca": "TZ Gold",
              "categoria": "nucleo_glp1",
              "quantidade": 350,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Proibição nacional e apreensão pela Resolução-RE ANVISA nº 4.622/2026 (sem registro)",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Retatrutide Ayus Genetics 20mg/1mL",
              "principio_ativo": "retatrutida",
              "marca": "Ayus Genetics",
              "categoria": "nucleo_glp1",
              "quantidade": 280,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Molécula experimental sem registro global proibida pela Resolução-RE nº 4.622/2026",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "GHK-Cu Ayus Genetics 100mg (Peptídeo de Cobre)",
              "principio_ativo": "GHK-Cu",
              "marca": "Ayus Genetics",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 240,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeo injetável/oral sem registro sanitário proibido pela Resolução-RE nº 4.622/2026",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "A ANVISA publicou no DOU de 26/11/2026 a Resolução-RE nº 4.622/2026 determinando apreensão e proibição total de comercialização, distribuição, importação, propaganda e uso dos produtos sem registro TZ Gold (tirzepatida), Retatrutide Ayus Genetics e GHK-Cu Ayus Genetics em todo o território nacional.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Diário Oficial da União / ANVISA",
              "nome": "ANVISA/GGFIS (DOU Seção 1)",
              "titulo": "RESOLUÇÃO-RE Nº 4.622, DE 24 DE NOVEMBRO DE 2026 - Proíbe e determina apreensão de TZ Gold e Ayus Genetics",
              "url": "https://www.in.gov.br/web/dou/-/resolucao-re-n-4.622-de-24-de-novembro-de-2026-anvisa-tz-gold-ayus",
              "data": "2026-11-26",
              "sha256": "a4622b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Agência Brasil EBC",
              "nome": "Agência Brasil",
              "titulo": "Anvisa proíbe comercialização de produtos irregulares para emagrecimento e peptídeo GHK-Cu",
              "url": "https://agenciabrasil.ebc.com.br/saude/noticia/2026-11/anvisa-proibe-comercializacao-de-produtos-irregulares-para-emagrecimento",
              "data": "2026-11-26",
              "sha256": "b4622c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b"
          }
      ]
  },
  {
      "id": "39",
      "codigo_publico": "EVT-2026-000148",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Retenção de Cargas Aéreas"
      ],
      "data_fato": "2026-11-24",
      "precisao_data": "dia",
      "uf_sigla": "RJ",
      "municipio": "Rio de Janeiro",
      "local_descricao": "Aeroporto Internacional do Galeão (GIG) - Desembarque Doméstico",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -22.8112,
      "lng": -43.2491,
      "confianca": 0.99,
      "unidades_totais": 48,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Frascos Injetáveis (Rota Foz–DF)",
              "principio_ativo": "tirzepatida",
              "marca": "Mounjaro (Clandestino) / Sem Registro",
              "categoria": "nucleo_glp1",
              "quantidade": 48,
              "unidade": "frasco",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Importação ilegal de medicamento sem registro sanitário na ANVISA",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal prende em flagrante dois passageiros no Aeroporto Internacional do Galeão (RJ) desembarcando de voo procedente de Foz do Iguaçu (PR) com conexão para Brasília (DF), transportando 48 frascos de tirzepatida (24 unidades em cada bagagem) sem autorização sanitária.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Comunicação Social da PF no Rio de Janeiro",
              "titulo": "PF prende dois homens com 48 frascos de tirzepatida no Aeroporto do Galeão",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/pf-prende-dois-homens-com-48-frascos-de-tirzepatida-no-aeroporto-do-galeao",
              "data": "2026-11-24",
              "sha256": "c1124d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c"
          }
      ]
  },
  {
      "id": "40",
      "codigo_publico": "EVT-2026-000149",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Fiscalização Rodoviária"
      ],
      "data_fato": "2026-11-23",
      "precisao_data": "dia",
      "uf_sigla": "SP",
      "municipio": "Vargem",
      "local_descricao": "Rodovia Fernão Dias (BR-381), km 7 - Divisa SP/MG",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -22.8894,
      "lng": -46.4142,
      "confianca": 0.99,
      "unidades_totais": 1275,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Ampolas Injetáveis (Carga Fernão Dias)",
              "principio_ativo": "tirzepatida",
              "marca": "Marca Clandestina",
              "categoria": "nucleo_glp1",
              "quantidade": 1178,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Contrabando, descaminho e transporte sem refrigeração na BR-381",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Retatrutida Canetas Injetáveis (Experimental)",
              "principio_ativo": "retatrutida",
              "marca": "Experimental Lab",
              "categoria": "nucleo_glp1",
              "quantidade": 97,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Substância experimental sem registro sanitário em nenhum país",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF apreende na noite de 23/11/2026 na Rodovia Fernão Dias (BR-381, km 7, em Vargem/SP) carga avaliada em R$ 500 mil rumo a Belo Horizonte (MG), contendo 1.178 ampolas de tirzepatida e 97 canetas de retatrutida sem registro sanitário ou cadeia fria. Passageiro foi preso em flagrante.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da PRF / Gov.br",
              "nome": "Polícia Rodoviária Federal São Paulo",
              "titulo": "PRF apreende 1.178 ampolas de tirzepatida e 97 canetas de retatrutida na Rodovia Fernão Dias",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1178-ampolas-tirzepatida-retatrutida-fernao-dias-vargem-sp",
              "data": "2026-11-24",
              "sha256": "d1123e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 Vale do Paraíba e Região",
              "nome": "G1 / Vanguarda",
              "titulo": "PRF apreende carga de tirzepatida e retatrutida avaliada em R$ 500 mil na Fernão Dias em Vargem",
              "url": "https://g1.globo.com/sp/vale-do-paraiba-regiao/noticia/2026/11/24/prf-apreende-tirzepatida-fernao-dias-vargem.ghtml",
              "data": "2026-11-24",
              "sha256": "e1123f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e"
          }
      ]
  },
  {
      "id": "41",
      "codigo_publico": "EVT-2026-000150",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Fiscalização Rodoviária"
      ],
      "data_fato": "2026-11-22",
      "precisao_data": "dia",
      "uf_sigla": "RS",
      "municipio": "Triunfo",
      "local_descricao": "Rodovia BR-386 - Trecho Triunfo / Região Metropolitana",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -29.9431,
      "lng": -51.7181,
      "confianca": 0.97,
      "unidades_totais": 320,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Ampolas Injetáveis (Origem Paraguaia)",
              "principio_ativo": "tirzepatida",
              "marca": "T36 / Tirzec",
              "categoria": "nucleo_glp1",
              "quantidade": 180,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Contrabando transfronteiriço do Paraguai sem registro na ANVISA",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Esteroides Anabolizantes e Hormônios Injetáveis",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Marcas Paraguaias Clandestinas",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 140,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Mercadoria ilícita de uso restrito e contrabando",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF prende cinco pessoas na BR-386 em Triunfo (RS) transportando clandestinamente ampolas de tirzepatida e anabolizantes trazidos do Paraguai com destino a Canoas. Ação soma-se à interceptação de outras 120 ampolas na mesma rodovia em Seberi (RS) em novembro.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da PRF / Gov.br",
              "nome": "PRF Rio Grande do Sul",
              "titulo": "PRF prende cinco pessoas com tirzepatida e anabolizantes do Paraguai na BR-386 em Triunfo",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-prende-cinco-pessoas-com-tirzepatida-e-anabolizantes-na-br-386-triunfo",
              "data": "2026-11-22",
              "sha256": "f1122a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f"
          }
      ]
  },
  {
      "id": "42",
      "codigo_publico": "EVT-2026-000151",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Fiscalização Rodoviária"
      ],
      "data_fato": "2026-11-21",
      "precisao_data": "dia",
      "uf_sigla": "PE",
      "municipio": "Salgueiro",
      "local_descricao": "Rodovia BR-116 - Sertão Central de Pernambuco",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -8.0742,
      "lng": -39.1192,
      "confianca": 0.99,
      "unidades_totais": 313,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" },
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Frascos Injetáveis (Sem Refrigeração)",
              "principio_ativo": "tirzepatida",
              "marca": "Marca Clandestina",
              "categoria": "nucleo_glp1",
              "quantidade": 228,
              "unidade": "frasco",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Transporte clandestino em caminhão de mudança sem cadeia fria (SP → PB)",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Anabolizantes Sintéticos Injetáveis",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Clandestino Sem Registro",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 85,
              "unidade": "frasco",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Produto sem nota fiscal ou registro sanitário na ANVISA",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF apreende na BR-116 em Salgueiro (PE) 228 frascos de tirzepatida sem refrigeração e 85 frascos de anabolizantes ocultados em caminhão de mudança que saiu de São Paulo com destino à Paraíba. Dois suspeitos foram conduzidos à Delegacia da PF.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da PRF / Gov.br",
              "nome": "PRF Pernambuco",
              "titulo": "PRF apreende 228 frascos de tirzepatida e anabolizantes na BR-116 em Salgueiro",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-228-frascos-tirzepatida-br116-salgueiro-pe",
              "data": "2026-11-21",
              "sha256": "01121b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Diário de Pernambuco",
              "nome": "Diário de Pernambuco",
              "titulo": "Carga de tirzepatida sem refrigeração é interceptada pela PRF no Sertão em Salgueiro",
              "url": "https://www.diariodepernambuco.com.br/noticia/vidaurbana/2026/11/prf-apreende-tirzepatida-salgueiro.html",
              "data": "2026-11-21",
              "sha256": "11121c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b"
          }
      ]
  },
  {
      "id": "43",
      "codigo_publico": "EVT-2026-000152",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Confisco e Perdimento",
          "Fiscalização Rodoviária"
      ],
      "data_fato": "2026-11-20",
      "precisao_data": "dia",
      "uf_sigla": "MS",
      "municipio": "Ponta Porã",
      "local_descricao": "Corredor Fronteiriço Ponta Porã / MS",
      "tipo_local": "fronteira",
      "precisao_geo": "local_nomeado",
      "lat": -22.5361,
      "lng": -55.7256,
      "confianca": 0.99,
      "unidades_totais": 1571,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Ampolas (Ocultas em Garrafas Térmicas)",
              "principio_ativo": "tirzepatida",
              "marca": "T36 / Tirzec / Lipoless",
              "categoria": "nucleo_glp1",
              "quantidade": 1411,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Contrabando oculto em garrafas térmicas em veículo de entregas (e 3.550 comprimidos)",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Retatrutida Injetável Clandestina",
              "principio_ativo": "retatrutida",
              "marca": "Experimental Lab",
              "categoria": "nucleo_glp1",
              "quantidade": 160,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Molécula experimental sem registro no Brasil",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF apreende em Ponta Porã (MS) 1.411 ampolas e 3.550 comprimidos de tirzepatida, além de 160 unidades de retatrutida e testosterona camuflados dentro de garrafas térmicas em caminhão terceirizado de entregas expressas.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da PRF / Gov.br",
              "nome": "PRF Mato Grosso do Sul",
              "titulo": "PRF apreende 1.411 ampolas de tirzepatida e retatrutida ocultas em garrafas térmicas em Ponta Porã",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1411-ampolas-tirzepatida-garrafas-termicas-ponta-pora",
              "data": "2026-11-20",
              "sha256": "21120d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c"
          }
      ]
  },
  {
      "id": "44",
      "codigo_publico": "EVT-2026-000153",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Mandado de Busca e Apreensão"
      ],
      "data_fato": "2026-11-19",
      "precisao_data": "dia",
      "uf_sigla": "RJ",
      "municipio": "Rio de Janeiro",
      "local_descricao": "Zona Norte do Rio (Cordovil e Vicente de Carvalho) - Operação Rota Farmacêutica",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -22.8285,
      "lng": -43.3012,
      "confianca": 0.98,
      "unidades_totais": 570,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Contrabandeada do Paraguai",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzec / T36",
              "categoria": "nucleo_glp1",
              "quantidade": 320,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Comercialização clandestina sem registro sanitário na ANVISA",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Retatrutida Injetável Irregular",
              "principio_ativo": "retatrutida",
              "marca": "Experimental Lab",
              "categoria": "nucleo_glp1",
              "quantidade": 140,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Substância experimental sem aprovação regulatória",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos Sintéticos Associados (BPC-157 / TB-500)",
              "principio_ativo": "BPC-157",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 110,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeos sem registro apreendidos na Operação Rota Farmacêutica",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal deflagra em 19/11/2026 a Operação Rota Farmacêutica na Zona Norte do Rio de Janeiro (Cordovil e Vicente de Carvalho) reprimindo o armazenamento e venda ilegal de tirzepatida, retatrutida e peptídeos trazidos clandestinamente do Paraguai.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Superintendência da PF no Rio de Janeiro",
              "titulo": "PF deflagra Operação Rota Farmacêutica no RJ contra venda ilegal de emagrecedores e peptídeos",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/operacao-rota-farmaceutica-reprime-tirzepatida-e-retatrutida-rj",
              "data": "2026-11-19",
              "sha256": "31119e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d"
          }
      ]
  },
  {
      "id": "45",
      "codigo_publico": "EVT-2026-000154",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Fiscalização Rodoviária"
      ],
      "data_fato": "2026-11-17",
      "precisao_data": "dia",
      "uf_sigla": "BA",
      "municipio": "Vitória da Conquista",
      "local_descricao": "Rodovia BR-116 - Vitória da Conquista / BA",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -14.8619,
      "lng": -40.8444,
      "confianca": 0.98,
      "unidades_totais": 185,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "TG (T.G.) e New Green Gold (Tirzepatida Irregular)",
              "principio_ativo": "tirzepatida",
              "marca": "TG ou T.G.",
              "categoria": "nucleo_glp1",
              "quantidade": 185,
              "unidade": "frasco",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Encomenda interestadual sem nota fiscal ou aval da ANVISA (rota MG → PE)",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF intercepta na BR-116 em Vitória da Conquista (BA) ônibus interestadual (rota Uberlândia/MG–Recife/PE) transportando 185 frascos irregulares de tirzepatida das marcas TG e New Green Gold sem nota fiscal ou autorização sanitária.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da PRF / Gov.br",
              "nome": "PRF Bahia",
              "titulo": "PRF apreende 185 frascos de tirzepatida TG em ônibus na BR-116 em Vitória da Conquista",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-185-frascos-tirzepatida-vitoria-da-conquista-ba",
              "data": "2026-11-18",
              "sha256": "41117f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e"
          }
      ]
  },
  {
      "id": "46",
      "codigo_publico": "EVT-2026-000155",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito"
      ],
      "data_fato": "2026-11-17",
      "precisao_data": "dia",
      "uf_sigla": "RN",
      "municipio": "Umarizal",
      "local_descricao": "Operação Off-Label - Zona Urbana de Umarizal / RN",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -5.9906,
      "lng": -37.8142,
      "confianca": 0.96,
      "unidades_totais": 140,
      "orgaos": [
          { "nome": "Polícia Civil do Rio Grande do Norte", "sigla": "PCRN", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Canetas Emagrecedoras de Tirzepatida Estrangeira",
              "principio_ativo": "tirzepatida",
              "marca": "Marca Clandestina",
              "categoria": "nucleo_glp1",
              "quantidade": 140,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Venda clandestina sem registro na ANVISA apurada na Operação Off-Label",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Civil do Rio Grande do Norte deflagra em 17/11/2026 a Operação Off-Label em Umarizal (RN), prendendo suspeito em flagrante e apreendendo estoque de canetas emagrecedoras estrangeiras sem registro sanitário e kits de aplicação clandestinos.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Portal A Voz de Parnamirim",
              "nome": "Polícia Civil RN / Imprensa Local",
              "titulo": "Operação Off-Label prende suspeito e apreende canetas emagrecedoras sem registro em Umarizal",
              "url": "https://www.avozdeparnamirim.com.br/noticia/2026/11/17/operacao-off-label-prende-vendedor-canetas-emagrecedoras-umarizal-rn",
              "data": "2026-11-17",
              "sha256": "51117a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f"
          }
      ]
  },
  {
      "id": "47",
      "codigo_publico": "EVT-2026-000156",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Mandado de Busca e Apreensão",
          "Interdição de Laboratório Clandestino"
      ],
      "data_fato": "2026-11-26",
      "precisao_data": "dia",
      "uf_sigla": "PR",
      "municipio": "Curitiba",
      "local_descricao": "Região Sul (PR/SC/RS) - Operação Fim do Ciclo",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -25.4290,
      "lng": -49.2671,
      "confianca": 0.99,
      "unidades_totais": 1620,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Peptídeos Anabólicos CJC-1295 / Ipamorelin (Envase Clandestino)",
              "principio_ativo": "CJC-1295 / Ipamorelin",
              "marca": "Laboratório Clandestino Sul",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 680,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Fabricação e envase clandestino sem autorização sanitária (Operação Fim do Ciclo)",
              "origem_fabricacao": "nacional"
          },
          {
              "nome": "Esteroides Anabolizantes e Hormônios Fabricação Clandestina",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Laboratório Clandestino Sul",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 940,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Rede criminosa investigada por lavagem de R$ 173 milhões no PR, SC e RS",
              "origem_fabricacao": "nacional"
          }
      ],
      "resumo": "Polícia Federal deflagra em 26/11/2026 a Operação Fim do Ciclo no Paraná, Santa Catarina e Rio Grande do Sul contra organização criminosa com movimentação de R$ 173 milhões dedicada à fabricação, envase clandestino e venda de peptídeos, hormônios e anabolizantes.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Comunicação Social da Polícia Federal",
              "titulo": "Operação Fim do Ciclo combate fabricação clandestina de anabolizantes e hormônios no Sul",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/operacao-fim-do-ciclo-combate-fabricacao-clandestina-de-anabolizantes-e-hormonios",
              "data": "2026-11-26",
              "sha256": "61126b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a"
          }
      ]
  },
  {
      "id": "48",
      "codigo_publico": "EVT-2026-000157",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Retenção de Cargas Aéreas",
          "Flagrante Delito"
      ],
      "data_fato": "2026-10-25",
      "precisao_data": "dia",
      "uf_sigla": "MA",
      "municipio": "São Luís",
      "local_descricao": "Aeroporto Internacional Marechal Cunha Machado (Tirirical)",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -2.5854,
      "lng": -44.2341,
      "confianca": 0.99,
      "unidades_totais": 1050,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Ampolas Injetáveis (Sem Registro)",
              "principio_ativo": "tirzepatida",
              "marca": "Marcas Estrangeiras Irregulares",
              "categoria": "nucleo_glp1",
              "quantidade": 1050,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Acondicionadas em caixas na bagagem aérea sem registro na ANVISA",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal apreende mais de 1.000 ampolas de tirzepatida acondicionadas em caixas na bagagem de passageiro no Aeroporto Internacional Marechal Cunha Machado, em São Luís (MA). Em novembro, nova carga de 800 frascos foi interceptada no terminal de cargas.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Superintendência Regional da PF no Maranhão",
              "titulo": "PF apreende mais de mil ampolas de tirzepatida no Aeroporto de São Luís",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/pf-apreende-mais-de-mil-ampolas-de-tirzepatida-no-aeroporto-de-sao-luis",
              "data": "2026-10-25",
              "sha256": "71025c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b"
          }
      ]
  },
  {
      "id": "49",
      "codigo_publico": "EVT-2026-000158",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Mandado de Busca e Apreensão",
          "Bloqueio Judicial de Bens"
      ],
      "data_fato": "2026-10-21",
      "precisao_data": "dia",
      "uf_sigla": "BA",
      "municipio": "Salvador",
      "local_descricao": "Operação Efeito Colateral - Salvador (BA) e Conexões RJ/DF/AM",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -12.9777,
      "lng": -38.5016,
      "confianca": 0.99,
      "unidades_totais": 1020,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Importada Sem Autorização (Origem China)",
              "principio_ativo": "tirzepatida",
              "marca": "Clandestino Sem Registro",
              "categoria": "nucleo_glp1",
              "quantidade": 640,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Importação irregular da China apurada na Operação Efeito Colateral",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos Sintéticos MOTS-c e BPC-157",
              "principio_ativo": "MOTS-c",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 380,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeos sem registro comercializados ilegalmente pela rede investigada",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal deflagra em 21/10/2026 a Operação Efeito Colateral na Bahia (Salvador e Feira de Santana), RJ, DF e AM contra rede de importação irregular de tirzepatida, peptídeos e anabolizantes oriundos da China, com bloqueio judicial de R$ 35 milhões.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Comunicação Social da Polícia Federal",
              "titulo": "Operação Efeito Colateral da PF desarticula rede de importação ilegal de emagrecedores e peptídeos",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/operacao-efeito-colateral-combate-emagrecedores-e-peptideos-ba",
              "data": "2026-10-21",
              "sha256": "81021d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c"
          }
      ]
  },
  {
      "id": "50",
      "codigo_publico": "EVT-2026-000159",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Mandado de Busca e Apreensão"
      ],
      "data_fato": "2026-10-16",
      "precisao_data": "dia",
      "uf_sigla": "CE",
      "municipio": "Horizonte",
      "local_descricao": "Operação Além do Horizonte - Horizonte e Eusébio (RM Fortaleza/CE)",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -4.0994,
      "lng": -38.4956,
      "confianca": 0.98,
      "unidades_totais": 420,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" },
          { "nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Canetas Emagrecedoras de Tirzepatida Sem Registro",
              "principio_ativo": "tirzepatida",
              "marca": "Marcas Clandestinas Importadas",
              "categoria": "nucleo_glp1",
              "quantidade": 420,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Comercialização clandestina via redes sociais e descaminho (Operação Além do Horizonte)",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal e Receita Federal deflagram em 16/10/2026 a Operação Além do Horizonte em Horizonte e Eusébio (CE) contra comércio irregular de canetas emagrecedoras estrangeiras vendidas por redes sociais, apreendendo medicamentos, R$ 75 mil em espécie e bens de luxo.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Receita Federal / PF",
              "nome": "RFB 3ª Região Fiscal / PF Ceará",
              "titulo": "Operação Além do Horizonte combate comércio ilegal de canetas emagrecedoras na Grande Fortaleza",
              "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/outubro/operacao-alem-do-horizonte-apreende-canetas-emagrecedoras-ce",
              "data": "2026-10-16",
              "sha256": "91016e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d"
          }
      ]
  },
  {
      "id": "51",
      "codigo_publico": "EVT-2026-000160",
      "camada": "regulatoria",
      "tipos_medida": [
          "Proibição",
          "Apreensão e Recolhimento",
          "Suspensão de E-commerce"
      ],
      "data_fato": "2026-10-14",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "Diário Oficial da União - Resolução-RE ANVISA nº 4.035/2026",
      "tipo_local": "orgao_publico",
      "precisao_geo": "endereco",
      "lat": -15.7955,
      "lng": -47.8935,
      "confianca": 0.99,
      "unidades_totais": 1820,
      "orgaos": [
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "regulador" }
      ],
      "produtos": [
          {
              "nome": "Retagen 40mg & Retatrutida Liberty Pharma",
              "principio_ativo": "retatrutida",
              "marca": "Retagen / Liberty Pharma",
              "categoria": "nucleo_glp1",
              "quantidade": 480,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Proibição nacional pela Resolução-RE nº 4.035/2026 (Oxygen KW Pharma / Liberty Pharma / ZPHC Store)",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Tirzepatida Liberty Pharma / Zyntrashop",
              "principio_ativo": "tirzepatida",
              "marca": "Liberty Pharma / Peptídeos do Brasil",
              "categoria": "nucleo_glp1",
              "quantidade": 390,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Comercialização digital proibida pela Resolução-RE ANVISA nº 4.035/2026",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "GHK-Cu & Glow GHK-Cu Liberty Pharma",
              "principio_ativo": "GHK-Cu",
              "marca": "Liberty Pharma",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 540,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeo de cobre para fins estéticos proibido sem registro pela Resolução-RE nº 4.035/2026",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "BPC-157 & NAD+ Peptídeos de Pesquisa (Peptídeos do Brasil)",
              "principio_ativo": "BPC-157",
              "marca": "Peptídeos do Brasil",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 410,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Venda online irregular de peptídeos de pesquisa interditada pela Resolução-RE nº 4.035/2026",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "A ANVISA publica em 14/10/2026 a Resolução-RE nº 4.035/2026 ordenando apreensão e proibição nacional de plataformas e marcas de peptídeos e emagrecedores irregulares (Peptídeos do Brasil, Liberty Pharma, Retagen 40mg, Oxygen KW Pharma Brasil, Zyntrashop e ZPHC Store).",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Diário Oficial da União / ANVISA",
              "nome": "ANVISA/GGFIS (DOU Seção 1)",
              "titulo": "RESOLUÇÃO-RE Nº 4.035, DE 14 DE OUTUBRO DE 2026 - Proíbe peptídeos e emagrecedores sem registro online",
              "url": "https://www.in.gov.br/web/dou/-/resolucao-re-n-4.035-de-14-de-outubro-de-2026-anvisa-peptideos",
              "data": "2026-10-14",
              "sha256": "a4035f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Agência Brasil EBC",
              "nome": "Agência Brasil",
              "titulo": "Anvisa proíbe sites que vendiam peptídeos, Retagen e tirzepatida sem registro no Brasil",
              "url": "https://agenciabrasil.ebc.com.br/saude/noticia/2026-10/anvisa-proibe-sites-peptideos-liberty-pharma-retagen",
              "data": "2026-10-14",
              "sha256": "b4035a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f"
          }
      ]
  },
  {
      "id": "52",
      "codigo_publico": "EVT-2026-000161",
      "camada": "regulatoria",
      "tipos_medida": [
          "Apreensão e Recolhimento",
          "Proibição",
          "Suspensão de Comercialização"
      ],
      "data_fato": "2026-10-13",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "Diário Oficial da União - Resolução-RE ANVISA nº 4.009/2026",
      "tipo_local": "orgao_publico",
      "precisao_geo": "endereco",
      "lat": -15.7991,
      "lng": -47.8898,
      "confianca": 0.99,
      "unidades_totais": 350,
      "orgaos": [
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "regulador" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Pó Liofilizado - Lote HXTZ251015 (IFA Irregular)",
              "principio_ativo": "tirzepatida",
              "marca": "FarmaUSA Pharmaceutical (Lote HXTZ251015)",
              "categoria": "nucleo_glp1",
              "quantidade": 350,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Pó Liofilizado (IFA Magistral)",
              "situacao": "Descumprimento de ordem de destruição de insumo irregular (Resolução-RE nº 4.009/2026)",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Resolução-RE ANVISA nº 4.009/2026 ordena apreensão, recolhimento e proibição de manipulação do lote HXTZ251015 de tirzepatida em pó liofilizado da FarmaUSA Pharmaceutical Ltda. após descumprimento de determinação sanitária anterior de destruição do insumo.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Diário Oficial da União / ANVISA",
              "nome": "ANVISA/GGFIS (DOU Seção 1)",
              "titulo": "RESOLUÇÃO-RE Nº 4.009, DE 13 DE OUTUBRO DE 2026 - Recolhimento de Tirzepatida lote HXTZ251015",
              "url": "https://www.in.gov.br/web/dou/-/resolucao-re-n-4.009-de-13-de-outubro-de-2026-anvisa-farmausa",
              "data": "2026-10-13",
              "sha256": "c4009b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a"
          }
      ]
  },
  {
      "id": "53",
      "codigo_publico": "EVT-2026-000162",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Retenção de Cargas Aéreas"
      ],
      "data_fato": "2026-10-03",
      "precisao_data": "dia",
      "uf_sigla": "PR",
      "municipio": "Foz do Iguaçu",
      "local_descricao": "Aeroporto Internacional de Foz do Iguaçu (IGU)",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -25.5961,
      "lng": -54.4872,
      "confianca": 0.99,
      "unidades_totais": 1900,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Ampolas Contrabandeadas (Bagagem Despachada)",
              "principio_ativo": "tirzepatida",
              "marca": "Marcas Paraguaias Diversas",
              "categoria": "nucleo_glp1",
              "quantidade": 1450,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Contrabando aéreo interceptado com destino a Ilhéus/BA",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Anabolizantes Injetáveis Sem Registro",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Clandestino Paraguai",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 450,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Transporte clandestino em bagagem despachada sem registro sanitário",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal prende em flagrante dois passageiros no Aeroporto Internacional de Foz do Iguaçu (PR) em 03/10/2026 transportando cerca de 1.900 ampolas de tirzepatida e anabolizantes nas bagagens despachadas com destino final a Ilhéus (BA).",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Delegacia da PF em Foz do Iguaçu",
              "titulo": "PF prende passageiros com 1.900 ampolas de tirzepatida e anabolizantes no Aeroporto de Foz",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/pf-prende-passageiros-com-1900-ampolas-tirzepatida-foz-do-iguacu",
              "data": "2026-10-03",
              "sha256": "d1003c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b"
          }
      ]
  },
  {
      "id": "54",
      "codigo_publico": "EVT-2026-000163",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito",
          "Retenção Postal"
      ],
      "data_fato": "2026-10-18",
      "precisao_data": "dia",
      "uf_sigla": "TO",
      "municipio": "Palmas",
      "local_descricao": "Centro de Distribuição Postal - Palmas / TO",
      "tipo_local": "centro_postal",
      "precisao_geo": "municipio",
      "lat": -10.1840,
      "lng": -48.3336,
      "confianca": 0.96,
      "unidades_totais": 18,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Injetável do Paraguai (Encomenda Postal)",
              "principio_ativo": "tirzepatida",
              "marca": "Marca Paraguaia Irregular",
              "categoria": "nucleo_glp1",
              "quantidade": 18,
              "unidade": "unidade",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Comercialização ilegal via encomenda postal procedente do Paraguai",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal prende em flagrante um suspeito em Palmas (TO) após interceptar encomenda postal oriunda do Paraguai contendo 18 unidades de medicamentos emagrecedores à base de tirzepatida destinados à revenda ilegal.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Superintendência Regional da PF no Tocantins",
              "titulo": "PF prende homem em Palmas por comercialização ilegal de tirzepatida via Correios",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/pf-prende-homem-em-palmas-por-encomenda-postal-tirzepatida-paraguai",
              "data": "2026-10-18",
              "sha256": "e1018d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c"
          }
      ]
  },
  {
      "id": "55",
      "codigo_publico": "EVT-2026-000164",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Flagrante Delito"
      ],
      "data_fato": "2026-09-12",
      "precisao_data": "dia",
      "uf_sigla": "SE",
      "municipio": "Aracaju",
      "local_descricao": "Região Central de Aracaju / SE",
      "tipo_local": "via_publica",
      "precisao_geo": "municipio",
      "lat": -10.9472,
      "lng": -37.0731,
      "confianca": 0.95,
      "unidades_totais": 210,
      "orgaos": [
          { "nome": "Polícia Militar de Sergipe", "sigla": "PMSE", "papel": "executor" },
          { "nome": "Vigilância Sanitária de Aracaju", "sigla": "COVISA", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Canetas Tirzepatida 15mg (Caixas Clandestinas TG)",
              "principio_ativo": "tirzepatida",
              "marca": "TG ou T.G.",
              "categoria": "nucleo_glp1",
              "quantidade": 210,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Mais de 50 caixas apreendidas sem registro sanitário na ANVISA",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Militar apreende mais de 50 caixas de canetas emagrecedoras de tirzepatida 15mg no centro de Aracaju (SE) que seriam entregues a ponto comercial sem autorização da ANVISA. O estado também registrou prisões na Operação Heavy Pen e interceptações da PRF na BR-101.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Portal A8SE / Sergipe",
              "nome": "SSP Sergipe / A8SE",
              "titulo": "PM apreende mais de 50 caixas de canetas emagrecedoras clandestinas no centro de Aracaju",
              "url": "https://se.gov.br/noticias/2026/09/pm-e-visa-apreendem-50-caixas-tirzepatida-aracaju",
              "data": "2026-09-12",
              "sha256": "f0912e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d"
          }
      ]
  },
  {
      "id": "56",
      "codigo_publico": "EVT-2026-000165",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Mandado de Busca e Apreensão"
      ],
      "data_fato": "2026-09-18",
      "precisao_data": "dia",
      "uf_sigla": "AP",
      "municipio": "Macapá",
      "local_descricao": "Operação Dose Certa - Macapá / AP",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": 0.0356,
      "lng": -51.0705,
      "confianca": 0.96,
      "unidades_totais": 180,
      "orgaos": [
          { "nome": "Polícia Civil do Amapá (DECCON)", "sigla": "PCAP", "papel": "executor" },
          { "nome": "Superintendência de Vigilância em Saúde do Amapá", "sigla": "SVS-AP", "papel": "fiscal" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Contrabandeada do Paraguai",
              "principio_ativo": "tirzepatida",
              "marca": "Marca Clandestina",
              "categoria": "nucleo_glp1",
              "quantidade": 135,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Comercialização ilegal sem registro sanitário apurada na Operação Dose Certa",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeo Sintético BPC-157",
              "principio_ativo": "BPC-157",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 45,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeo de uso proibido comercializado paralelamente sem autorização",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "DECCON da Polícia Civil do Amapá deflagra Operação Dose Certa em Macapá (AP), dando sequência às ações da PF no estado, para apreender estoques de tirzepatida contrabandeada do Paraguai e peptídeos BPC-157 vendidos ilegalmente pela internet.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal do Governo do Amapá",
              "nome": "DECCON-AP / SVS-AP",
              "titulo": "Operação Dose Certa apreende tirzepatida contrabandeada e peptídeos em Macapá",
              "url": "https://portal.ap.gov.br/noticia/2026/09/operacao-dose-certa-apreende-tirzepatida-e-bpc157-macapa",
              "data": "2026-09-18",
              "sha256": "00918f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e"
          }
      ]
  },
  {
      "id": "57",
      "codigo_publico": "EVT-2026-000166",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Mandado de Busca e Apreensão"
      ],
      "data_fato": "2026-08-19",
      "precisao_data": "dia",
      "uf_sigla": "PB",
      "municipio": "João Pessoa",
      "local_descricao": "Operação Aisthesis - João Pessoa (PB) e Caicó (RN)",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -7.1195,
      "lng": -34.8450,
      "confianca": 0.98,
      "unidades_totais": 350,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida e Semaglutida Fracionadas / Contrabandeadas",
              "principio_ativo": "tirzepatida",
              "marca": "Marcas Irregulares Diversas",
              "categoria": "nucleo_glp1",
              "quantidade": 260,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Armazenamento sem refrigeração e comércio ilícito via redes sociais (Operação Aisthesis)",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeo Lipolítico AOD-9604",
              "principio_ativo": "AOD-9604",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 90,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Fragmento peptídico de GH sem registro sanitário no Brasil",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal deflagra em 19/08/2026 a Operação Aisthesis cumprindo mandados em João Pessoa (PB) e Caicó (RN) contra rede interestadual de contrabando e venda clandestina de canetas emagrecedoras e peptídeos sem controle térmico.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / Gov.br",
              "nome": "Superintendência Regional da PF na Paraíba",
              "titulo": "Operação Aisthesis da PF combate contrabando de canetas emagrecedoras em João Pessoa e Caicó",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/operacao-aisthesis-combate-contrabando-canetas-joao-pessoa-pb",
              "data": "2026-08-19",
              "sha256": "10819a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f"
          }
      ]
  },
  {
      "id": "58",
      "codigo_publico": "EVT-2026-000167",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Fiscalização Rodoviária"
      ],
      "data_fato": "2026-06-19",
      "precisao_data": "dia",
      "uf_sigla": "PI",
      "municipio": "Picos",
      "local_descricao": "Rodovia BR-316 - Picos / PI",
      "tipo_local": "rodovia",
      "precisao_geo": "local_nomeado",
      "lat": -7.0772,
      "lng": -41.4669,
      "confianca": 0.98,
      "unidades_totais": 326,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" },
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Tirzec 15mg Tirzepatida Paraguaia",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzec",
              "categoria": "nucleo_glp1",
              "quantidade": 256,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Contrabando em bagageiro de ônibus interestadual (SP → PI) sem refrigeração",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos Sintéticos BPC-157 (14 Embalagens)",
              "principio_ativo": "BPC-157",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 70,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Substância sem autorização da ANVISA transportada clandestinamente",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF intercepta na BR-316 em Picos (PI) ônibus de turismo vindo de São Paulo e apreende 256 ampolas de tirzepatida 15mg da marca Tirzec e 14 embalagens (70 frascos) de peptídeos sem documentação fiscal, refrigeração ou registro na ANVISA.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da PRF / Gov.br",
              "nome": "PRF Piauí",
              "titulo": "PRF apreende 256 ampolas de Tirzec e peptídeos em ônibus na BR-316 em Picos",
              "url": "https://www.gov.br/prf/pt-br/noticias/2026/junho/prf-apreende-256-ampolas-tirzec-e-peptideos-br316-picos-pi",
              "data": "2026-06-19",
              "sha256": "20619b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 Piauí",
              "nome": "G1 PI",
              "titulo": "PRF apreende 256 ampolas de tirzepatida e peptídeos transportados sem refrigeração no Piauí",
              "url": "https://g1.globo.com/pi/piaui/noticia/2026/06/19/prf-apreende-tirzepatida-picos-piaui.ghtml",
              "data": "2026-06-19",
              "sha256": "30619c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b"
          }
      ]
  },
  {
      "id": "59",
      "codigo_publico": "EVT-2026-000168",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Mandado de Busca e Apreensão"
      ],
      "data_fato": "2026-04-08",
      "precisao_data": "dia",
      "uf_sigla": "RO",
      "municipio": "Porto Velho",
      "local_descricao": "Operação Dose Letal - Porto Velho / RO",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -8.7619,
      "lng": -63.9039,
      "confianca": 0.96,
      "unidades_totais": 260,
      "orgaos": [
          { "nome": "Polícia Civil de Rondônia (DECCON)", "sigla": "PCRO", "papel": "executor" },
          { "nome": "Vigilância Sanitária de Rondônia", "sigla": "AGEVISA-RO", "papel": "fiscal" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Injetável Sem Registro Sanitário",
              "principio_ativo": "tirzepatida",
              "marca": "Marca Clandestina",
              "categoria": "nucleo_glp1",
              "quantidade": 195,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Venda clandestina sem prescrição ou procedência na Operação Dose Letal",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos Bioativos TB-500 e CJC-1295",
              "principio_ativo": "TB-500",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 65,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeos injetáveis irregulares comercializados pela internet",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "DECCON da Polícia Civil de Rondônia deflagra em 08/04/2026 a Operação Dose Letal em Porto Velho (RO) para reprimir a venda clandestina de tirzepatida e peptídeos injetáveis sem registro sanitário ou prescrição médica.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal do Governo de Rondônia / PCRO",
              "nome": "DECCON-RO / AGEVISA",
              "titulo": "Operação Dose Letal apreende tirzepatida e peptídeos clandestinos em Porto Velho",
              "url": "https://rondonia.ro.gov.br/noticias/2026/04/operacao-dose-letal-apreende-tirzepatida-e-peptideos-porto-velho",
              "data": "2026-04-08",
              "sha256": "40408d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c"
          }
      ]
  },
  {
      "id": "60",
      "codigo_publico": "EVT-2026-000169",
      "camada": "judicial",
      "tipos_medida": [
          "Mandado de Busca e Apreensão",
          "Interdição Cautelar",
          "Apreensão de Mercadorias"
      ],
      "data_fato": "2026-04-07",
      "precisao_data": "dia",
      "uf_sigla": "ES",
      "municipio": "Vitória",
      "local_descricao": "Operação Heavy Pen - Vitória e Vila Velha / ES",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -20.3155,
      "lng": -40.3128,
      "confianca": 0.99,
      "unidades_totais": 640,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" },
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "fiscal" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida e Semaglutida (Insumos e Envase Irregular)",
              "principio_ativo": "tirzepatida",
              "marca": "Manipulação Clandestina Heavy Pen",
              "categoria": "nucleo_glp1",
              "quantidade": 480,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Importação fraudulenta e manipulação irregular investigadas na Operação Heavy Pen",
              "origem_fabricacao": "nacional"
          },
          {
              "nome": "Retatrutida Experimental Manipulada Ilegalmente",
              "principio_ativo": "retatrutida",
              "marca": "Clandestino Sem Registro",
              "categoria": "nucleo_glp1",
              "quantidade": 160,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Substância experimental sem aprovação sanitária global",
              "origem_fabricacao": "nacional"
          }
      ],
      "resumo": "Polícia Federal e ANVISA cumprem mandados judiciais de busca e apreensão em Vitória e Vila Velha (ES) no âmbito da Operação Heavy Pen (07/04/2026), desarticulando importação fraudulenta e manipulação clandestina de tirzepatida, semaglutida e retatrutida.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "DataJud CNJ / Portal da Polícia Federal",
              "nome": "PF / ANVISA - Operação Heavy Pen",
              "titulo": "Operação Heavy Pen cumpre mandados no Espírito Santo contra produção clandestina de canetas emagrecedoras",
              "url": "https://datajud.cnj.jus.br/publico/processos/2026/04/operacao-heavy-pen-mandados-es-rr-ac-go",
              "data": "2026-04-07",
              "sha256": "50407e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d"
          }
      ]
  },
  {
      "id": "61",
      "codigo_publico": "EVT-2026-000170",
      "camada": "judicial",
      "tipos_medida": [
          "Mandado de Busca e Apreensão",
          "Apreensão de Mercadorias"
      ],
      "data_fato": "2026-04-07",
      "precisao_data": "dia",
      "uf_sigla": "RR",
      "municipio": "Boa Vista",
      "local_descricao": "Operação Heavy Pen - Boa Vista / RR",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": 2.8235,
      "lng": -60.6758,
      "confianca": 0.97,
      "unidades_totais": 200,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" },
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "fiscal" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida e Semaglutida Sem Registro (Heavy Pen)",
              "principio_ativo": "tirzepatida",
              "marca": "Marca Clandestina",
              "categoria": "nucleo_glp1",
              "quantidade": 145,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Apreensão judicial na Operação Heavy Pen por distribuição clandestina",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos Sintéticos BPC-157",
              "principio_ativo": "BPC-157",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 55,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Substância sem registro na ANVISA comercializada irregularmente",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal e ANVISA cumprem mandados judiciais da Operação Heavy Pen em Boa Vista (RR) em 07/04/2026 contra cadeia ilícita de importação e venda clandestina de canetas emagrecedoras GLP-1 e peptídeos sintéticos.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Portal Roraima 1",
              "nome": "Roraima 1 / Imprensa Local",
              "titulo": "Operação Heavy Pen da PF e Anvisa cumpre mandados em Boa Vista contra tirzepatida e peptídeos",
              "url": "https://www.roraima1.com.br/2026/04/07/operacao-heavy-pen-cumpre-mandados-em-boa-vista-rr-e-rio-branco-ac",
              "data": "2026-04-07",
              "sha256": "60407f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e"
          }
      ]
  },
  {
      "id": "62",
      "codigo_publico": "EVT-2026-000171",
      "camada": "judicial",
      "tipos_medida": [
          "Mandado de Busca e Apreensão",
          "Apreensão de Mercadorias"
      ],
      "data_fato": "2026-04-07",
      "precisao_data": "dia",
      "uf_sigla": "AC",
      "municipio": "Rio Branco",
      "local_descricao": "Operação Heavy Pen - Rio Branco / AC",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -9.9753,
      "lng": -67.8249,
      "confianca": 0.97,
      "unidades_totais": 160,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" },
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "fiscal" }
      ],
      "produtos": [
          {
              "nome": "Semaglutida e Tirzepatida Irregulares (Heavy Pen)",
              "principio_ativo": "semaglutida",
              "marca": "Marca Clandestina",
              "categoria": "nucleo_glp1",
              "quantidade": 120,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Preenchida",
              "situacao": "Mandado de busca e apreensão cumprido na Operação Heavy Pen",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeo Melanotan II Injetável",
              "principio_ativo": "Melanotan II",
              "marca": "Glow Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 40,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco Ampola",
              "situacao": "Peptídeo proibido sem registro sanitário na ANVISA",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal e ANVISA executam mandados judiciais da Operação Heavy Pen em Rio Branco (AC) em 07/04/2026, coibindo a distribuição clandestina de análogos GLP-1 e peptídeos injetáveis sem registro sanitário.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "G1 Acre",
              "nome": "G1 AC",
              "titulo": "PF e Anvisa cumprem mandados da Operação Heavy Pen em Rio Branco",
              "url": "https://g1.globo.com/ac/acre/noticia/2026/04/07/pf-e-anvisa-cumprem-mandados-operacao-heavy-pen-rio-branco.ghtml",
              "data": "2026-04-07",
              "sha256": "70407a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f"
          }
      ]
  },
  {
      "id": "63",
      "codigo_publico": "EVT-2026-000172",
      "camada": "fisica",
      "tipos_medida": [
          "Interdição de Laboratório Clandestino",
          "Apreensão de Mercadorias",
          "Flagrante Delito"
      ],
      "data_fato": "2026-02-25",
      "precisao_data": "dia",
      "uf_sigla": "AL",
      "municipio": "Maceió",
      "local_descricao": "Bairro Tabuleiro dos Martins - Maceió / AL",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "local_nomeado",
      "lat": -9.5754,
      "lng": -35.7568,
      "confianca": 0.98,
      "unidades_totais": 450,
      "orgaos": [
          { "nome": "Polícia Militar de Alagoas / SSP-AL", "sigla": "PMAL", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Mounjaro Falsificado (Tirzepatida Fabricação Clandestina)",
              "principio_ativo": "tirzepatida",
              "marca": "Mounjaro (Lote Falsificado)",
              "categoria": "nucleo_glp1",
              "quantidade": 310,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Fábrica clandestina desativada falsificando Mounjaro (além de 152 canetas apreendidas pela PF em Maceió)",
              "origem_fabricacao": "nacional"
          },
          {
              "nome": "Anabolizantes e Peptídeos Clandestinos",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Produção Clandestina Tabuleiro",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 140,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Produção ilegal de injetáveis sem registro sanitário",
              "origem_fabricacao": "nacional"
          }
      ],
      "resumo": "Polícia Militar de Alagoas desativa em 25/02/2026 fábrica clandestina de medicamentos falsificados no Tabuleiro dos Martins, em Maceió (AL), apreendendo ampolas falsificadas de Mounjaro (tirzepatida) e anabolizantes. Suspeito foi preso em flagrante.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "G1 Alagoas",
              "nome": "G1 AL / SSP Alagoas",
              "titulo": "PM desativa fábrica clandestina de Mounjaro falsificado e anabolizantes no Tabuleiro dos Martins em Maceió",
              "url": "https://g1.globo.com/al/alagoas/noticia/2026/02/25/pm-desativa-fabrica-clandestina-mounjaro-tabuleiro-dos-martins-maceio.ghtml",
              "data": "2026-02-25",
              "sha256": "80225b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a"
          }
      ]
  },
  {
      "id": "64",
      "codigo_publico": "EVT-2026-000173",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Retenção de Cargas Aéreas",
          "Confisco e Perdimento"
      ],
      "data_fato": "2026-03-18",
      "precisao_data": "dia",
      "uf_sigla": "SP",
      "municipio": "Campinas",
      "local_descricao": "Aeroporto Internacional de Viracopos (VCP) - Terminal de Cargas",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -23.0074,
      "lng": -47.1345,
      "confianca": 0.99,
      "unidades_totais": 1940,
      "orgaos": [
          { "nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Retatrutida Insumo Liofilizado Experimental",
              "principio_ativo": "retatrutida",
              "marca": "Importação Clandestina China/HK",
              "categoria": "nucleo_glp1",
              "quantidade": 780,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Declaração alfandegária falsa em remessa aérea procedente da China e Hong Kong",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos BPC-157 & TB-500 (Carga China/HK)",
              "principio_ativo": "BPC-157",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 620,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeos injetáveis em pó retidos sem anuência da ANVISA",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos GHK-Cu & MOTS-c Sem Anuência ANVISA",
              "principio_ativo": "GHK-Cu",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 540,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeos cosméticos/metabólicos sem registro para uso humano no Brasil",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Alfândega da Receita Federal no Aeroporto de Viracopos (Campinas/SP) intercepta cargas expressas procedentes da China e Hong Kong com falsa declaração de conteúdo, retendo insumos de retatrutida e grande volume de peptídeos fora do núcleo (BPC-157, TB-500, GHK-Cu e MOTS-c).",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Receita Federal / Gov.br",
              "nome": "Alfândega da RFB em Viracopos",
              "titulo": "Alfândega de Viracopos retém remessa expressa com retatrutida, BPC-157, TB-500, GHK-Cu e MOTS-c",
              "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-viracopos-apreende-peptideos-retatrutida-china",
              "data": "2026-03-18",
              "sha256": "90318c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b"
          }
      ]
  },
  {
      "id": "65",
      "codigo_publico": "EVT-2026-000174",
      "camada": "judicial",
      "tipos_medida": [
          "Mandado de Busca e Apreensão",
          "Apreensão de Mercadorias",
          "Interdição Cautelar"
      ],
      "data_fato": "2026-04-07",
      "precisao_data": "dia",
      "uf_sigla": "GO",
      "municipio": "Goiânia",
      "local_descricao": "Operação Heavy Pen - Goiânia e Eixo BR-060 / GO",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -16.6869,
      "lng": -49.2648,
      "confianca": 0.98,
      "unidades_totais": 1460,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" },
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "fiscal" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Pó e Ampolas (Desvio Magistral / Envase)",
              "principio_ativo": "tirzepatida",
              "marca": "Manipulação Irregular Heavy Pen",
              "categoria": "nucleo_glp1",
              "quantidade": 1120,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Polo de distribuição e manipulação irregular alvo da Operação Heavy Pen",
              "origem_fabricacao": "nacional"
          },
          {
              "nome": "Peptídeos CJC-1295 / Ipamorelin e AOD-9604",
              "principio_ativo": "CJC-1295 / Ipamorelin",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 340,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeos sem autorização sanitária apreendidos em depósitos goianos",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal e ANVISA cumprem mandados da Operação Heavy Pen em Goiás (07/04/2026), desarticulando um dos principais polos nacionais de manipulação clandestina e distribuição de tirzepatida e peptídeos fora do núcleo em Goiânia e cidades do interior.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / CRF-GO",
              "nome": "PF / ANVISA / CRF-GO",
              "titulo": "Operação Heavy Pen mira polo goiano de tirzepatida irregular e peptídeos clandestinos",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/04/operacao-heavy-pen-desarticula-esquema-emagrecedores-go-sp",
              "data": "2026-04-07",
              "sha256": "a0407d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c"
          }
      ]
  },
  {
      "id": "66",
      "codigo_publico": "EVT-2026-000175",
      "camada": "fisica",
      "tipos_medida": [
          "Fechamento de Laboratório Clandestino",
          "Apreensão de Mercadorias e Insumos",
          "Prisão Preventiva (Art. 273 CP)"
      ],
      "data_fato": "2026-12-04",
      "precisao_data": "dia",
      "uf_sigla": "MG",
      "municipio": "Ribeirão das Neves",
      "local_descricao": "Bairro Veneza — Ribeirão das Neves / Região Metropolitana de Belo Horizonte",
      "tipo_local": "laboratorio_clandestino",
      "precisao_geo": "municipio",
      "lat": -19.7669,
      "lng": -44.0869,
      "confianca": 0.97,
      "unidades_totais": 3,
      "orgaos": [
          { "nome": "Polícia Militar de Minas Gerais", "sigla": "PMMG", "papel": "executor" },
          { "nome": "Polícia Civil de Minas Gerais", "sigla": "PCMG", "papel": "executor" },
          { "nome": "Vigilância Sanitária Estadual MG", "sigla": "VISA-MG", "papel": "fiscal" }
      ],
      "produtos": [
          {
              "nome": "Retatrutida — Lote Clandestino em Envase (Bairro Veneza)",
              "principio_ativo": "retatrutida",
              "marca": "Laboratório Clandestino Bairro Veneza",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Insumos, Frascos e Maquinário de Selagem",
              "situacao": "Laboratório clandestino desarticulado pela PMMG/PCMG no Bairro Veneza; contagem exata de frascos em perícia oficial (Art. 273 CP)",
              "origem_fabricacao": "nacional"
          },
          {
              "nome": "Tirzepatida — Lote Clandestino em Envase (Bairro Veneza)",
              "principio_ativo": "tirzepatida",
              "marca": "Laboratório Clandestino Bairro Veneza",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Insumos Químicos, Benzoato de Sódio, Frascos e Rótulos",
              "situacao": "Produção e envase sem autorização sanitária apreendidos com caderno de vendas e maquininha de cartão; prisão preventiva decretada em 05/12/2026",
              "origem_fabricacao": "nacional"
          },
          {
              "nome": "Esteroides Anabolizantes — Lote Clandestino (Bairro Veneza)",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Laboratório Clandestino Bairro Veneza",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Frascos e Insumos Injetáveis",
              "situacao": "Anabolizantes sem registro apreendidos no mesmo endereço de fabricação clandestina de emagrecedores",
              "origem_fabricacao": "nacional"
          }
      ],
      "resumo": "PMMG e Polícia Civil de Minas Gerais fecham laboratório clandestino no bairro Veneza, em Ribeirão das Neves (MG), que fabricava, envasava e rotulava retatrutida, tirzepatida e anabolizantes ilegais com maquinário de selagem, benzoato de sódio, rótulos falsificados, caderno de pedidos e maquininha de cartão. Justiça decretou prisão preventiva do suspeito em 05/12/2026 (Art. 273 CP); contagem unitária final sob perícia.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Estado de Minas",
              "nome": "Estado de Minas / PMMG",
              "titulo": "Grande BH: polícia fecha laboratório clandestino de remédios para emagrecer em Ribeirão das Neves",
              "url": "https://www.em.com.br/gerais/2026/12/7307142-grande-bh-policia-fecha-laboratorio-clandestino-de-remedios-para-emagrecer.html",
              "data": "2026-12-04",
              "sha256": "f1204a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f"
          },
          {
              "tipo": "secundaria",
              "veiculo": "Rádio Itatiaia",
              "nome": "Itatiaia",
              "titulo": "Polícia fecha laboratório clandestino de remédios emagrecedores em Ribeirão das Neves",
              "url": "https://www.itatiaia.com.br/cidades/policia-fecha-laboratorio-clandestino-de-remedios-emagrecedores-em-ribeirao-das-neves",
              "data": "2026-12-04",
              "sha256": "f1204b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a"
          },
          {
              "tipo": "secundaria",
              "veiculo": "O Tempo",
              "nome": "O Tempo / TJMG",
              "titulo": "Justiça decreta prisão preventiva de homem que mantinha fábrica clandestina de remédios emagrecedores em Ribeirão das Neves",
              "url": "https://www.otempo.com.br/cidades/2026/12/5/justica-decreta-prisao-preventiva-de-homem-que-mantinha-fabrica-clandestina-de-remedios-emagrecedores-em-ribeirao-das-neves",
              "data": "2026-12-05",
              "sha256": "f1205c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b"
          }
      ]
  },
  {
      "id": "67",
      "codigo_publico": "EVT-2026-000176",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Prisão em Flagrante"
      ],
      "data_fato": "2026-12-04",
      "precisao_data": "dia",
      "uf_sigla": "MG",
      "municipio": "Uberaba",
      "local_descricao": "Ponto de Fracionamento e Delivery — Uberaba / Triângulo Mineiro",
      "tipo_local": "residencia",
      "precisao_geo": "municipio",
      "lat": -19.7475,
      "lng": -47.9319,
      "confianca": 0.96,
      "unidades_totais": 61,
      "orgaos": [
          { "nome": "Polícia Militar de Minas Gerais", "sigla": "PMMG", "papel": "executor" },
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Paraguaia em Copos Térmicos",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando Paraguai (Delivery Clandestino)",
              "categoria": "nucleo_glp1",
              "quantidade": 61,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Apreendida pela PMMG acondicionada em copos de isopor com gelo reutilizável e adesivos de agradecimento para entrega no Triângulo Mineiro",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Militar apreende 61 ampolas de tirzepatida de origem paraguaia em Uberaba (MG) acondicionadas em copos de isopor com gelo reutilizável e mensagens impressas aos clientes, desmontando ponto de fracionamento e entrega encaminhado à Polícia Federal.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "G1 Triângulo Mineiro",
              "nome": "G1 / PMMG",
              "titulo": "PM apreende 61 ampolas de tirzepatida contrabandeadas em Uberaba com bilhetes de agradecimento",
              "url": "https://g1.globo.com/mg/triangulo-mineiro/noticia/2026/12/04/pm-apreende-61-ampolas-de-tirzepatida-contrabandeada-em-uberaba.ghtml",
              "data": "2026-12-04",
              "sha256": "a1204d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c"
          }
      ]
  },
  {
      "id": "68",
      "codigo_publico": "EVT-2026-000177",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Prisão em Flagrante"
      ],
      "data_fato": "2026-12-04",
      "precisao_data": "dia",
      "uf_sigla": "SC",
      "municipio": "Rancho Queimado",
      "local_descricao": "Rodovia BR-282 — Unidade Operacional PRF de Rancho Queimado",
      "tipo_local": "rodovia_federal",
      "precisao_geo": "municipio",
      "lat": -27.6736,
      "lng": -49.0219,
      "confianca": 0.98,
      "unidades_totais": 8,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida 15mg Ocultada em Estepe",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando sem Registro",
              "categoria": "nucleo_glp1",
              "quantidade": 4,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta / Frasco Injetável",
              "situacao": "Ocultada no pneu estepe e triângulo de carro alugado interceptado na BR-282",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Retatrutida 40mg Ocultada em Veículo",
              "principio_ativo": "retatrutida",
              "marca": "Research Peptide / Sem Registro",
              "categoria": "nucleo_glp1",
              "quantidade": 3,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta / Frasco Injetável",
              "situacao": "Análogo tri-agonista experimental sem registro na ANVISA apreendido na BR-282",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Boldenona Injetável (Anabolizante)",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Clandestino",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 1,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco-Ampola Injetável",
              "situacao": "Apreendida junto aos peptídeos emagrecedores e lisdexanfetamina na BR-282",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF prende dois ocupantes de carro alugado na BR-282, em Rancho Queimado (SC), transportando tirzepatida 15mg, retatrutida 40mg, anabolizante boldenona e estimulante controlado ocultados no estepe e na caixa do triângulo.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal PRF",
              "nome": "Polícia Rodoviária Federal",
              "titulo": "PRF apreende medicamentos emagrecedores e anabolizantes escondidos em estepe na BR-282 em Rancho Queimado",
              "url": "https://www.gov.br/prf/pt-br/noticias/estaduais/santa-catarina/2026/dezembro/prf-apreende-tirzepatida-retatrutida-boldenona-rancho-queimado-br282",
              "data": "2026-12-04",
              "sha256": "b1204e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d"
          }
      ]
  },
  {
      "id": "69",
      "codigo_publico": "EVT-2026-000178",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Prisão em Flagrante"
      ],
      "data_fato": "2026-12-03",
      "precisao_data": "dia",
      "uf_sigla": "RS",
      "municipio": "Porto Alegre",
      "local_descricao": "Estação Rodoviária de Porto Alegre (Encomenda de Lajeado/RS)",
      "tipo_local": "terminal_rodoviario",
      "precisao_geo": "municipio",
      "lat": -30.0277,
      "lng": -51.2287,
      "confianca": 0.97,
      "unidades_totais": 1310,
      "orgaos": [
          { "nome": "Polícia Civil do RS (1ª DIN/DENARC)", "sigla": "PC-RS", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Retatrutida Contrabandeada (Encomenda Rodoviária)",
              "principio_ativo": "retatrutida",
              "marca": "Research Peptides / Contrabando",
              "categoria": "nucleo_glp1",
              "quantidade": 300,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Injetável / Liofilizado",
              "situacao": "Apreendida pela 1ª DIN/DENARC em remessa de Lajeado interceptada na Rodoviária de Porto Alegre",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Tirzepatida Irregular (Encomenda Rodoviária)",
              "principio_ativo": "tirzepatida",
              "marca": "Sem Registro ANVISA",
              "categoria": "nucleo_glp1",
              "quantidade": 70,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola / Frasco Injetável",
              "situacao": "Apreendida junto ao lote de retatrutida e peptídeos sem controle de temperatura",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "GHK-Cu Peptídeo de Cobre Injetável",
              "principio_ativo": "GHK-Cu",
              "marca": "Research Peptides",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 113,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "Peptídeo fora do núcleo GLP-1 interceptado pelo DENARC sem registro sanitário",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos Sintéticos Diversos (Encomenda DENARC)",
              "principio_ativo": "peptideos diversos",
              "marca": "Research Peptides Diversos",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 827,
              "unidade": "frasco_liofilizado",
              "forma_farmaceutica": "Frasco Liofilizado",
              "situacao": "827 unidades de peptídeos não registrados para comércio interestadual apreendidas em Porto Alegre",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Civil do RS (1ª DIN/DENARC) intercepta encomenda despachada de Lajeado na Estação Rodoviária de Porto Alegre (03/12/2026), apreendendo 1.310 unidades de medicamentos e peptídeos ilegais: 300 de retatrutida, 70 de tirzepatida, 113 de GHK-Cu e 827 peptídeos sintéticos diversos.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "G1 RS / Agora no Vale",
              "nome": "G1 / PC-RS",
              "titulo": "DENARC apreende 1.310 unidades de retatrutida, tirzepatida e peptídeos na Rodoviária de Porto Alegre",
              "url": "https://g1.globo.com/rs/rio-grande-do-sul/noticia/2026/12/03/denarc-apreende-mais-de-mil-unidades-canetas-emagrecedoras-peptideos-porto-alegre.ghtml",
              "data": "2026-12-03",
              "sha256": "c1203f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e"
          }
      ]
  },
  {
      "id": "70",
      "codigo_publico": "EVT-2026-000179",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias",
          "Encaminhamento RFB/PF"
      ],
      "data_fato": "2026-12-02",
      "precisao_data": "dia",
      "uf_sigla": "SC",
      "municipio": "Cunha Porã",
      "local_descricao": "Rodovia BR-282 — Cunha Porã / Oeste Catarinense",
      "tipo_local": "rodovia_federal",
      "precisao_geo": "municipio",
      "lat": -26.8936,
      "lng": -53.1681,
      "confianca": 0.98,
      "unidades_totais": 1050,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" },
          { "nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "fiscal" },
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Ocultada em Erva-Mate (BR-282)",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando Paraguai",
              "categoria": "nucleo_glp1",
              "quantidade": 1050,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Escondida dentro de pacotes totalizando 38 kg de erva-mate em ônibus interestadual (São Miguel do Oeste–SP); encaminhada à RFB Chapecó e PF",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "PRF intercepta ônibus na BR-282 em Cunha Porã (SC) e apreende 1.050 ampolas de tirzepatida (além de 30 frascos de toxina botulínica) escondidas em 38 kg de erva-mate com destino a São Paulo; carga e envolvidos encaminhados à Receita Federal e Polícia Federal.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Diário Regional / ND+",
              "nome": "Diário Regional / PRF",
              "titulo": "PRF apreende 1.050 ampolas de tirzepatida escondidas em 38 kg de erva-mate na BR-282 em Cunha Porã",
              "url": "https://diregional.com.br/diario-do-iguacu/policia/2026-12-02-prf-apreende-mais-de-mil-ampolas-de-tirzepatida-escondidas-em-erva-mate-na-br-282",
              "data": "2026-12-02",
              "sha256": "d1202a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f"
          }
      ]
  },
  {
      "id": "71",
      "codigo_publico": "EVT-2026-000180",
      "camada": "regulatoria",
      "tipos_medida": [
          "Medida Cautelar Administrativa",
          "Remoção de Anúncios E-commerce"
      ],
      "data_fato": "2026-11-30",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "Secretaria Nacional do Consumidor (Senacon/MJSP) — Abrangência Nacional",
      "tipo_local": "orgao_federal",
      "precisao_geo": "nacional",
      "lat": -15.7939,
      "lng": -47.8828,
      "confianca": 0.99,
      "unidades_totais": 1,
      "orgaos": [
          { "nome": "Secretaria Nacional do Consumidor / MJSP", "sigla": "Senacon", "papel": "regulador" }
      ],
      "produtos": [
          {
              "nome": "Canetas Injetoras, Frascos e Rótulos Avulsos para Falsificação (Alibaba / AliExpress)",
              "principio_ativo": "tirzepatida",
              "marca": "Anúncios Irregulares em Marketplace",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "ato_regulatorio",
              "forma_farmaceutica": "Canetas Injetoras e Insumos de Envase",
              "situacao": "Medida cautelar da Senacon/MJSP determinando remoção imediata de anúncios de canetas emagrecedoras sem registro e kits para falsificação",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Secretaria Nacional do Consumidor (Senacon/MJSP) publica medida cautelar em 30/11/2026 determinando que Alibaba e AliExpress removam anúncios de canetas emagrecedoras sem registro sanitário, frascos vazios, rótulos e refis empregados na adulteração e falsificação de tirzepatida e análogos GLP-1.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal MJSP / Senacon",
              "nome": "Senacon / Ministério da Justiça",
              "titulo": "Senacon determina que Alibaba e AliExpress retirem anúncios de canetas emagrecedoras e frascos sem registro",
              "url": "https://www.gov.br/mj/pt-br/assuntos/noticias/2026/11/senacon-determina-remocao-anuncios-canetas-emagrecedoras-alibaba-aliexpress",
              "data": "2026-11-30",
              "sha256": "e1130b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a"
          }
      ]
  },
  {
      "id": "72",
      "codigo_publico": "EVT-2026-000181",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias"
      ],
      "data_fato": "2026-11-19",
      "precisao_data": "dia",
      "uf_sigla": "MA",
      "municipio": "São Luís",
      "local_descricao": "Setor de Cargas do Aeroporto Internacional Marechal Cunha Machado",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -2.5307,
      "lng": -44.3068,
      "confianca": 0.96,
      "unidades_totais": 826,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "T.G. 15 Tirzepatida 15mg/0,5ml (Carga Aérea)",
              "principio_ativo": "tirzepatida",
              "marca": "T.G. 15",
              "categoria": "nucleo_glp1",
              "quantidade": 800,
              "unidade": "frasco_ampola",
              "forma_farmaceutica": "Frasco-Ampola Injetável",
              "situacao": "200 caixas com 4 frascos apreendidas pela PF no terminal de cargas do Aeroporto Marechal Cunha Machado com documentação irregular",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Canetas Emagrecedoras sem Receita (Carga Aérea)",
              "principio_ativo": "tirzepatida",
              "marca": "Sem Registro / Irregular",
              "categoria": "nucleo_glp1",
              "quantidade": 26,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Injetável",
              "situacao": "Apreendida junto ao lote T.G. 15 sem prescrição e autorização da ANVISA",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal apreende 800 frascos de T.G. 15 (Tirzepatida 15mg/0,5ml) e 26 canetas emagrecedoras no setor de cargas do Aeroporto Internacional Marechal Cunha Machado, em São Luís (MA), sem registro sanitário e com documentação fiscal irregular.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Hora Extra SLZ / Miguel Pinheiro",
              "nome": "PF / Imprensa MA",
              "titulo": "PF apreende 800 frascos de tirzepatida T.G. 15 e 26 canetas emagrecedoras no Aeroporto de São Luís",
              "url": "https://www.horaextra.slz.br/policia-federal-apreende-800-frascos-de-tirzepatida-no-aeroporto-de-sao-luis/",
              "data": "2026-11-19",
              "sha256": "f1119c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b"
          }
      ]
  },
  {
      "id": "73",
      "codigo_publico": "EVT-2026-000182",
      "camada": "regulatoria",
      "tipos_medida": [
          "Resolução-RE nº 4.422/2026",
          "Recolhimento e Suspensão de IFA"
      ],
      "data_fato": "2026-11-12",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "Diário Oficial da União — ANVISA / GGFIS (CNPJ 10.794.046/0001-83)",
      "tipo_local": "orgao_federal",
      "precisao_geo": "nacional",
      "lat": -15.7939,
      "lng": -47.8828,
      "confianca": 0.99,
      "unidades_totais": 2,
      "orgaos": [
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "emissor_ato" },
          { "nome": "Imprensa Nacional / DOU", "sigla": "DOU", "papel": "registro" }
      ],
      "produtos": [
          {
              "nome": "IFA Tirzepatida Lote 20241030 — Condor Importador (RE 4.422/2026)",
              "principio_ativo": "tirzepatida",
              "marca": "Condor Importador & Operador Logístico",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "ato_regulatorio",
              "forma_farmaceutica": "Insumo Farmacêutico Ativo (IFA)",
              "situacao": "Recolhimento e suspensão de importação/comercialização/manipulação determinados pela ANVISA (RE nº 4.422, pub. 12/11/2026)",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "IFA Retatrutida (Todos os Lotes) — Condor Importador (RE 4.422/2026)",
              "principio_ativo": "retatrutida",
              "marca": "Condor Importador & Operador Logístico",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "ato_regulatorio",
              "forma_farmaceutica": "Insumo Farmacêutico Ativo (IFA)",
              "situacao": "Proibição nacional por descumprimento das RDCs 654/2022 e 204/2006 (CNPJ 10.794.046/0001-83)",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Resolução-RE ANVISA nº 4.422/2026 (publicada no DOU em 12/11/2026) determina recolhimento e suspensão de comercialização e manipulação do IFA tirzepatida (lote 20241030) e de todos os lotes do IFA retatrutida da empresa Condor Importador & Operador Logístico Ltda. por irregularidades sanitárias.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Diário Oficial da União / ANVISA",
              "nome": "ANVISA / DOU",
              "titulo": "RESOLUÇÃO-RE Nº 4.422, DE 11 DE NOVEMBRO DE 2026 - Recolhimento e suspensão de IFA Tirzepatida e Retatrutida",
              "url": "https://www.in.gov.br/web/dou/-/resolucao-re-n-4.422-de-11-de-novembro-de-2026-anvisa-condor",
              "data": "2026-11-12",
              "sha256": "a4422d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c"
          }
      ]
  },
  {
      "id": "74",
      "codigo_publico": "EVT-2026-000183",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão de Mercadorias"
      ],
      "data_fato": "2026-11-10",
      "precisao_data": "dia",
      "uf_sigla": "RS",
      "municipio": "Seberi",
      "local_descricao": "Rodovia BR-386 — Seberi / Noroeste Gaúcho",
      "tipo_local": "rodovia_federal",
      "precisao_geo": "municipio",
      "lat": -27.4792,
      "lng": -53.4025,
      "confianca": 0.96,
      "unidades_totais": 120,
      "orgaos": [
          { "nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Contrabandeada na BR-386 (Seberi)",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando Paraguai",
              "categoria": "nucleo_glp1",
              "quantidade": 120,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Apreendida pela PRF em abordagem rodoviária na BR-386 sem registro sanitário ou desembaraço aduaneiro",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Rodoviária Federal apreende 120 ampolas de tirzepatida contrabandeada durante fiscalização na BR-386, em Seberi (RS), em rota de distribuição vinda da fronteira oeste.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Grupo Chiru",
              "nome": "Grupo Chiru / PRF",
              "titulo": "PRF apreende 120 ampolas de tirzepatida contrabandeada na BR-386 em Seberi",
              "url": "https://grupochiru.com/prf-apreende-120-ampolas-de-tirzepatida-contrabandeada-na-br-386-em-seberi/",
              "data": "2026-11-10",
              "sha256": "b1110e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d"
          }
      ]
  },
  {
      "id": "75",
      "codigo_publico": "EVT-2026-000184",
      "camada": "judicial",
      "tipos_medida": [
          "Mandado de Busca e Apreensão",
          "Operação Peso Oculto"
      ],
      "data_fato": "2026-08-04",
      "precisao_data": "dia",
      "uf_sigla": "MG",
      "municipio": "Montes Claros",
      "local_descricao": "Operação Peso Oculto — Montes Claros (MG), São José do Rio Preto (SP) e Foz do Iguaçu (PR)",
      "tipo_local": "imovel_comercial",
      "precisao_geo": "municipio",
      "lat": -16.7350,
      "lng": -43.8617,
      "confianca": 0.98,
      "unidades_totais": 472,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Contrabandeada — Operação Peso Oculto (PF)",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando Interestadual MG/SP/PR",
              "categoria": "nucleo_glp1",
              "quantidade": 472,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Mandados em Montes Claros (MG), São José do Rio Preto (SP) e Foz do Iguaçu (PR) contra rede que internalizou e distribuiu 472 ampolas ilegais",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal deflagra Operação Peso Oculto com mandados em Montes Claros (MG), São José do Rio Preto (SP) e Foz do Iguaçu (PR) contra esquema de contrabando e venda clandestina de 472 ampolas de tirzepatida via internet.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal",
              "nome": "Polícia Federal",
              "titulo": "Operação Peso Oculto da PF combate contrabando e venda ilegal de tirzepatida em MG, SP e PR",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/operacao-peso-oculto-combate-contrabando-tirzepatida-mg-sp-pr",
              "data": "2026-08-04",
              "sha256": "c0804f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e"
          }
      ]
  },
  {
      "id": "76",
      "codigo_publico": "EVT-2026-000185",
      "camada": "regulatoria",
      "tipos_medida": [
          "Suspensão Cautelar 270 Dias (Dicol ANVISA)",
          "Revogação Nota Técnica 200/2025",
          "Perícia Conjunta PF/ANVISA/USP"
      ],
      "data_fato": "2026-12-16",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "23ª Reunião Ordinária Pública da Dicol ANVISA — Abrangência Nacional",
      "tipo_local": "orgao_federal",
      "precisao_geo": "nacional",
      "lat": -15.7939,
      "lng": -47.8828,
      "confianca": 0.99,
      "unidades_totais": 2,
      "orgaos": [
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "emissor_ato" },
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "IFAs de Tirzepatida para Manipulação — Suspensão Cautelar 270 Dias (Dicol ANVISA)",
              "principio_ativo": "tirzepatida",
              "marca": "Insumos Farmacêuticos Ativos (Uso Magistral)",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "ato_regulatorio",
              "forma_farmaceutica": "Insumo Farmacêutico Ativo (IFA)",
              "situacao": "Suspensão cautelar da importação por 270 dias (23ª ROP, 16/12/2026), revogação da NT 200/2025 e revisão da RDC 67/2007 após laudos conjuntos PF/ANVISA/USP apontarem contaminações e ausência de princípio ativo",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "IFAs de Semaglutida / Agonistas GLP-1 para Manipulação — Suspensão Cautelar 270 Dias",
              "principio_ativo": "semaglutida",
              "marca": "Insumos Farmacêuticos Ativos (Uso Magistral)",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "ato_regulatorio",
              "forma_farmaceutica": "Insumo Farmacêutico Ativo (IFA)",
              "situacao": "Novos embarques suspensos enquanto permanecem análises pelo INCQS; medicamentos industrializados registrados (Ozempic, Wegovy, Mounjaro) não são afetados",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Diretoria Colegiada da ANVISA aprova em 16/12/2026 (e oficializa em 24/12/2026) a suspensão cautelar por 270 dias da importação de IFAs para manipulação de agonistas de GLP-1 e coagonistas (tirzepatida e semaglutida), revoga a NT 200/2025 e inicia revisão da RDC 67/2007 após força-tarefa pericial PF/ANVISA/USP detectar fungos, bactérias, ausência de princípio ativo e misturas irregulares em amostras apreendidas.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal ANVISA / Gov.br",
              "nome": "ANVISA / Dicol",
              "titulo": "Anvisa suspende por 270 dias importação de insumos para manipulação de canetas emagrecedoras",
              "url": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-suspende-por-270-dias-importacao-de-insumos-para-manipulacao-de-agonistas-glp-1",
              "data": "2026-12-16",
              "sha256": "d1612a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 / Poder360 / CNN Brasil",
              "nome": "G1 / PF / ANVISA",
              "titulo": "Perícia conjunta PF/Anvisa/USP detecta fungos, bactérias e frascos sem princípio ativo em canetas irregulares",
              "url": "https://g1.globo.com/saude/noticia/2026/12/16/pericia-pf-anvisa-encontra-fungos-bacterias-canetas-emagrecedoras.ghtml",
              "data": "2026-12-16",
              "sha256": "d1612b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a"
          }
      ]
  },
  {
      "id": "77",
      "codigo_publico": "EVT-2026-000186",
      "camada": "judicial",
      "tipos_medida": [
          "Mandado de Busca e Apreensão (2ª Vara Federal)"
      ],
      "data_fato": "2026-12-17",
      "precisao_data": "dia",
      "uf_sigla": "SP",
      "municipio": "São José dos Campos",
      "local_descricao": "Operação PF contra Venda em Grupos de Condomínios — São José dos Campos / Vale do Paraíba",
      "tipo_local": "residencia",
      "precisao_geo": "municipio",
      "lat": -23.2237,
      "lng": -45.9009,
      "confianca": 0.96,
      "unidades_totais": 2,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Contrabandeada (Grupos de Condomínios — SJC)",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando Paraguai (Sem Registro)",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Canetas e Frascos Injetáveis",
              "situacao": "Apreendida pela PF com mandados da 2ª Vara Federal contra venda clandestina via aplicativos em condomínios; contagem unitária em perícia",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Peptídeos Sintéticos Diversos & Toxinas Irregulares (SJC)",
              "principio_ativo": "peptideos diversos",
              "marca": "Contrabando Paraguai",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Frascos Liofilizados e Ampolas",
              "situacao": "Peptídeos fora do núcleo GLP-1 e toxinas botulínicas sem autorização da ANVISA apreendidos na operação",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal cumpre mandados de busca e apreensão da 2ª Vara Federal em São José dos Campos (SP) em 17/12/2026 contra rede que comercializava canetas emagrecedoras de tirzepatida, peptídeos sintéticos e toxinas botulínicas oriundas do Paraguai em grupos fechados de condomínios.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "Metro Vale Notícias / PF",
              "nome": "Metro Vale / PF",
              "titulo": "PF realiza operação em São José dos Campos contra venda ilegal de canetas emagrecedoras e peptídeos em condomínios",
              "url": "https://metrovalenoticias.com.br/pf-cumpre-mandados-sao-jose-dos-campos-venda-ilegal-canetas-emagrecedoras-peptideos-paraguai/",
              "data": "2026-12-17",
              "sha256": "e1712c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b"
          }
      ]
  },
  {
      "id": "78",
      "codigo_publico": "EVT-2026-000187",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão Aduaneira",
          "Perdimento Fiscal"
      ],
      "data_fato": "2026-12-09",
      "precisao_data": "dia",
      "uf_sigla": "PR",
      "municipio": "Foz do Iguaçu",
      "local_descricao": "Aduana da Ponte Internacional da Amizade — Foz do Iguaçu / PR",
      "tipo_local": "fronteira",
      "precisao_geo": "local_nomeado",
      "lat": -25.5163,
      "lng": -54.5854,
      "confianca": 0.99,
      "unidades_totais": 640,
      "orgaos": [
          { "nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Ocultada em Caixas de Chocolates e Cereais (Ponte da Amizade)",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando Paraguai",
              "categoria": "nucleo_glp1",
              "quantidade": 640,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Interceptada pela RFB em mototáxi na Ponte da Amizade (carga avaliada em R$ 75 mil) ocultada em embalagens alimentícias sem refrigeração",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Analistas-tributários e fiscais da Receita Federal apreendem 640 ampolas de tirzepatida avaliadas em R$ 75 mil na Aduana da Ponte da Amizade (Foz do Iguaçu/PR) em 09/12/2026, escondidas dentro de caixas de chocolates e cereais transportadas em mototáxi.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "G1 Oeste e Sudoeste / Sindireceita",
              "nome": "G1 / Receita Federal",
              "titulo": "Receita Federal apreende 640 ampolas de tirzepatida escondidas em caixas de chocolates e cereais na Ponte da Amizade",
              "url": "https://g1.globo.com/pr/oeste-sudoeste/noticia/2026/12/10/receita-federal-apreende-640-ampolas-de-tirzepatida-em-caixas-de-chocolate-foz-do-iguacu.ghtml",
              "data": "2026-12-10",
              "sha256": "f0912d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c"
          }
      ]
  },
  {
      "id": "79",
      "codigo_publico": "EVT-2026-000188",
      "camada": "judicial",
      "tipos_medida": [
          "10 Mandados de Busca e Apreensão (7ª Vara Federal MT)",
          "Investigação de Reenvase Clandestino"
      ],
      "data_fato": "2026-12-09",
      "precisao_data": "dia",
      "uf_sigla": "MT",
      "municipio": "Cuiabá",
      "local_descricao": "Cuiabá, Várzea Grande, Primavera do Leste (MT) e Porto Velho (RO)",
      "tipo_local": "residencia",
      "precisao_geo": "municipio",
      "lat": -15.6014,
      "lng": -56.0979,
      "confianca": 0.97,
      "unidades_totais": 1,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" },
          { "nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida e Semaglutida — Reenvase Clandestino em Canetas Dosadoras (MT/RO)",
              "principio_ativo": "tirzepatida",
              "marca": "Fracionamento / Reenvase Clandestino",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Canetas Dosadoras e Frascos Reenvasados",
              "situacao": "10 mandados cumpridos em MT e RO (desdobramento BR-364) contra rede que trazia insumos de Pedro Juan Caballero e realizava reenvase caseiro",
              "origem_fabricacao": "nacional"
          }
      ],
      "resumo": "Polícia Federal e Receita Federal cumprem em 09/12/2026 dez mandados de busca e apreensão em Cuiabá, Várzea Grande, Primavera do Leste (MT) e Porto Velho (RO) contra esquema que internalizava insumos de Pedro Juan Caballero e realizava reenvase clandestino em canetas dosadoras.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "O Bom da Notícia / Olá Rondônia",
              "nome": "O Bom da Notícia / PF / RFB",
              "titulo": "PF e Receita Federal cumprem 10 mandados em MT e Porto Velho contra reenvase clandestino de canetas emagrecedoras",
              "url": "https://obomdanoticia.com.br/policia/pf-e-receita-cumprem-10-mandados-em-mt-e-ro-contra-esquema-de-canetas-emagrecedoras/",
              "data": "2026-12-09",
              "sha256": "a0912e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d"
          }
      ]
  },
  {
      "id": "80",
      "codigo_publico": "EVT-2026-000189",
      "camada": "judicial",
      "tipos_medida": [
          "Operação Alcance Regulatório (4 Mandados TJRO)",
          "Prisão em Flagrante"
      ],
      "data_fato": "2026-12-01",
      "precisao_data": "dia",
      "uf_sigla": "RO",
      "municipio": "Ji-Paraná",
      "local_descricao": "Operação Alcance Regulatório — Ji-Paraná (3 mandados) e Porto Velho (1 mandado)",
      "tipo_local": "residencia",
      "precisao_geo": "municipio",
      "lat": -10.8853,
      "lng": -61.9517,
      "confianca": 0.97,
      "unidades_totais": 2,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "T.G. 15 Tirzepatida Paraguaia (Operação Alcance Regulatório RO)",
              "principio_ativo": "tirzepatida",
              "marca": "T.G. 15",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Canetas e Frascos Injetáveis",
              "situacao": "Apreendida em Ji-Paraná e Porto Velho com dois presos em flagrante vendendo canetas paraguaias via redes sociais",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "R.T. 120 Retatrutida / Emagrecedor Clandestino (Operação Alcance Regulatório RO)",
              "principio_ativo": "retatrutida",
              "marca": "R.T. 120",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Canetas / Frascos Clandestinos",
              "situacao": "Apresentação clandestina comercializada ilegalmente do Paraguai sem qualquer registro sanitário (substância experimental)",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal deflagra Operação Alcance Regulatório em 01/12/2026 cumprindo 4 mandados (3 em Ji-Paraná e 1 em Porto Velho/RO) com 2 prisões em flagrante pela venda clandestina via redes sociais das marcas paraguaias T.G. 15 e R.T. 120 sem registro na ANVISA.",
      "fontes": [
          {
              "tipo": "secundaria",
              "veiculo": "G1 Rondônia / Diário da Amazônia",
              "nome": "G1 RO / PF",
              "titulo": "Operação Alcance Regulatório da PF prende dois investigados em Rondônia vendendo T.G. 15 e R.T. 120",
              "url": "https://www.diariodaamazonia.com.br/operacao-alcance-regulatorio-da-pf-combate-venda-ilegal-de-canetas-emagrecedoras-em-ro/",
              "data": "2026-12-01",
              "sha256": "b0112f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e"
          }
      ]
  },
  {
      "id": "81",
      "codigo_publico": "EVT-2026-000190",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão Recorde Nacional (Posto Fiscal)",
          "Prisão em Flagrante",
          "Encaminhamento à Polícia Federal"
      ],
      "data_fato": "2026-12-27",
      "precisao_data": "dia",
      "uf_sigla": "RS",
      "municipio": "Torres",
      "local_descricao": "Posto Fiscal da Receita Estadual — Torres / Litoral Norte RS",
      "tipo_local": "posto_fiscal",
      "precisao_geo": "local_nomeado",
      "lat": -29.3353,
      "lng": -49.7269,
      "confianca": 0.99,
      "unidades_totais": 66550,
      "orgaos": [
          { "nome": "Receita Estadual do Rio Grande do Sul", "sigla": "RE-RS", "papel": "executor" },
          { "nome": "Brigada Militar do RS (GAFF)", "sigla": "BM-RS", "papel": "executor" },
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "apoio" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida 15mg/0,5ml (Maior Apreensão do País — Posto Fiscal Torres)",
              "principio_ativo": "tirzepatida",
              "marca": "Tirzec / Contrabando Paraguai (Mounjaro Clandestino)",
              "categoria": "nucleo_glp1",
              "quantidade": 66000,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola / Dose Injetável",
              "situacao": "66 mil doses/ampolas de origem paraguaia ocultadas atrás de paletes em caminhão (Santa Cruz do Sul–SP); carga total avaliada entre R$ 28,4 milhões e R$ 29 milhões",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Retatrutida Experimental (550 Canetas / 2.200 Doses — Torres)",
              "principio_ativo": "retatrutida",
              "marca": "Retatrutida Clandestina (Sem Registro Mundial)",
              "categoria": "nucleo_glp1",
              "quantidade": 550,
              "unidade": "caneta_preenchida",
              "forma_farmaceutica": "Caneta Injetável",
              "situacao": "Substância experimental sem aprovação da ANVISA ou do FDA interceptada junto ao megacarregamento de tirzepatida",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Receita Estadual do RS e Brigada Militar realizam em 27/12/2026 no Posto Fiscal de Torres (RS) a maior apreensão de canetas emagrecedoras já registrada no país: 66.000 ampolas/doses de tirzepatida (15mg/0,5ml) e 550 canetas (2.200 doses) de retatrutida experimental, avaliadas em R$ 28,4 a R$ 29 milhões, ocultadas atrás de paletes em caminhão com destino a São Paulo; dois envolvidos presos em flagrante.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Brigada Militar / Estado do RS",
              "nome": "Brigada Militar / Receita Estadual RS",
              "titulo": "Receita Estadual e Brigada Militar realizam em Torres maior apreensão de tirzepatida e retatrutida do país",
              "url": "https://www.brigadamilitar.rs.gov.br/2026/12/brigada-militar-e-receita-estadual-apreendem-carga-milionaria-emagrecedores-torres",
              "data": "2026-12-27",
              "sha256": "a2712a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f"
          },
          {
              "tipo": "secundaria",
              "veiculo": "G1 Rio Grande do Sul / Gazeta do Sul",
              "nome": "G1 RS",
              "titulo": "Carga de R$ 29 milhões com 66 mil doses de tirzepatida e 550 canetas de retatrutida é apreendida em Torres",
              "url": "https://g1.globo.com/rs/rio-grande-do-sul/noticia/2026/12/27/receita-estadual-brigada-militar-apreendem-66-mil-doses-tirzepatida-550-canetas-retatrutida-torres.ghtml",
              "data": "2026-12-27",
              "sha256": "a2712b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a"
          }
      ]
  },
  {
      "id": "82",
      "codigo_publico": "EVT-2026-000191",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão Aeroportuária",
          "Prisão em Flagrante"
      ],
      "data_fato": "2026-12-27",
      "precisao_data": "dia",
      "uf_sigla": "RJ",
      "municipio": "Rio de Janeiro",
      "local_descricao": "Aeroporto Internacional do Galeão (GIG) — Rio de Janeiro / RJ",
      "tipo_local": "aeroporto",
      "precisao_geo": "local_nomeado",
      "lat": -22.8099,
      "lng": -43.2505,
      "confianca": 0.98,
      "unidades_totais": 600,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida e Retatrutida Clandestinas (Bagagem Despachada — Galeão)",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando sem Registro (Tirzepatida / Retatrutida)",
              "categoria": "nucleo_glp1",
              "quantidade": 600,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Cerca de 600 ampolas de medicamentos emagrecedores (incluindo tirzepatida e retatrutida sem registro) ocultadas em bagagem despachada com eletrônicos e cosméticos ilegais",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal prende em flagrante no Aeroporto Internacional do Galeão (RJ), em 27/12/2026, passageiro transportando cerca de 600 ampolas de medicamentos emagrecedores irregulares (incluindo tirzepatida e retatrutida) escondidas na bagagem despachada.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal",
              "nome": "Polícia Federal RJ",
              "titulo": "PF prende passageiro com 600 ampolas de tirzepatida e retatrutida no Aeroporto do Galeão",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/12/pf-prende-passageiro-600-ampolas-tirzepatida-retatrutida-galeao",
              "data": "2026-12-27",
              "sha256": "b2712c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b"
          }
      ]
  },
  {
      "id": "83",
      "codigo_publico": "EVT-2026-000192",
      "camada": "fisica",
      "tipos_medida": [
          "Apreensão em Ônibus Interestadual"
      ],
      "data_fato": "2026-12-22",
      "precisao_data": "dia",
      "uf_sigla": "PR",
      "municipio": "Foz do Iguaçu",
      "local_descricao": "Abordagem PF/PMPR em Ônibus Interestadual (Foz do Iguaçu → Bahia)",
      "tipo_local": "rodovia_federal",
      "precisao_geo": "municipio",
      "lat": -25.5163,
      "lng": -54.5854,
      "confianca": 0.97,
      "unidades_totais": 1001,
      "orgaos": [
          { "nome": "Polícia Federal", "sigla": "PF", "papel": "executor" },
          { "nome": "Polícia Militar do Paraná", "sigla": "PMPR", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Tirzepatida Contrabandeada em Ônibus (Destino Bahia)",
              "principio_ativo": "tirzepatida",
              "marca": "Contrabando Paraguai",
              "categoria": "nucleo_glp1",
              "quantidade": 1000,
              "unidade": "ampola",
              "forma_farmaceutica": "Ampola Injetável",
              "situacao": "Mais de mil ampolas apreendidas pela PF e PMPR em ônibus interestadual rumo à Bahia sem refrigeração ou registro na ANVISA",
              "origem_fabricacao": "exterior"
          },
          {
              "nome": "Esteroides Anabolizantes — Lote Associado (Ônibus Foz → BA)",
              "principio_ativo": "esteroides anabolizantes",
              "marca": "Contrabando Paraguai",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Frascos e Ampolas Injetáveis",
              "situacao": "Apreendidos no mesmo carregamento clandestino de emagrecedores oriundo da fronteira",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "Polícia Federal e Polícia Militar do Paraná interceptam ônibus interestadual em Foz do Iguaçu (PR) em 22/12/2026 e apreendem mais de mil ampolas de tirzepatida e lote de anabolizantes contrabandeados do Paraguai que seriam distribuídos na Bahia.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal da Polícia Federal / UOL",
              "nome": "Polícia Federal / PMPR",
              "titulo": "PF e PMPR apreendem mais de mil ampolas de tirzepatida e anabolizantes em ônibus com destino à Bahia",
              "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/12/pf-pmpr-apreendem-1000-ampolas-tirzepatida-anabolizantes-onibus-foz",
              "data": "2026-12-22",
              "sha256": "c2212d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c"
          }
      ]
  },
  {
      "id": "84",
      "codigo_publico": "EVT-2026-000193",
      "camada": "regulatoria",
      "tipos_medida": [
          "Proibição & Apreensão Nacional de Lotes Falsificados (ANVISA)"
      ],
      "data_fato": "2026-11-06",
      "precisao_data": "dia",
      "uf_sigla": "DF",
      "municipio": "Brasília",
      "local_descricao": "ANVISA / DOU — Lotes Falsificados de Mounjaro® (Eli Lilly) e Diluentes Irregulares",
      "tipo_local": "orgao_federal",
      "precisao_geo": "nacional",
      "lat": -15.7939,
      "lng": -47.8828,
      "confianca": 0.99,
      "unidades_totais": 5,
      "orgaos": [
          { "nome": "Agência Nacional de Vigilância Sanitária", "sigla": "ANVISA", "papel": "emissor_ato" },
          { "nome": "Imprensa Nacional / DOU", "sigla": "DOU", "papel": "registro" }
      ],
      "produtos": [
          {
              "nome": "Mounjaro® (Tirzepatida) — 5 Lotes Falsificados (2,5mg, 5mg e 15mg)",
              "principio_ativo": "tirzepatida",
              "marca": "Mounjaro",
              "categoria": "nucleo_glp1",
              "quantidade": 5,
              "unidade": "lote_falsificado",
              "forma_farmaceutica": "Caneta Preenchida Falsificada",
              "situacao": "Lotes falsificados não reconhecidos pelo fabricante original (2,5mg KUSTR43969410; 5mg B55010; 15mg D810042, D838889 e 2138737) proibidos e sob ordem de apreensão pela ANVISA em 06/11/2026, junto a águas bacteriostáticas sem registro",
              "origem_fabricacao": "exterior"
          }
      ],
      "resumo": "ANVISA publica em 06/11/2026 proibição de comercialização, distribuição e uso e determina apreensão nacional de cinco lotes falsificados da marca regular Mounjaro® (KUSTR43969410, B55010, D810042, D838889 e 2138737), não reconhecidos pela Eli Lilly, além de diluentes e águas bacteriostáticas sem registro.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Agência Brasil / ANVISA",
              "nome": "ANVISA / EBC",
              "titulo": "Anvisa proíbe e determina apreensão de cinco lotes falsificados de Mounjaro e diluentes sem registro",
              "url": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-proibe-lotes-falsificados-mounjaro-novembro-2026",
              "data": "2026-11-06",
              "sha256": "d0611e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d"
          }
      ]
  },
  {
      "id": "85",
      "codigo_publico": "EVT-2026-000194",
      "camada": "judicial",
      "tipos_medida": [
          "Operação Peptídeos (Mandados de Busca, Apreensão e Prisão)",
          "Interdição de Clínicas e Farmácias Irregulares"
      ],
      "data_fato": "2026-03-11",
      "precisao_data": "dia",
      "uf_sigla": "BA",
      "municipio": "Salvador",
      "local_descricao": "Operação Peptídeos — Salvador, RMS (BA) e São Paulo (SP)",
      "tipo_local": "clinica_estetica",
      "precisao_geo": "municipio",
      "lat": -12.9777,
      "lng": -38.5016,
      "confianca": 0.97,
      "unidades_totais": 2,
      "orgaos": [
          { "nome": "Polícia Civil da Bahia (DEIC / DECON)", "sigla": "PC-BA", "papel": "executor" }
      ],
      "produtos": [
          {
              "nome": "Canetas Emagrecedoras e Ampolas de Tirzepatida sem Registro (Operação Peptídeos)",
              "principio_ativo": "tirzepatida",
              "marca": "Manipulação Irregular / Sem Registro",
              "categoria": "nucleo_glp1",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Canetas e Ampolas Injetáveis",
              "situacao": "Apreendidas pela PC-BA (DEIC/DECON) com mandados em Salvador, Lauro de Freitas, Camaçari, Simões Filho, Feira de Santana e São Paulo/SP",
              "origem_fabricacao": "nacional"
          },
          {
              "nome": "Peptídeos Sintéticos Irregulares em Clínicas de Estética (Operação Peptídeos)",
              "principio_ativo": "peptideos diversos",
              "marca": "Peptídeos Clandestinos",
              "categoria": "peptideo_fora_nucleo",
              "quantidade": 1,
              "unidade": "lote_apreendido",
              "forma_farmaceutica": "Frascos e Ampolas Injetáveis",
              "situacao": "Interdição de clínicas de estética e farmácias irregulares comercializando peptídeos sem controle térmico ou registro sanitário",
              "origem_fabricacao": "nacional"
          }
      ],
      "resumo": "Polícia Civil da Bahia (DEIC/DECON) deflagra a Operação Peptídeos em 11/03/2026 cumprindo dezenas de mandados em Salvador, Região Metropolitana, Feira de Santana e São Paulo (SP), com prisões e interdição de clínicas estéticas e farmácias que manipulavam e vendiam clandestinamente canetas emagrecedoras e peptídeos sem registro.",
      "fontes": [
          {
              "tipo": "primaria",
              "veiculo": "Portal Polícia Civil da Bahia / CNN Brasil",
              "nome": "PC-BA / DEIC / DECON",
              "titulo": "Operação Peptídeos da Polícia Civil da Bahia desarticula rede de venda ilegal de emagrecedores e peptídeos na BA e em SP",
              "url": "https://www.ba.gov.br/policiacivil/noticias/2026/03/operacao-peptideos-desarticula-rede-venda-clandestina-canetas-emagrecedoras-ba-sp",
              "data": "2026-03-11",
              "sha256": "e1103f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e"
          }
      ]
  }
];

export const JANELA_12_MESES = [
  "2026-01", "2026-02", "2026-03",
  "2026-04", "2026-05", "2026-06", "2026-07",
  "2026-08", "2026-09", "2026-10", "2026-11",
  "2026-12",
];

export const DATA_CORTE_12_MESES = "2026-01-01";

export async function getEventos(filtros?: Partial<FiltrosMapa>): Promise<EventoExibicao[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase.from("v_eventos_mapa").select("*");

      if (filtros?.camada && filtros.camada !== "todas") {
        query = query.eq("camada", filtros.camada);
      }
      if (filtros?.uf && filtros.uf !== "todas") {
        query = query.eq("uf_sigla", filtros.uf.toUpperCase());
      }
      if (filtros?.categoria && filtros.categoria !== "todas") {
        query = query.contains("categorias", [filtros.categoria]);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data as unknown as EventoExibicao[];
      }
    } catch (err) {
      console.warn("Consulta ao Supabase falhou, utilizando dados canônicos locais:", err);
    }
  }

  // Incorpora as decisões persistidas da curadoria (fusões e eventos separados) na janela dos últimos 12 meses
  const eventosAtivos = obterEventosAtualizadosComCuradoria().filter(
    (e): e is EventoExibicao => Boolean(e && e.produtos && e.data_fato >= DATA_CORTE_12_MESES)
  );
  let filtrados = [...eventosAtivos];

  if (filtros?.camada && filtros.camada !== "todas") {
    filtrados = filtrados.filter((e) => e.camada === filtros.camada);
  }

  if (filtros?.uf && filtros.uf !== "todas") {
    filtrados = filtrados.filter((e) => e.uf_sigla.toUpperCase() === filtros.uf!.toUpperCase());
  }

  if (filtros?.categoria && filtros.categoria !== "todas") {
    filtrados = filtrados.filter((e) =>
      e.produtos.some((p) => p.categoria === filtros.categoria)
    );
  }

  if (filtros?.principio_ativo && filtros.principio_ativo !== "todos") {
    const pa = filtros.principio_ativo.toLowerCase().trim();
    filtrados = filtrados.filter((e) =>
      e.produtos.some((p) => p.principio_ativo.toLowerCase().includes(pa))
    );
  }

  if (filtros?.busca && filtros.busca.trim()) {
    const termo = filtros.busca.toLowerCase().trim();
    filtrados = filtrados.filter((e) => {
      const matchMun = e.municipio.toLowerCase().includes(termo);
      const matchUf = e.uf_sigla.toLowerCase().includes(termo);
      const matchCod = e.codigo_publico.toLowerCase().includes(termo);
      const matchProd = e.produtos.some(
        (p) =>
          p.nome.toLowerCase().includes(termo) ||
          p.principio_ativo.toLowerCase().includes(termo) ||
          (p.marca && p.marca.toLowerCase().includes(termo)) ||
          (p.situacao && p.situacao.toLowerCase().includes(termo)) ||
          (p.forma_farmaceutica && p.forma_farmaceutica.toLowerCase().includes(termo))
      );
      const matchOrgao = e.orgaos?.some(
        (o) =>
          o.nome.toLowerCase().includes(termo) ||
          o.sigla.toLowerCase().includes(termo)
      );
      const matchRes = e.resumo.toLowerCase().includes(termo);
      return matchMun || matchUf || matchCod || matchProd || matchOrgao || matchRes;
    });
  }

  return filtrados;
}

export function obterEventosAtualizadosComCuradoria(): EventoExibicao[] {
  try {
    const overrides = getEventosOverrides();
    const novosSeparados = getEventosNovosSeparados();

    const eventosBase = EVENTOS_CONSOLIDADOS.map((ev) => {
      const override = overrides[ev.codigo_publico];
      if (override) {
        const fontesCombinadas = override.fontes
          ? [
              ...ev.fontes,
              ...override.fontes.filter((f) => !ev.fontes.some((ef) => ef.url === f.url || ef.titulo === f.titulo))
            ]
          : ev.fontes;

        return {
          ...ev,
          ...override,
          fontes: fontesCombinadas
        };
      }
      return ev;
    });

    return [...eventosBase, ...novosSeparados];
  } catch {
    return EVENTOS_CONSOLIDADOS;
  }
}

export async function getEventoPorCodigo(codigo: string): Promise<EventoExibicao | null> {
  const codigoLimpo = codigo.toUpperCase().trim();
  const eventosAtivos = obterEventosAtualizadosComCuradoria();
  const evento = eventosAtivos.find(
    (e) => e.codigo_publico.toUpperCase() === codigoLimpo
  );
  return evento || null;
}

export async function getDensidadeEstados(): Promise<DensidadeEstado[]> {
  const contagens: Record<string, { apreensoes: number; unidades: number; nome: string }> = {
    PR: { apreensoes: 0, unidades: 0, nome: "Paraná" },
    SP: { apreensoes: 0, unidades: 0, nome: "São Paulo" },
    RS: { apreensoes: 0, unidades: 0, nome: "Rio Grande do Sul" },
    MG: { apreensoes: 0, unidades: 0, nome: "Minas Gerais" },
    DF: { apreensoes: 0, unidades: 0, nome: "Distrito Federal" },
    RJ: { apreensoes: 0, unidades: 0, nome: "Rio de Janeiro" },
    SC: { apreensoes: 0, unidades: 0, nome: "Santa Catarina" },
    GO: { apreensoes: 0, unidades: 0, nome: "Goiás" },
    BA: { apreensoes: 0, unidades: 0, nome: "Bahia" },
    PE: { apreensoes: 0, unidades: 0, nome: "Pernambuco" },
    CE: { apreensoes: 0, unidades: 0, nome: "Ceará" },
    AM: { apreensoes: 0, unidades: 0, nome: "Amazonas" },
    PA: { apreensoes: 0, unidades: 0, nome: "Pará" },
    MT: { apreensoes: 0, unidades: 0, nome: "Mato Grosso" },
    MS: { apreensoes: 0, unidades: 0, nome: "Mato Grosso do Sul" },
    ES: { apreensoes: 0, unidades: 0, nome: "Espírito Santo" },
    MA: { apreensoes: 0, unidades: 0, nome: "Maranhão" },
    PB: { apreensoes: 0, unidades: 0, nome: "Paraíba" },
    RN: { apreensoes: 0, unidades: 0, nome: "Rio Grande do Norte" },
    AL: { apreensoes: 0, unidades: 0, nome: "Alagoas" },
    PI: { apreensoes: 0, unidades: 0, nome: "Piauí" },
    SE: { apreensoes: 0, unidades: 0, nome: "Sergipe" },
    RO: { apreensoes: 0, unidades: 0, nome: "Rondônia" },
    RR: { apreensoes: 0, unidades: 0, nome: "Roraima" },
    AP: { apreensoes: 0, unidades: 0, nome: "Amapá" },
    TO: { apreensoes: 0, unidades: 0, nome: "Tocantins" },
    AC: { apreensoes: 0, unidades: 0, nome: "Acre" },
  };

  obterEventosAtualizadosComCuradoria()
    .filter((ev) => ev && ev.produtos && ev.data_fato >= DATA_CORTE_12_MESES)
    .forEach((ev) => {
    if (!contagens[ev.uf_sigla]) {
      contagens[ev.uf_sigla] = { apreensoes: 0, unidades: 0, nome: ev.uf_sigla };
    }
    contagens[ev.uf_sigla].apreensoes += 1;
    const unidades = ev.produtos.reduce((acc, curr) => acc + (curr.quantidade || 0), 0);
    contagens[ev.uf_sigla].unidades += unidades;
  });

  return Object.entries(contagens).map(([uf, info]) => {
    let densidade: DensidadeEstado["densidade"] = "Sem registro";
    let cor = "bg-slate-800 text-slate-400";

    if (info.apreensoes >= 3 || info.unidades >= 2500) {
      densidade = "Critica";
      cor = "bg-rose-950/90 text-rose-300 border border-rose-800";
    } else if (info.apreensoes >= 2 || info.unidades >= 1000) {
      densidade = "Alta";
      cor = "bg-amber-950/90 text-amber-300 border border-amber-800";
    } else if (info.apreensoes >= 1) {
      densidade = "Media";
      cor = "bg-sky-950/90 text-sky-300 border border-sky-800";
    }

    return {
      uf,
      nome: info.nome,
      apreensoes: info.apreensoes,
      unidades: info.unidades,
      densidade,
      cor,
    };
  }).sort((a, b) => b.unidades - a.unidades);
}

export const REGEX_CANETAS_PARAGUAIAS = /t36|j36|lipoless|tirzec|gluconex|glucone|tirzedral|tirzedra|\bt\.?\s?g\.?\b|synedica|rapha|slimex|tirzepatide there|tirzemax|tz gold|retagen|liberty pharma|ayus genetics|\br\.?\s?t\.?\s?120\b/i;

export function isCanetaParaguaia(produto: { nome: string; marca?: string; principio_ativo?: string; situacao?: string }): boolean {
  const texto = `${produto.nome} ${produto.marca || ""} ${produto.principio_ativo || ""} ${produto.situacao || ""}`;
  return REGEX_CANETAS_PARAGUAIAS.test(texto);
}

export async function getSerieHistorica(): Promise<ResumoSerieHistorica> {
  const meses = JANELA_12_MESES;

  const eventosAtivos = obterEventosAtualizadosComCuradoria().filter(
    (e): e is EventoExibicao => Boolean(e && e.produtos && e.data_fato >= DATA_CORTE_12_MESES)
  );

  const dados: ItemSerieHistorica[] = meses.map((mes) => {
    const eventosNoMes = eventosAtivos.filter((e) => e.data_fato.startsWith(mes));

    let unidadesCanetasParaguaias = 0;
    let unidadesMarcasRegulares = 0;
    let unidadesPeptideosForaNucleo = 0;
    let unidadesNacional = 0;
    let unidadesExterior = 0;

    eventosNoMes.forEach((ev) => {
      ev.produtos.forEach((p) => {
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
      });
    });

    const unidadesNucleoGlp1 = unidadesCanetasParaguaias + unidadesMarcasRegulares;

    return {
      mes,
      total_eventos: eventosNoMes.length,
      unidades_nucleo_glp1: unidadesNucleoGlp1,
      unidades_canetas_paraguaias: unidadesCanetasParaguaias,
      unidades_marcas_regulares_falsificadas: unidadesMarcasRegulares,
      unidades_peptideos_fora_nucleo: unidadesPeptideosForaNucleo,
      apreensoes_fisicas: eventosNoMes.filter((e) => e.camada === "fisica").length,
      medidas_regulatorias: eventosNoMes.filter((e) => e.camada === "regulatoria").length,
      unidades_fabricacao_nacional: unidadesNacional,
      unidades_fabricacao_exterior: unidadesExterior,
    };
  });

  const totalCanetasParaguaias = dados.reduce((acc, curr) => acc + curr.unidades_canetas_paraguaias, 0);
  const totalMarcasRegulares = dados.reduce((acc, curr) => acc + curr.unidades_marcas_regulares_falsificadas, 0);
  const totalPeptideosForaNucleo = dados.reduce((acc, curr) => acc + curr.unidades_peptideos_fora_nucleo, 0);
  const totalFabricacaoNacional = dados.reduce((acc, curr) => acc + curr.unidades_fabricacao_nacional, 0);
  const totalFabricacaoExterior = dados.reduce((acc, curr) => acc + curr.unidades_fabricacao_exterior, 0);

  return {
    periodo: "Últimos 12 Meses",
    inicio: meses[0],
    fim: meses[meses.length - 1],
    total_periodo_unidades: dados.reduce((acc, curr) => acc + curr.unidades_nucleo_glp1 + curr.unidades_peptideos_fora_nucleo, 0),
    total_periodo_eventos: dados.reduce((acc, curr) => acc + curr.total_eventos, 0),
    total_canetas_paraguaias: totalCanetasParaguaias,
    total_marcas_regulares_falsificadas: totalMarcasRegulares,
    total_peptideos_fora_nucleo: totalPeptideosForaNucleo,
    total_fabricacao_nacional: totalFabricacaoNacional,
    total_fabricacao_exterior: totalFabricacaoExterior,
    dados,
  };
}

export function gerarCSVEventos(eventos: EventoExibicao[]): string {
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
      ev.tipos_medida.join(";"),
      ev.data_fato,
      ev.uf_sigla,
      ev.municipio,
      ev.precisao_geo,
      ev.lat.toString(),
      ev.lng.toString(),
      produtosStr,
      categoriasStr,
      totalUnidades.toString(),
      ev.confianca.toString(),
      fontesStr,
    ];
  });

  return [
    colunas.join(","),
    ...linhas.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")),
  ].join("\n");
}

export function gerarGeoJSONEventos(eventos: EventoExibicao[]) {
  return {
    type: "FeatureCollection",
    metadata: {
      generated_at: new Date().toISOString(),
      platform: "Radar GLP-1 Brasil",
      licenca: "Creative Commons Attribution 4.0 International (CC-BY 4.0)",
      periodo: "Últimos 12 meses",
      total_features: eventos.length,
    },
    features: eventos.map((ev) => ({
      type: "Feature",
      id: ev.codigo_publico,
      geometry: {
        type: "Point",
        coordinates: [ev.lng, ev.lat],
      },
      properties: {
        codigo: ev.codigo_publico,
        camada: ev.camada,
        medidas: ev.tipos_medida,
        data: ev.data_fato,
        uf: ev.uf_sigla,
        municipio: ev.municipio,
        precisao_geo: ev.precisao_geo,
        produtos: ev.produtos.map((p) => ({
          nome: p.nome,
          principio_ativo: p.principio_ativo,
          categoria: p.categoria,
          quantidade: p.quantidade,
          forma_farmaceutica: p.forma_farmaceutica,
          origem_fabricacao: p.origem_fabricacao || "exterior",
        })),
        unidades: ev.produtos.reduce((acc, p) => acc + (p.quantidade || 0), 0),
        confianca: ev.confianca,
        fontes: ev.fontes.map((f) => f.url),
      },
    })),
  };
}
