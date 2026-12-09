"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { BookOpen, X, Search, ShieldCheck, ArrowRight, Sparkles, Info, AlertTriangle } from "lucide-react";
import { ITENS_DICIONARIO_OFICIAIS, ItemDicionario } from "@/lib/dicionarioData";
import { isMarcaRegularAnvisa } from "@/lib/marcaUtils";

interface DicionarioModalProps {
  triggerClassName?: string;
}

export default function DicionarioModal({ triggerClassName }: DicionarioModalProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fecha no Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const termosFiltrados = ITENS_DICIONARIO_OFICIAIS.filter((item) => {
    if (!busca.trim()) return true;
    const q = busca.toLowerCase();
    return item.termo.toLowerCase().includes(q) || item.detalhes.toLowerCase().includes(q);
  });

  const termosNucleo = termosFiltrados.filter((t) => t.categoria === "nucleo_glp1");
  const termosFora = termosFiltrados.filter((t) => t.categoria === "peptideo_fora_nucleo");

  const modalConteudo = isOpen && (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#070b14] border border-slate-800 rounded-2xl sm:rounded-3xl w-full max-w-5xl max-h-[94dvh] shadow-2xl flex flex-col overflow-hidden relative">
        {/* Topo do Modal */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 border-b border-slate-800/90 bg-slate-950/80 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3.5">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`}
              alt="Caneta Confiscada"
              className="w-10 h-10 rounded-xl shadow-md border border-sky-400/30 shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-sky-400 font-mono">
                  Caneta Confiscada
                </span>
                <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 bg-sky-950 text-sky-400 border border-sky-800/80 rounded-full">
                  Dicionário Oficial
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 mt-0.5">
                <BookOpen className="w-5 h-5 text-sky-400" />
                <span>Dicionário Terminológico Versionado</span>
              </h2>
              <p className="text-xs text-slate-400 hidden sm:block">
                Taxonomia oficial de substâncias sob monitoramento: Núcleo GLP-1 vs Peptídeos Fora do Núcleo.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-slate-700"
              title="Fechar (Esc)"
              aria-label="Fechar dicionário"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Barra de Busca e Ações Rápidas */}
        <div className="px-6 py-3.5 bg-slate-900/50 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por princípio ativo, marca ou gíria..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-slate-100 rounded-xl focus:outline-none placeholder:text-slate-500"
            />
          </div>

          <Link
            href="/curadoria"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-950/70 hover:bg-sky-900/80 border border-sky-800/70 text-sky-300 hover:text-white text-xs font-semibold rounded-xl transition-all self-end sm:self-auto"
          >
            <span>Painel de Curadoria & Resolução</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Conteúdo com Scroll */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          {/* BANNER REGULATÓRIO INSTITUCIONAL */}
          <div className="p-4 bg-sky-950/40 border border-sky-800/80 rounded-2xl flex items-start gap-3.5 shadow-lg">
            <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <span className="font-bold text-sky-300 block text-xs">
                Aviso Regulatório Obrigatório: Marcas Regulares na ANVISA vs. Lotes Falsificados
              </span>
              <p className="text-slate-300 leading-relaxed text-[11.5px]">
                Marcas como <strong>Mounjaro</strong>, <strong>Victoza</strong>, <strong>Ozempic</strong>, <strong>Wegovy</strong>, <strong>Rybelsus</strong> e <strong>Saxenda</strong> são medicamentos com <strong>registro regular e válido no Brasil perante a ANVISA</strong>.
                As menções e registros de apreensão neste monitor <strong>estão sempre e exclusivamente atreladas a lotes falsificados</strong>, produtos clandestinos, contrabando ou adulteração criminosa, sem qualquer correlação com os produtos autênticos distribuídos pelos titulares legais de registro.
              </p>
            </div>
          </div>

          {/* CARDS DAS DUAS COLUNAS PRINCIPAIS (CONFORME PRINT OFICIAL) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Coluna 1: Núcleo GLP-1 & Análogos Diretos */}
            <div className="bg-[#070d19]/90 border border-sky-950/80 hover:border-sky-800/60 rounded-2xl p-6 shadow-2xl relative transition-all">
              <div className="flex items-center justify-between pb-3 border-b border-sky-950/70">
                <h3 className="text-base font-bold text-sky-400 tracking-tight">
                  Núcleo GLP-1 & Análogos Diretos
                </h3>
                <span className="px-2.5 py-0.5 bg-sky-950/90 text-sky-400 border border-sky-800/80 rounded text-xs font-mono font-medium">
                  nucleo_glp1
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-3 mb-4 leading-relaxed">
                Medicamentos biológicos com registro sanitário no Brasil ou em fase clínica avançada indicados para diabetes tipo 2 e obesidade:
              </p>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Semaglutida</strong>{" "}
                    <span className="text-slate-300">(lotes falsificados de marcas regulares: Ozempic, Wegovy, Rybelsus)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Tirzepatida</strong>{" "}
                    <span className="text-slate-300">(lotes falsificados de marca regular: Mounjaro; marca sem registro no Brasil: Zepbound)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Liraglutida</strong>{" "}
                    <span className="text-slate-300">(lotes falsificados de marcas regulares: Saxenda, Victoza)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Retatrutida / Cagrilintida</strong>{" "}
                    <span className="text-slate-400">(Pesquisa clínica e manipulações ilícitas)</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Coluna 2: Peptídeos Sintéticos Fora do Núcleo */}
            <div className="bg-[#0c0a1f]/90 border border-indigo-950/80 hover:border-indigo-800/60 rounded-2xl p-6 shadow-2xl relative transition-all">
              <div className="flex items-center justify-between pb-3 border-b border-indigo-950/70">
                <h3 className="text-base font-bold text-indigo-400 tracking-tight">
                  Peptídeos Sintéticos Fora do Núcleo
                </h3>
                <span className="px-2.5 py-0.5 bg-indigo-950/90 text-indigo-300 border border-indigo-800/80 rounded text-xs font-mono font-medium">
                  peptideo_fora_nucleo
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-3 mb-4 leading-relaxed">
                Peptídeos frequentemente associados a tráfico e contrabando conjunto em academias, clínicas e remessas internacionais:
              </p>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">BPC-157</strong>{" "}
                    <span className="text-slate-400">(Body Protection Compound 157)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">TB-500</strong>{" "}
                    <span className="text-slate-400">(Thymosin Beta-4 sintético)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Ipamorelin / GHRP-6</strong>{" "}
                    <span className="text-slate-400">(Secretagogos do hormônio do crescimento)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Fragmentos peptídicos injetáveis</strong>{" "}
                    <span className="text-slate-400">de uso humano proibido</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* TABELA COMPARATIVA ESTRUTURADA LINHA A LINHA */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Termos Associados e Detalhamento de Cada Produto</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-mono">
                    {termosFiltrados.length} listados
                  </span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  Visualização detalhada por produto, apresentações clínicas e sinônimos sob auditoria fiscal.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Coluna 1: Lista do Núcleo GLP-1 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-1.5 bg-sky-950/40 border border-sky-900/50 rounded-xl text-xs font-semibold text-sky-300">
                  <span>Núcleo GLP-1 ({termosNucleo.length})</span>
                  <span className="text-[10px] font-mono uppercase">Camada</span>
                </div>
                <div className="space-y-2">
                  {termosNucleo.map((t, idx) => {
                    const citaMarcaRegular = isMarcaRegularAnvisa(t.termo) || isMarcaRegularAnvisa(t.detalhes);
                    return (
                      <div
                        key={idx}
                        className={`p-3 bg-slate-950/90 border rounded-xl text-xs transition-colors flex flex-col gap-1.5 ${
                          citaMarcaRegular
                            ? "border-sky-700/60 bg-sky-950/20"
                            : "border-slate-800/80 hover:border-sky-800/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-white text-xs">{t.termo}</span>
                          <div className="flex items-center gap-1.5">
                            {citaMarcaRegular && (
                              <span className="px-1.5 py-0.5 bg-amber-950/80 text-amber-300 border border-amber-800/80 rounded text-[9px] font-bold tracking-tight">
                                LOTE FALSIFICADO • MARCA REGULAR ANVISA
                              </span>
                            )}
                            <span className="px-2 py-0.5 bg-sky-950 text-sky-400 border border-sky-900 rounded text-[9.5px] font-mono uppercase">
                              {t.camada}
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-normal">{t.detalhes}</p>
                      </div>
                    );
                  })}
                  {termosNucleo.length === 0 && (
                    <p className="text-xs text-slate-500 italic py-2">Nenhum termo encontrado com o filtro.</p>
                  )}
                </div>
              </div>

              {/* Coluna 2: Lista Fora do Núcleo */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-1.5 bg-indigo-950/40 border border-indigo-900/50 rounded-xl text-xs font-semibold text-indigo-300">
                  <span>Peptídeos Fora do Núcleo ({termosFora.length})</span>
                  <span className="text-[10px] font-mono uppercase">Camada</span>
                </div>
                <div className="space-y-2">
                  {termosFora.map((t, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-950/90 border border-slate-800/80 hover:border-indigo-800/60 rounded-xl text-xs transition-colors flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">{t.termo}</span>
                        <span className="px-2 py-0.5 bg-indigo-950 text-indigo-300 border border-indigo-900 rounded text-[9.5px] font-mono uppercase">
                          {t.camada}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-normal">{t.detalhes}</p>
                    </div>
                  ))}
                  {termosFora.length === 0 && (
                    <p className="text-xs text-slate-500 italic py-2">Nenhum termo encontrado com o filtro.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé do Modal */}
        <div className="px-6 py-3 border-t border-slate-800 text-xs text-slate-500 bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Classificação e sinonímia harmonizada com laudos da Polícia Federal, ANVISA e Receita Federal</span>
          </div>
          <span className="text-sky-400 font-mono text-[11px]">Caneta Confiscada • Versão 2.0</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Botão de Ação Rápida na Barra Superior */}
      <button
        onClick={() => setIsOpen(true)}
        className={
          triggerClassName ||
          "flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
        }
        title="Dicionário de Termos: Núcleo GLP-1 vs Peptídeos Fora do Núcleo"
      >
        <BookOpen className="w-3.5 h-3.5 text-sky-400" />
        <span>Dicionário</span>
      </button>

      {/* Renderizado no Body com z-[9999] */}
      {mounted && typeof document !== "undefined" && createPortal(modalConteudo, document.body)}
    </>
  );
}
