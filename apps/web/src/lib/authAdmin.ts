import crypto from "crypto";

export interface PerfilAdminInfo {
  email: string;
  nome: string;
  cargo: string;
  autenticadoEm: string;
}

/**
 * Calcula o hash criptográfico SHA-256 de uma sequência de texto (senha).
 */
export function calcularHashSha256(texto: string): string {
  return crypto.createHash("sha256").update(texto || "").digest("hex");
}

/**
 * Validação de credenciais do administrador em tempo constante (Timing-Safe)
 * utilizando o hash SHA-256 armazenado estritamente em variáveis de ambiente no servidor.
 */
export function validarCredenciaisAdmin(
  loginCandidato?: string | null,
  senhaCandidata?: string | null
): boolean {
  if (!loginCandidato || !senhaCandidata) {
    return false;
  }

  const loginEsperado = (process.env.ADMIN_LOGIN || "").trim().toLowerCase();
  const hashEsperado = (process.env.ADMIN_PASSWORD_HASH_SHA256 || "").trim().toLowerCase();

  if (!loginEsperado || !hashEsperado) {
    console.error("ERRO DE SEGURANÇA: ADMIN_LOGIN ou ADMIN_PASSWORD_HASH_SHA256 não configurados no servidor.");
    return false;
  }

  const loginLimpo = loginCandidato.trim().toLowerCase();
  if (loginLimpo !== loginEsperado) {
    return false;
  }

  // Calcula o hash SHA-256 da senha enviada
  const hashCandidato = calcularHashSha256(senhaCandidata);

  try {
    const bufferCandidato = Buffer.from(hashCandidato, "hex");
    const bufferEsperado = Buffer.from(hashEsperado, "hex");

    // Ambos os hashes SHA-256 devem ter 32 bytes (64 caracteres hex)
    if (bufferCandidato.length !== 32 || bufferEsperado.length !== 32) {
      return false;
    }

    // Comparação em tempo constante para prevenir ataques de canal lateral / timing attacks
    return crypto.timingSafeEqual(bufferCandidato, bufferEsperado);
  } catch (err) {
    console.error("Erro durante verificação criptográfica:", err);
    return false;
  }
}

/**
 * Retorna os dados oficiais do perfil autenticado do administrador
 */
export function obterPerfilAdminOficial(): PerfilAdminInfo {
  return {
    email: (process.env.ADMIN_LOGIN || "admin@radar-glp1.gov.br").trim().toLowerCase(),
    nome: "Leandro Viana",
    cargo: "Administrador / Curador-Chefe",
    autenticadoEm: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  };
}
