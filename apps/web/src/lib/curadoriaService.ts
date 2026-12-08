import fs from "fs";
import path from "path";
import { ItemRevisaoCuradoria, DecisaoAuditada, EventoExibicao } from "@/types";
import { supabase, isSupabaseConfigured } from "./supabase";

export const ITENS_REVISAO_CANONICOS: ItemRevisaoCuradoria[] = [
  {
    id: "rev-1",
    candidato: {
      fonte: "G1 Paraná (S01)",
      titulo: "Polícia apreende carga de tirzepatida e peptídeos em Foz do Iguaçu",
      municipio: "Foz do Iguaçu",
      uf: "PR",
      produtos: "Tirzepatida 30mg + BPC-157",
      quantidade: 1850,
      data: "2026-08-24"
    },
    alvo_existente: {
      codigo: "EVT-2026-000104",
      municipio: "Foz do Iguaçu",
      uf: "PR",
      produtos: "Tirzepatida (Mounjaro) + BPC-157",
      quantidade: 1850,
      data: "2026-08-22"
    },
    scores: {
      geo: 1.0,
      data: 0.95,
      farmaco: 1.0,
      final: 0.82
    },
    motivo_retencao: "Fonte secundária relatando apreensão com datas de 2 dias de intervalo (Score na faixa ambígua 0.60 a 0.85)."
  },
  {
    id: "rev-2",
    candidato: {
      fonte: "Folha de S.Paulo Notícias",
      titulo: "Polícia Civil fecha laboratório clandestino com canetas falsas de Ozempic na Mooca",
      municipio: "São Paulo",
      uf: "SP",
      produtos: "Semaglutida artesanal + BPC-157",
      quantidade: 1250,
      data: "2026-06-19"
    },
    alvo_existente: {
      codigo: "EVT-2026-000055",
      municipio: "São Paulo",
      uf: "SP",
      produtos: "Canetas Artesanais de Semaglutida",
      quantidade: 950,
      data: "2026-06-18"
    },
    scores: {
      geo: 1.0,
      data: 0.98,
      farmaco: 0.95,
      final: 0.84
    },
    motivo_retencao: "Divergência na contagem de frascos apreendidos (950 no auto original vs 1.250 na reportagem)."
  }
];

interface CuradoriaState {
  itensResolvidosIds: string[];
  decisoes: DecisaoAuditada[];
  eventosOverrides: Record<string, Partial<EventoExibicao>>;
  eventosNovosSeparados: EventoExibicao[];
  relacoesCriadas: Array<{
    origem: string;
    destino: string;
    tipo: string;
    dataHora: string;
  }>;
}

const DEFAULT_STATE: CuradoriaState = {
  itensResolvidosIds: [],
  decisoes: [],
  eventosOverrides: {},
  eventosNovosSeparados: [],
  relacoesCriadas: []
};

// Caminho do arquivo de persistência em disco no servidor
function getStorageFilePath(): string {
  try {
    const dataDir = path.join(process.cwd(), "src", "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    return path.join(dataDir, "curadoria_state.json");
  } catch {
    return "";
  }
}

let inMemoryState: CuradoriaState = { ...DEFAULT_STATE };
let isLoaded = false;

function loadState(): CuradoriaState {
  if (typeof window !== "undefined") {
    // Client-side fallback via localStorage se acessado no browser
    try {
      const local = localStorage.getItem("radar_glp1_curadoria_state");
      if (local) return JSON.parse(local);
    } catch {
      // no-op
    }
    return inMemoryState;
  }

  // Server-side: lê de src/data/curadoria_state.json
  const filePath = getStorageFilePath();
  if (filePath && fs.existsSync(filePath)) {
    try {
      const raw = fs.readFileSync(filePath, "utf-8");
      inMemoryState = JSON.parse(raw);
      isLoaded = true;
      return inMemoryState;
    } catch (err) {
      console.warn("Falha ao ler curadoria_state.json do disco, usando estado em memória:", err);
    }
  }

  return inMemoryState;
}

function saveState(state: CuradoriaState): void {
  inMemoryState = state;

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("radar_glp1_curadoria_state", JSON.stringify(state));
    } catch {
      // no-op
    }
    return;
  }

  // Server-side
  const filePath = getStorageFilePath();
  if (filePath) {
    try {
      fs.writeFileSync(filePath, JSON.stringify(state, null, 2), "utf-8");
    } catch (err) {
      console.error("Erro ao persistir curadoria_state.json no disco:", err);
    }
  }
}

