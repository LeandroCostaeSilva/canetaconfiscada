import { NextResponse } from "next/server";
import {
  getItensRevisaoPendentes,
  getHistoricoDecisoes,
  processarDecisaoCuradoria,
  resetarEstadoCuradoria
} from "@/lib/curadoriaService";
import { validarCredenciaisAdmin } from "@/lib/authAdmin";

export async function GET() {
  try {
    const itens = getItensRevisaoPendentes();
    const decisoes = getHistoricoDecisoes();

    return NextResponse.json(
      {
        sucesso: true,
        itens,
        totalPendentes: itens.length,
        decisoes,
        data_consulta: new Date().toISOString()
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, max-age=0"
        }
      }
    );
  } catch (error) {
    console.error("Erro no GET /api/v1/curadoria:", error);
    return NextResponse.json(
      { sucesso: false, erro: "Falha ao carregar fila de curadoria" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { itemId, acao, login, senha, observacoes, reset } = body;

    // Ação especial de Reset da fila para testes de demonstração (também requer autenticação)
    if (reset) {
      if (!validarCredenciaisAdmin(login, senha)) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: "Acesso negado: Credenciais inválidas para reset da fila de curadoria."
          },
          { status: 401 }
        );
      }

      resetarEstadoCuradoria();
      return NextResponse.json({
        sucesso: true,
        mensagem: "Fila de curadoria e histórico de decisões restaurados para o padrão com sucesso.",
        itens: getItensRevisaoPendentes()
      });
    }

    // Validação estrita de credenciais do Administrador via Hash SHA-256 no servidor
    const credenciaisValidas = validarCredenciaisAdmin(login, senha);

    if (!credenciaisValidas) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "Acesso negado: Credenciais inválidas para o administrador. Ação rejeitada pelo sistema de segurança."
        },
        { status: 401 }
      );
    }

    if (!itemId || !acao || !["fundir", "separar", "relacionar"].includes(acao)) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "Parâmetros inválidos: itemId e acao ('fundir', 'separar', 'relacionar') são obrigatórios."
        },
        { status: 400 }
      );
    }

    // Executa e persiste a decisão com trilha de auditoria
    const emailLimpo = (login || "").trim().toLowerCase();
    const resultado = await processarDecisaoCuradoria({
      itemId,
      acao,
      curadorEmail: emailLimpo,
      curadorNome: "Leandro Viana",
      observacoes
    });

    const itensRestantes = getItensRevisaoPendentes();

    return NextResponse.json(
      {
        sucesso: true,
        mensagem: resultado.mensagem,
        decisao: resultado.decisao,
        itensPendentes: itensRestantes,
        totalPendentes: itensRestantes.length
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Erro no POST /api/v1/curadoria:", error);
    return NextResponse.json(
      {
        sucesso: false,
        erro: error.message || "Erro interno ao processar e persistir decisão de curadoria."
      },
      { status: 500 }
    );
  }
}
