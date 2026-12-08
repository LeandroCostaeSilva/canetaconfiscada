import { NextResponse } from "next/server";
import { validarCredenciaisAdmin, obterPerfilAdminOficial } from "@/lib/authAdmin";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { login, senha } = body;

    const credenciaisValidas = validarCredenciaisAdmin(login, senha);

    if (!credenciaisValidas) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "Acesso negado: Credenciais de administrador inválidas. Ação rejeitada pelo sistema de segurança."
        },
        {
          status: 401,
          headers: {
            "Cache-Control": "no-store, max-age=0"
          }
        }
      );
    }

    const perfil = obterPerfilAdminOficial();

    return NextResponse.json(
      {
        sucesso: true,
        mensagem: "Administrador autenticado com sucesso.",
        perfil
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, max-age=0"
        }
      }
    );
  } catch (error) {
    console.error("Erro interno no POST /api/v1/auth/admin:", error);
    return NextResponse.json(
      { sucesso: false, erro: "Erro de processamento interno de autenticação." },
      { status: 500 }
    );
  }
}