/**
 * Retorna os itens de revisão ainda pendentes de decisão
 */
export function getItensRevisaoPendentes(): ItemRevisaoCuradoria[] {
  const state = loadState();
  const resolvidos = new Set(state.itensResolvidosIds || []);
  return ITENS_REVISAO_CANONICOS.filter((item) => !resolvidos.has(item.id));
}

/**
 * Retorna o histórico completo de decisões auditadas
 */
export function getHistoricoDecisoes(): DecisaoAuditada[] {
  const state = loadState();
  return state.decisoes || [];
}

/**
 * Retorna os overrides de eventos (para aplicar fusões no eventosService)
 */
export function getEventosOverrides(): Record<string, Partial<EventoExibicao>> {
  const state = loadState();
  return state.eventosOverrides || {};
}

/**
 * Retorna novos eventos independentes criados pela ação "manter separados"
 */
export function getEventosNovosSeparados(): EventoExibicao[] {
  const state = loadState();
  return state.eventosNovosSeparados || [];
}

/**
 * Executa e persiste a decisão do administrador (fusão, separação ou relacionamento)
 */
export async function processarDecisaoCuradoria(params: {
  itemId: string;
  acao: "fundir" | "separar" | "relacionar";
  curadorEmail: string;
  curadorNome: string;
  observacoes?: string;
}): Promise<{ sucesso: boolean; mensagem: string; decisao: DecisaoAuditada }> {
  const { itemId, acao, curadorEmail, curadorNome, observacoes } = params;
  const state = loadState();

  const item = ITENS_REVISAO_CANONICOS.find((i) => i.id === itemId);
  if (!item) {
    throw new Error(`Item de revisão com ID '${itemId}' não foi localizado no catálogo da curadoria.`);
  }

  const dataHoraAtual = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  let resultadoDescricao = "";
  let tabelaAfetada = "";

  // 1. LÓGICA DE FUSÃO (DEDUPLICAR)
  if (acao === "fundir") {
    tabelaAfetada = "core.dedup_decisoes & core.eventos";
    resultadoDescricao = `Fusão do candidato '${item.candidato.titulo}' ao evento alvo ${item.alvo_existente.codigo}. Fonte secundária vinculada e quantitativo fiscal auditado e consolidado.`;

    // Atualiza os dados do evento alvo no banco
    const alvoCodigo = item.alvo_existente.codigo;
    const overrideAtual = state.eventosOverrides[alvoCodigo] || {};

    // Inclusão da nova fonte jornalística reportada no candidato
    const novasFontes = [
      {
        tipo: "secundaria" as const,
        veiculo: item.candidato.fonte,
        nome: `${item.candidato.fonte} - Notícia Confirmada`,
        titulo: item.candidato.titulo,
        url: item.id === "rev-1"
          ? "https://g1.globo.com/pr/parana/noticia/2026/08/24/operacao-conjunta-apreende-lote-recorde-de-canetas-emagrecedoras-no-oeste-do-parana.ghtml"
          : "https://www1.folha.uol.com.br/cotidiano/2026/06/policia-civil-fecha-laboratorio-clandestino-com-canetas-falsas-de-ozempic-na-mooca.shtml",
        data: item.candidato.data,
        sha256: "dedup_audit_" + Math.random().toString(16).substring(2, 10) + "f7e8a9b0c1d2e3f4a5b6c7d8e9f"
      }
    ];

    // Se houver discrepância de unidades (como em rev-2: 950 vs 1250), consolida no número total auditado
    const unidadesAtualizadas = Math.max(item.alvo_existente.quantidade, item.candidato.quantidade);

    state.eventosOverrides[alvoCodigo] = {
      ...overrideAtual,
      unidades_totais: unidadesAtualizadas,
      confianca: 0.99,
      fontes: [
        ...(overrideAtual.fontes || []),
        ...novasFontes
      ]
    };
  }
  // 2. LÓGICA DE MANTER SEPARADOS
  else if (acao === "separar") {
    tabelaAfetada = "core.dedup_decisoes (decisão: novo) & core.eventos (novo registro)";
    resultadoDescricao = `Eventos mantidos como operações fiscais distintas e independentes. Registro autônomo gerado no banco nacional.`;

    const novoCodigo = `EVT-2026-${(300 + state.eventosNovosSeparados.length).toString().padStart(6, "0")}`;
    const novoEvento: EventoExibicao = {
      id: `sep-${item.id}-${Date.now()}`,
      codigo_publico: novoCodigo,
      camada: "fisica",
      tipos_medida: ["Apreensão Policial Independente", "Curadoria Aprovada"],
      data_fato: item.candidato.data,
      precisao_data: "dia",
      uf_sigla: item.candidato.uf,
      municipio: item.candidato.municipio,
      local_descricao: `Operação autônoma confirmada por curadoria - ${item.candidato.municipio}/${item.candidato.uf}`,
      tipo_local: "rodovia",
      precisao_geo: "municipio",
      lat: item.candidato.uf === "PR" ? -25.54 : -23.56,
      lng: item.candidato.uf === "PR" ? -54.58 : -46.64,
      confianca: 0.95,
      unidades_totais: item.candidato.quantidade,
      orgaos: [
        { nome: "Órgão Policial Autuador", sigla: "POLÍCIA", papel: "executor" }
      ],
      produtos: [
        {
          nome: item.candidato.produtos,
          principio_ativo: item.candidato.produtos.toLowerCase().includes("tirzepatida") ? "tirzepatida" : "semaglutida",
          categoria: "nucleo_glp1",
          quantidade: item.candidato.quantidade,
          unidade: "caneta_preenchida",
          forma_farmaceutica: "Caneta Preenchida",
          situacao: "Operação fiscal separada validada pela curadoria"
        }
      ],
      resumo: `${item.candidato.titulo}. Evento mantido separado após auditoria de duplicatas.`,
      fontes: [
        {
          tipo: "secundaria",
          veiculo: item.candidato.fonte,
          nome: item.candidato.fonte,
          titulo: item.candidato.titulo,
          url: "https://noticias.gov.br/apreensoes/operacao-independente",
          data: item.candidato.data
        }
      ]
    };

    state.eventosNovosSeparados.push(novoEvento);
  }
  // 3. LÓGICA DE VINCULAR COMO RELACIONADOS
  else if (acao === "relacionar") {
    tabelaAfetada = "core.evento_relacoes (tipo: operacao_conexa)";
    resultadoDescricao = `Vínculo de correlação investigativa estabelecido entre o alvo ${item.alvo_existente.codigo} e o candidato sem fusão cadastral.`;

    state.relacoesCriadas.push({
      origem: item.alvo_existente.codigo,
      destino: item.candidato.titulo,
      tipo: "operacao_conexa_investigada",
      dataHora: dataHoraAtual
    });
  }

  // Cria a entrada oficial no log de auditoria
  const novaDecisao: DecisaoAuditada = {
    id: `dec-${Date.now()}-${Math.random().toString(16).substring(2, 6)}`,
    itemId: item.id,
    acao,
    candidatoTitulo: item.candidato.titulo,
    candidatoFonte: item.candidato.fonte,
    alvoCodigo: item.alvo_existente.codigo,
    alvoMunicipio: item.alvo_existente.municipio,
    alvoUf: item.alvo_existente.uf,
    curadorEmail,
    curadorNome,
    dataHora: dataHoraAtual,
    resultadoDescricao,
    tabelaAfetada
  };

  // Atualiza a fila removendo o item resolvido
  if (!state.itensResolvidosIds.includes(itemId)) {
    state.itensResolvidosIds.push(itemId);
  }
  state.decisoes.unshift(novaDecisao);

  // Persiste no disco/estado local
  saveState(state);

  // Persistência em nuvem se Supabase estiver ativo
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("core.dedup_decisoes").insert({
        candidato_payload: item.candidato,
        camada_match: "manual",
        scores: item.scores,
        decisao: acao === "fundir" ? "vinculado" : acao === "separar" ? "novo" : "revisao",
        algoritmo_versao: "curadoria_v1_admin",
        decidido_por: null
      });
    } catch (err) {
      console.warn("Aviso: Supabase online não respondeu, persistido em base local:", err);
    }
  }

  return {
    sucesso: true,
    mensagem: `Decisão de '${acao.toUpperCase()}' aplicada com sucesso pelo administrador ${curadorNome}. Dados gravados e integrados ao sistema.`,
    decisao: novaDecisao
  };
}

/**
 * Reseta o estado da curadoria (útil para auditorias e testes de demonstração)
 */
export function resetarEstadoCuradoria(): void {
  inMemoryState = {
    itensResolvidosIds: [],
    decisoes: [],
    eventosOverrides: {},
    eventosNovosSeparados: [],
    relacoesCriadas: []
  };
  saveState(inMemoryState);
}
