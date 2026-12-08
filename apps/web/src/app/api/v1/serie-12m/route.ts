import { NextResponse } from "next/server";
import { getSerieHistorica } from "@/lib/eventosService";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const serie = await getSerieHistorica();
    return NextResponse.json(serie, {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      },
    });
  } catch (error) {
    console.error("Erro na rota /api/v1/serie-12m:", error);
    return NextResponse.json(
      { erro: "Falha ao recuperar série histórica de apreensões" },
      { status: 500 }
    );
  }
}
