export type CamadaEvento = "fisica" | "regulatoria" | "judicial";
export type CategoriaProduto = "nucleo_glp1" | "peptideo_fora_nucleo" | "nao_identificado";
export type TipoFonte = "primaria" | "secundaria";
export type PrecisaoGeo = "endereco" | "local_nomeado" | "municipio" | "uf" | "nacional";
export type PrecisaoData = "dia" | "semana" | "mes" | "inferida_publicacao";

export type OrigemFabricacao = "nacional" | "exterior" | "nao_identificada";

export interface ProdutoApreendido {
  nome: string;
  principio_ativo: string;
  marca?: string;
  categoria: CategoriaProduto;
  quantidade: number;
  unidade: string;
  forma_farmaceutica?: string;
  situacao?: string;
  origem_fabricacao?: OrigemFabricacao;
}

export interface FonteAuditavel {
  tipo: TipoFonte;
  veiculo?: string;
  nome: string;
  titulo?: string;
  url: string;
  data: string;
  sha256?: string;
}

export interface OrgaoAtuante {
  nome: string;
  sigla: string;
  papel: "executor" | "apoio" | "emissor_ato" | "julgador" | "regulador" | "registro" | "fiscal";
}

export interface EventoExibicao {
  id: string;
  codigo_publico: string;
  camada: CamadaEvento;
  tipos_medida: string[];
  data_fato: string;
  precisao_data?: PrecisaoData;
  uf_sigla: string;
  municipio: string;
  local_descricao?: string;
  tipo_local?: string;
  precisao_geo: PrecisaoGeo;
  lat: number;
  lng: number;
  confianca: number;
  orgaos?: OrgaoAtuante[];
  produtos: ProdutoApreendido[];
  resumo: string;
  fontes: FonteAuditavel[];
  unidades_totais?: number;
}

export interface ItemSerieHistorica {
  mes: string;
  total_eventos: number;
  unidades_nucleo_glp1: number;
  unidades_canetas_paraguaias: number;
  unidades_marcas_regulares_falsificadas: number;
  unidades_peptideos_fora_nucleo: number;
  apreensoes_fisicas: number;
  medidas_regulatorias: number;
  unidades_fabricacao_nacional: number;
  unidades_fabricacao_exterior: number;
}

export interface ResumoSerieHistorica {
  periodo: string;
  inicio: string;
  fim: string;
  total_periodo_unidades: number;
  total_periodo_eventos: number;
  total_canetas_paraguaias?: number;
  total_marcas_regulares_falsificadas?: number;
  total_peptideos_fora_nucleo?: number;
  total_fabricacao_nacional?: number;
  total_fabricacao_exterior?: number;
  dados: ItemSerieHistorica[];
}

export interface DensidadeEstado {
  uf: string;
  nome: string;
  apreensoes: number;
  unidades: number;
  densidade: "Critica" | "Alta" | "Media" | "Baixa" | "Sem registro";
  cor: string;
}

export interface FiltrosMapa {
  camada: string;
  categoria: string;
  principio_ativo?: string;
  uf: string;
  busca: string;
}

export interface ItemRevisaoCuradoria {
  id: string;
  candidato: {
    fonte: string;
    titulo: string;
    municipio: string;
    uf: string;
    produtos: string;
    quantidade: number;
    data: string;
  };
  alvo_existente: {
    codigo: string;
    municipio: string;
    uf: string;
    produtos: string;
    quantidade: number;
    data: string;
  };
  scores: {
    geo: number;
    data: number;
    farmaco: number;
    final: number;
  };
  motivo_retencao: string;
}

export interface DecisaoAuditada {
  id: string;
  itemId: string;
  acao: "fundir" | "separar" | "relacionar";
  candidatoTitulo: string;
  candidatoFonte: string;
  alvoCodigo: string;
  alvoMunicipio: string;
  alvoUf: string;
  curadorEmail: string;
  curadorNome: string;
  dataHora: string;
  resultadoDescricao: string;
  tabelaAfetada: string;
}

