"use client";

import React, { useState } from "react";
import {
  FileText,
  Lock,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  X,
  Fingerprint,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Download
} from "lucide-react";

interface RelatorioPdfModalProps {
  triggerClassName?: string;
}

export default function RelatorioPdfModal({ triggerClassName }: RelatorioPdfModalProps = {}) {
  const [modalAberto, setModalAberto] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [senhaInput, setSenhaInput] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erroAuth, setErroAuth] = useState<string | null>(null);
  const [gerando, setGerando] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);

  const handleAbrirModal = () => {
    setLoginInput("");
    setSenhaInput("");
    setErroAuth(null);
    setModalAberto(true);
  };

  const handleFecharModal = () => {
    if (gerando) return;
    setModalAberto(false);
    setLoginInput("");
    setSenhaInput("");
    setErroAuth(null);
  };

  const handleGerarRelatorioComAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroAuth(null);

    const emailDigitado = loginInput.trim().toLowerCase();
    const senhaDigitada = senhaInput;

    if (!emailDigitado || !senhaDigitada) {
      setErroAuth("Informe o e-mail e a senha do administrador.");
      return;
    }

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

    if (isStatic) {
      setErroAuth("A geração dinâmica do relatório PDF via Python/ReportLab e DeepSeek AI requer execução com servidor backend (Node.js + Python). Na versão estática do GitHub Pages, utilize o mapa interativo, o gráfico de 12 meses e a exportação CSV.");
      return;
    }

    // Aciona a validação segura via hash SHA-256 no servidor e emite o PDF
    setGerando(true);

    try {
      const response = await fetch(`${basePath}/api/v1/exportacao/pdf`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login: emailDigitado,
          senha: senhaDigitada
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        setErroAuth(errorData.erro || "Falha ao gerar relatório analítico no servidor.");
        setGerando(false);
        return;
      }

      // Converte a resposta em arquivo binário para download imediato
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Radar_GLP1_Relatorio_Inteligencia_Nacional.pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setMensagemSucesso("Relatório de inteligência emitido e baixado com sucesso pelo Observatório de dados abertos da plataforma canetaconfiscada.com.br!");
      setTimeout(() => setMensagemSucesso(null), 6000);

      setModalAberto(false);
      setLoginInput("");
      setSenhaInput("");
    } catch (err: any) {
      setErroAuth("Erro de rede ao conectar com o serviço de emissão: " + (err.message || ""));
    } finally {
      setGerando(false);
    }
  };

  return (
    <>
      {/* Botão que substitui o antigo 'GeoJSON' */}
      <button
        onClick={handleAbrirModal}
        className={
          triggerClassName ||
          "flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-sky-950 to-indigo-950 hover:from-sky-900 hover:to-indigo-900 border border-sky-800/80 text-sky-200 hover:text-white text-xs font-semibold rounded-xl transition-all shadow-sm cursor-pointer"
        }
        title="Gerar relatório analítico de inteligência em PDF (Requer autorização de administrador)"
      >
        <FileText className="w-3.5 h-3.5 text-sky-400" />
        <span>Gerar relatório PDF</span>
      </button>

      {/* Notificação Toast Flutuante de Emissão */}
      {mensagemSucesso && (
        <div className="fixed top-20 right-6 z-50 p-4 bg-emerald-950/95 border border-emerald-800 text-emerald-300 text-xs rounded-2xl shadow-2xl flex items-center gap-2.5 animate-fade-in backdrop-blur-md">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
          <div>
            <div className="font-bold text-white">Download Iniciado com Sucesso</div>
            <div className="text-[11px] text-emerald-300/90">{mensagemSucesso}</div>
          </div>
        </div>
      )}

      {/* Modal de Autenticação para Emissão do Relatório PDF */}
      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-5 relative">
            {/* Fechar */}
            <button
              onClick={handleFecharModal}
              disabled={gerando}
              className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Cabeçalho do Modal */}
            <div className="flex items-start gap-3">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`}
                alt="Caneta Confiscada"
                className="w-10 h-10 rounded-xl shadow-md border border-sky-400/30 shrink-0"
              />
              <div className="space-y-0.5">
                <span className="text-[10px] font-black uppercase text-sky-400 font-mono tracking-wider">
                  Caneta Confiscada
                </span>
                <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                  <span>Autenticação de Administrador</span>
                </h3>
                <p className="text-xs text-slate-400">
                  A emissão do relatório oficial do <strong>Radar GLP-1 e peptídeos sintéticos irregulares no Brasil</strong> com análise preditiva <strong className="text-sky-400">DeepSeek AI</strong> requer autorização de administrador.
                </p>
              </div>
            </div>

            {/* Badge Explicativo do Documento */}
            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl space-y-1 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Documento Solicitado:</span>
                <span className="font-semibold text-sky-400 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Relatório de Inteligência Nacional</span>
                </span>
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span>Inclui curva de 12 meses, fontes auditadas e síntese DeepSeek.</span>
              </div>
            </div>

            {/* Alerta de Erro Condicional */}
            {erroAuth && (
              <div className="p-3 bg-rose-950/90 border border-rose-800 text-rose-300 text-xs rounded-xl flex items-center gap-2.5 animate-fade-in shadow-lg">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span className="leading-snug">{erroAuth}</span>
              </div>
            )}

            {/* Formulário de Login e Senha */}
            <form onSubmit={handleGerarRelatorioComAuth} className="space-y-4">
              {/* Campo Login */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  <span>Login / E-mail do Administrador</span>
                </label>
                <input
                  type="email"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="Digite o e-mail de acesso"
                  autoComplete="off"
                  required
                  autoFocus
                  disabled={gerando}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-xl text-xs text-white placeholder:text-slate-600 focus:outline-none transition-colors disabled:opacity-50"
                />
              </div>

              {/* Campo Senha */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  <span>Senha de Segurança</span>
                </label>
                <div className="relative">
                  <input
                    type={mostrarSenha ? "text" : "password"}
                    value={senhaInput}
                    onChange={(e) => setSenhaInput(e.target.value)}
                    placeholder="Digite a senha autorizada"
                    required
                    disabled={gerando}
                    className="w-full pl-3.5 pr-10 py-2.5 bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-xl text-xs text-white placeholder:text-slate-600 focus:outline-none transition-colors font-mono disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 p-1 transition-colors cursor-pointer"
                    title={mostrarSenha ? "Ocultar senha" : "Ver senha"}
                  >
                    {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleFecharModal}
                  disabled={gerando}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 rounded-xl text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={gerando}
                  className="px-5 py-2 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-sky-950/50 flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  {gerando ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Processando com DeepSeek AI...</span>
                    </>
                  ) : (
                    <>
                      <Fingerprint className="w-4 h-4" />
                      <span>Autorizar e Gerar Relatório</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
