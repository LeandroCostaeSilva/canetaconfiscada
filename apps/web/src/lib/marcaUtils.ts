/**
 * Utilitários para tratamento e exibição de marcas registradas regulares na ANVISA
 * que são alvo de apreensões de lotes falsificados, contrabandeados ou clandestinos.
 * 
 * Regra: Marcas regulares (Ozempic, Wegovy, Rybelsus, Mounjaro, Saxenda, Victoza)
 * devem SEMPRE ter atrelada a designação de 'lotes falsificados' para evitar
 * qualquer ambiguidade ou interpretação errônea.
 */

export interface InfoMarcaRegular {
  chave: string;
  nomeOficial: string;
  fabricantePrincipal?: string;
  principioAtivo: string;
  registroAnvisaRegular: true;
}

export const MARCAS_REGULARES_ANVISA: Record<string, InfoMarcaRegular> = {
  ozempic: {
    chave: "ozempic",
    nomeOficial: "Ozempic®",
    fabricantePrincipal: "Novo Nordisk",
    principioAtivo: "Semaglutida",
    registroAnvisaRegular: true,
  },
  wegovy: {
    chave: "wegovy",
    nomeOficial: "Wegovy®",
    fabricantePrincipal: "Novo Nordisk",
    principioAtivo: "Semaglutida",
    registroAnvisaRegular: true,
  },
  rybelsus: {
    chave: "rybelsus",
    nomeOficial: "Rybelsus®",
    fabricantePrincipal: "Novo Nordisk",
    principioAtivo: "Semaglutida",
    registroAnvisaRegular: true,
  },
  mounjaro: {
    chave: "mounjaro",
    nomeOficial: "Mounjaro®",
    fabricantePrincipal: "Eli Lilly",
    principioAtivo: "Tirzepatida",
    registroAnvisaRegular: true,
  },
  monjauro: {
    chave: "mounjaro",
    nomeOficial: "Mounjaro®",
    fabricantePrincipal: "Eli Lilly",
    principioAtivo: "Tirzepatida",
    registroAnvisaRegular: true,
  },
  saxenda: {
    chave: "saxenda",
    nomeOficial: "Saxenda®",
    fabricantePrincipal: "Novo Nordisk",
    principioAtivo: "Liraglutida",
    registroAnvisaRegular: true,
  },
  victoza: {
    chave: "victoza",
    nomeOficial: "Victoza®",
    fabricantePrincipal: "Novo Nordisk",
    principioAtivo: "Liraglutida",
    registroAnvisaRegular: true,
  },
};

const REGEX_MARCAS_REGULARES = /\b(ozempic|wegovy|rybelsus|mounjaro|monjauro|saxenda|victoza)\b/i;

/**
 * Verifica se um texto cita alguma das marcas comerciais com registro regular na ANVISA
 */
export function isMarcaRegularAnvisa(texto?: string): boolean {
  if (!texto) return false;
  return REGEX_MARCAS_REGULARES.test(texto);
}

/**
 * Retorna as marcas regulares identificadas em uma string
 */
export function obterMarcasRegularesDetectadas(texto?: string): InfoMarcaRegular[] {
  if (!texto) return [];
  const encontrados: InfoMarcaRegular[] = [];
  const chavesUnicas = new Set<string>();

  for (const [termo, info] of Object.entries(MARCAS_REGULARES_ANVISA)) {
    const regex = new RegExp(`\\b${termo}\\b`, "i");
    if (regex.test(texto) && !chavesUnicas.has(info.chave)) {
      chavesUnicas.add(info.chave);
      encontrados.push(info);
    }
  }

  return encontrados;
}

/**
 * Formata o nome de exibição de uma marca regular garantindo que o termo
 * 'Lote Falsificado' esteja sempre atrelado.
 */
export function formatarMarcaComRessalva(marca?: string): string {
  if (!marca) return "";
  
  if (!isMarcaRegularAnvisa(marca)) {
    return marca;
  }

  // Se já contém expressamente o termo "lote falsificado" ou "lotes falsificados"
  if (/lotes?\s+falsificados?/i.test(marca)) {
    return marca;
  }

  // Se contém "falsificado" ou "falso", padronizar para "Lote Falsificado"
  if (/falsificad|falso/i.test(marca)) {
    return marca.replace(/falsificad[oa]s?|fals[oa]s?/gi, "Lote Falsificado");
  }

  // Caso seja apenas o nome da marca (ex: "Ozempic", "Mounjaro"), atrelar expressamente
  return `${marca} (Lote Falsificado)`;
}

/**
 * Retorna o texto padronizado de ressalva legal e sanitária
 */
export const AVISO_LEGAL_MARCAS_REGULARES = 
  "Aviso Regulatório: Marcas como Ozempic®, Wegovy®, Rybelsus®, Mounjaro®, Saxenda® e Victoza® são produtos devidamente registrados e regulares perante a ANVISA. As ocorrências registradas neste painel referem-se estritamente a lotes falsificados, contrabandeados ou clandestinos apreendidos pelas autoridades públicas.";
