import { NextResponse } from "next/server";
import { getEventos } from "@/lib/eventosService";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const camada = searchParams.get("camada") || undefined;
  const uf = searchParams.get("uf") || undefined;
  const categoria = searchParams.get("categoria") || undefined;
  const busca = searchParams.get("busca") || undefined;

  try {
    const filtrados = await getEventos({ camada, uf, categoria, busca });

    return NextResponse.json(
      {
        sucesso: true,
        total: filtrados.length,
        janela: "ultimos_12_meses",
        data_consulta: new Date().toISOString(),
        eventos: filtrados,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
  } catch (error) {
    console.error("Erro na rota /api/v1/eventos:", error);
    return NextResponse.json(
      {
        sucesso: false,
        erro: "Falha ao recuperar eventos de fiscalização",
      },
      { status: 500 }
    );
  }
}
