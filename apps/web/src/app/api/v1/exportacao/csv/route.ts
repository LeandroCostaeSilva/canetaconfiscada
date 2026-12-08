import { NextResponse } from "next/server";
import { getEventos, gerarCSVEventos } from "@/lib/eventosService";

export async function GET() {
  try {
    const eventos = await getEventos();
    const csvContent = gerarCSVEventos(eventos);

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="radar-glp1-eventos-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error("Erro ao gerar exportação CSV:", error);
    return new NextResponse("Erro ao gerar exportação CSV", { status: 500 });
  }
}
