import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { execFile } from "child_process";
import { promisify } from "util";
import { validarCredenciaisAdmin } from "@/lib/authAdmin";

const execFileAsync = promisify(execFile);

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { login, senha } = body;

    // Lógica Criptográfica de Autorização com SHA-256 no Servidor
    const credenciaisValidas = validarCredenciaisAdmin(login, senha);

    if (!credenciaisValidas) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "Acesso negado: Login ou senha de administrador incorretos. Geração de relatório não autorizada."
        },
        { status: 401 }
      );
    }

    // Caminhos para execução do script Python
    const repoDir = fs.existsSync(path.join(process.cwd(), "src"))
      ? path.resolve(process.cwd(), "..", "..")
      : process.cwd();

    // Determina caminho do script e do arquivo destino
    let scriptPath = path.join(repoDir, "pipeline", "reports", "relatorio_inteligencia_pdf.py");
    if (!fs.existsSync(scriptPath)) {
      scriptPath = path.resolve("pipeline/reports/relatorio_inteligencia_pdf.py");
    }

    const publicDir = path.join(process.cwd(), "public", "relatorios");
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    const pdfPath = path.join(publicDir, "Radar_GLP1_Relatorio_Inteligencia_Nacional.pdf");

    // Executa a geração do relatório via Python + DeepSeek usando variáveis seguras do servidor
    const apiKey = process.env.DEEPSEEK_API_KEY || "";
    if (!apiKey) {
      return NextResponse.json(
        { sucesso: false, erro: "Chave DEEPSEEK_API_KEY não configurada no servidor." },
        { status: 500 }
      );
    }

    try {
      await execFileAsync("python", [scriptPath, pdfPath], {
        timeout: 90000,
        env: {
          ...process.env,
          DEEPSEEK_API_KEY: apiKey
        }
      });
    } catch (execErr) {
      console.warn("Aviso na chamada python do relatório:", execErr);
    }

    if (!fs.existsSync(pdfPath)) {
      return NextResponse.json(
        { sucesso: false, erro: "Falha ao compilar o arquivo PDF do relatório." },
        { status: 500 }
      );
    }

    const fileBuffer = fs.readFileSync(pdfPath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Radar_GLP1_Relatorio_Inteligencia_Nacional.pdf"',
        "Content-Length": fileBuffer.length.toString(),
        "Cache-Control": "no-store, max-age=0"
      }
    });
  } catch (error: any) {
    console.error("Erro na rota POST /api/v1/exportacao/pdf:", error);
    return NextResponse.json(
      { sucesso: false, erro: error.message || "Erro interno ao gerar relatório." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const login = searchParams.get("login") || "";
  const senha = searchParams.get("senha") || "";

  // Validação estrita de credenciais
  if (!validarCredenciaisAdmin(login, senha)) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: "Acesso negado: Credenciais inválidas para o administrador. Por segurança, utilize a requisição POST."
      },
      { status: 401 }
    );
  }

  const pdfPath = path.join(process.cwd(), "public", "relatorios", "Radar_GLP1_Relatorio_Inteligencia_Nacional.pdf");
  if (fs.existsSync(pdfPath)) {
    const fileBuffer = fs.readFileSync(pdfPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Radar_GLP1_Relatorio_Inteligencia_Nacional.pdf"',
        "Content-Length": fileBuffer.length.toString(),
        "Cache-Control": "no-store, max-age=0"
      }
    });
  }

  return NextResponse.json(
    { sucesso: false, erro: "Relatório não gerado. Utilize o formulário para emitir." },
    { status: 404 }
  );
}
