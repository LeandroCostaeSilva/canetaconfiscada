import { NextResponse } from "next/server";
import { getEventos, gerarGeoJSONEventos } from "@/lib/eventosService";

export async function GET() {
  try {
    const eventos = await getEventos();
    const geojson = gerarGeoJSONEventos(eventos);

    return NextResponse.json(geojson, {
      status: 200,
      headers: {
        "Content-Type": "application/geo+json; charset=utf-8",
        "Content-Disposition": `attachment; filename="radar-glp1-eventos-${new Date().toISOString().slice(0, 10)}.geojson"`,
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error("Erro ao gerar exportação GeoJSON:", error);
    return NextResponse.json({ erro: "Falha ao gerar GeoJSON" }, { status: 500 });
  }
}
