"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  X,
  Search,
  ExternalLink,
  ShieldAlert,
  FileText,
  AlertOctagon,
  Scale,
  Ban,
  CheckCircle2,
} from "lucide-react";
import {
  MARCAS_PARAGUAIAS_OFICIAIS,
  LINK_ANVISALEGIS_OFICIAL,
  MarcaParaguaia,
} from "@/lib/canetasParaguaiasData";

interface CanetasParaguaiasModalProps {
  triggerClassName?: string;
}

export default function CanetasParaguaiasModal({ triggerClassName }: CanetasParaguaiasModalProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState<string>("todos");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fechar no Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const marcasFiltradas = MARCAS_PARAGUAIAS_OFICIAIS.filter((item) => {
    const termoBusca = busca.toLowerCase().trim();
    const matchBusca =
      !termoBusca ||
      item.marca.toLowerCase().includes(termoBusca) ||
      item.variacoes.some((v) => v.toLowerCase().includes(termoBusca)) ||
      item.principioAlegado.toLowerCase().includes(termoBusca) ||
      item.resolucaoRE.toLowerCase().includes(termoBusca) ||
      item.acaoFiscal.toLowerCase().includes(termoBusca) ||
      item.detalhes.toLowerCase().includes(termoBusca);

    const matchStatus =
      filtroStatus === "todos" || item.status === filtroStatus;

    return matchBusca && matchStatus;
  });

  const modalConteudo = isOpen && (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b0e14] border border-rose-900/50 rounded-2xl sm:rounded-3xl w-full max-w-6xl max-h-[94dvh] shadow-2xl shadow-rose-950/40 flex flex-col overflow-hidden relative">
        {/* Topo do Modal */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 border-b border-rose-950/80 bg-gradient-to-r from-rose-950/60 via-slate-950 to-slate-950 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0 shadow-md">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-rose-400 font-mono">
                  Caneta Confiscada
                </span>
                <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 bg-rose-950/80 text-rose-300 border border-rose-800/80 rounded-full flex items-center gap-1">
                  <Ban className="w-2.5 h-2.5 text-rose-400" />
                  Alerta Sanitário & Fiscal
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 mt-0.5">
                <span>Canetas Paraguaias & Ações de Fiscalização da ANVISA</span>
              </h2>
              <p className="text-xs text-slate-400 hidden sm:block">
                Sistematização de marcas irregulares (Tirzepatida / Semaglutida) e respectivas Resoluções-RE publicadas no DOU
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-colors border border-transparent hover:border-slate-700"
            title="Fechar (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Banner Informativo + Link AnvisaLegis */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 bg-slate-900/60 border-b border-slate-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 shrink-0">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 shrink-0 mt-0.5">
              <Scale className="w-4 h-4" />
            </div>
            <div className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              <span className="font-semibold text-white">Base Regulatória Oficial:</span> Todas as marcas listadas abaixo <strong>não possuem registro sanitário</strong> na ANVISA. A agência determinou a apreensão e a proibição expressa de importação, comercialização, propaganda e uso no território nacional.
            </div>
          </div>

          <a
            href={LINK_ANVISALEGIS_OFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg shadow-sky-950/40 border border-sky-400/30 transition-all shrink-0 group"
            title="Acessar o AnvisaLegis na íntegra"
          >
            <FileText className="w-3.5 h-3.5 text-sky-200 group-hover:scale-110 transition-transform" />
            <span>Consultar Legislação no AnvisaLegis</span>
            <ExternalLink className="w-3.5 h-3.5 text-sky-200" />
          </a>
        </div>

        {/* Barra de Filtros e Busca */}
        <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-slate-800/60 bg-slate-950/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por marca (T36, Lipoless, Tirzec...), princípio ou RE..."
              className="w-full pl-9 pr-4 py-2 bg-slate-900/90 border border-slate-800 text-slate-200 text-xs rounded-xl focus:outline-none focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/50 transition-all placeholder:text-slate-500"
            />
            {busca && (
              <button
                onClick={() => setBusca("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-slate-500 text-[11px] whitespace-nowrap">Filtrar:</span>
            <button
              onClick={() => setFiltroStatus("todos")}
              className={`px-3 py-1.5 rounded-lg border text-xs whitespace-nowrap transition-colors ${
                filtroStatus === "todos"
                  ? "bg-rose-500/20 text-rose-300 border-rose-500/40 font-semibold"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              Todas as Marcas ({MARCAS_PARAGUAIAS_OFICIAIS.length})
            </button>
            <button
              onClick={() => setFiltroStatus("Apreensão & Proibição Total")}
              className={`px-3 py-1.5 rounded-lg border text-xs whitespace-nowrap transition-colors ${
                filtroStatus === "Apreensão & Proibição Total"
                  ? "bg-rose-500/20 text-rose-300 border-rose-500/40 font-semibold"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              Apreensão Total
            </button>
            <button
              onClick={() => setFiltroStatus("Proibição de Importação & Recolhimento")}
              className={`px-3 py-1.5 rounded-lg border text-xs whitespace-nowrap transition-colors ${
                filtroStatus === "Proibição de Importação & Recolhimento"
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40 font-semibold"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              Importação & Recolhimento
            </button>
          </div>
        </div>

        {/* Tabela de Canetas Paraguaias e Resoluções-RE ANVISA */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-900/30">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
                    <th className="py-3 px-4 w-[18%]">Marca & Variações</th>
                    <th className="py-3 px-3 w-[15%]">Princípio Alegado</th>
                    <th className="py-3 px-3 w-[20%]">Resolução - RE ANVISA</th>
                    <th className="py-3 px-4 w-[27%]">Ação de Fiscalização & Escopo</th>
                    <th className="py-3 px-3 w-[12%]">Procedência</th>
                    <th className="py-3 px-3 w-[8%] text-center">Legislação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  {marcasFiltradas.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500 text-xs">
                        Nenhuma marca localizada para &quot;{busca}&quot;.
                      </td>
                    </tr>
                  ) : (
                    marcasFiltradas.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-800/30 transition-colors group"
                      >
                        {/* Marca */}
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-bold text-white text-sm group-hover:text-rose-300 transition-colors flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                            <span>{item.marca}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {item.variacoes.map((v) => (
                              <span
                                key={v}
                                className="px-1.5 py-0.5 bg-slate-800/90 text-slate-400 rounded text-[10px] font-mono border border-slate-700/60"
                              >
                                {v}
                              </span>
                            ))}
                          </div>
                        </td>

                        {/* Princípio Ativo Declarado */}
                        <td className="py-3.5 px-3 align-top">
                          <span className="inline-block px-2 py-1 bg-sky-950/80 border border-sky-800/80 text-sky-300 rounded-md font-medium text-[11px]">
                            {item.principioAlegado}
                          </span>
                        </td>

                        {/* Resolução-RE */}
                        <td className="py-3.5 px-3 align-top">
                          <div className="font-semibold text-rose-300 flex items-center gap-1">
                            <FileText className="w-3 h-3 text-rose-400 shrink-0" />
                            <span>{item.resolucaoRE}</span>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            Publicação no DOU: <strong className="text-slate-400">{item.dataPublicacao}</strong>
                          </div>
                          <div className="mt-1.5">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider border ${
                                item.status === "Apreensão & Proibição Total"
                                  ? "bg-rose-950/80 text-rose-300 border-rose-800"
                                  : "bg-amber-950/80 text-amber-300 border-amber-800"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                        </td>

                        {/* Ação Fiscal & Detalhes */}
                        <td className="py-3.5 px-4 align-top space-y-1.5">
                          <p className="text-slate-200 text-xs leading-snug">
                            {item.acaoFiscal}
                          </p>
                          <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/60 p-2 rounded-lg border border-slate-800/70">
                            {item.detalhes}
                          </p>
                        </td>

                        {/* Procedência */}
                        <td className="py-3.5 px-3 align-top">
                          <span className="text-xs text-slate-300 font-medium block">
                            {item.procedencia}
                          </span>
                          <span className="text-[10px] text-rose-400/90 font-mono mt-0.5 block">
                            Sem Registro Anvisa
                          </span>
                        </td>

                        {/* Link AnvisaLegis */}
                        <td className="py-3.5 px-3 align-top text-center">
                          <a
                            href={item.linkAnvisaLegis}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center p-2 rounded-xl bg-slate-900 hover:bg-sky-600 text-slate-400 hover:text-white border border-slate-800 hover:border-sky-500 transition-all shadow-sm"
                            title={`Consultar ${item.resolucaoRE} no AnvisaLegis`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Card de Alerta Sanitário e Técnico */}
          <div className="p-4 bg-gradient-to-r from-rose-950/30 to-amber-950/20 border border-rose-900/40 rounded-2xl flex items-start gap-3.5">
            <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-rose-300">
                Aviso de Segurança Pública e Farmacovigilância:
              </p>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                Medicamentos biológicos injetáveis como tirzepatida e semaglutida demandam rigorosa cadeia de frio (2ºC a 8ºC), síntese controlada sob Boas Práticas de Fabricação (BPF) e validação clínica de esterilidade e biodisponibilidade. Produtos de fronteira comercializados sem autorização oferecem sérios riscos de contaminação microbiológica, dosagem adulterada e reações adversas graves.
              </p>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Dados sincronizados com o banco de atos do Diário Oficial da União (DOU) e AnvisaLegis</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={LINK_ANVISALEGIS_OFICIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
            >
              <span>Abrir Sistema AnvisaLegis</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold rounded-xl transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={
          triggerClassName ||
          "flex items-center gap-1.5 px-3 py-1.5 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 hover:border-rose-600/80 text-rose-300 hover:text-white text-xs font-semibold rounded-xl transition-all shadow-sm shadow-rose-950/30 group"
        }
        title="Consultar Resoluções-RE da Anvisa sobre Canetas Paraguaias (T36, Lipoless, Tirzec, etc.)"
      >
        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 group-hover:scale-110 transition-transform" />
        <span>Canetas Paraguaias</span>
        <span className="hidden xl:inline-block px-1.5 py-0.2 bg-rose-900/80 text-rose-200 text-[10px] font-mono rounded border border-rose-700/80 ml-0.5">
          RE Anvisa
        </span>
      </button>

      {mounted && typeof document !== "undefined" && modalConteudo
        ? createPortal(modalConteudo, document.body)
        : null}
    </>
  );
}
