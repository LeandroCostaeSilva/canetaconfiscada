"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Download, BookOpen, GitBranch, ShieldCheck } from "lucide-react";
import HistoricoModal from "./HistoricoModal";
import RelatorioPdfModal from "./RelatorioPdfModal";
import QuemSomosModal from "./QuemSomosModal";
import CanetasParaguaiasModal from "./CanetasParaguaiasModal";
import DicionarioModal from "./DicionarioModal";

interface MobileNavMenuProps {
  csvHref: string;
  isStaticExport: boolean;
}

export default function MobileNavMenu({ csvHref, isStaticExport }: MobileNavMenuProps) {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="flex lg:hidden items-center gap-2 shrink-0">
      {/* Atalho rápido para Gráfico Histórico no celular/tablet */}
      <HistoricoModal triggerClassName="flex items-center gap-1.5 px-2.5 py-1.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md cursor-pointer" />

      {/* Botão Menu Hambúrguer */}
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 transition-colors cursor-pointer"
        aria-label={aberto ? "Fechar menu de navegação" : "Abrir menu de navegação"}
        aria-expanded={aberto}
      >
        {aberto ? <X className="w-5 h-5 text-sky-400" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Gaveta / Drawer de Navegação Mobile */}
      {aberto && (
        <>
          <div
            className="fixed inset-0 top-[68px] z-40 bg-black/70 backdrop-blur-sm"
            onClick={() => setAberto(false)}
          />
          <nav className="fixed top-[68px] inset-x-0 z-50 bg-slate-950/98 border-b border-slate-800 shadow-2xl px-4 py-4 space-y-3 max-h-[calc(100dvh-68px)] overflow-y-auto animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <CanetasParaguaiasModal triggerClassName="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 bg-rose-950/50 hover:bg-rose-900/60 border border-rose-800/60 text-rose-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer" />
              <DicionarioModal triggerClassName="w-full flex items-center gap-2 px-3.5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer" />
              <RelatorioPdfModal triggerClassName="w-full flex items-center gap-2 px-3.5 py-2.5 bg-gradient-to-r from-sky-950 to-indigo-950 border border-sky-800/80 text-sky-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer" />
              <QuemSomosModal
                variant="nav-button"
                triggerClassName="w-full flex items-center gap-2 px-3.5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-sky-500/40 text-sky-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-800/80">
              <a
                href={csvHref}
                download={isStaticExport ? "radar_glp1_eventos.csv" : undefined}
                onClick={() => setAberto(false)}
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium rounded-xl transition-colors"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>Exportar CSV</span>
              </a>

              <Link
                href="/metodologia"
                onClick={() => setAberto(false)}
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium rounded-xl transition-colors"
              >
                <BookOpen className="w-4 h-4 text-sky-400" />
                <span>Metodologia</span>
              </Link>

              <Link
                href="/curadoria"
                onClick={() => setAberto(false)}
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium rounded-xl transition-colors"
              >
                <GitBranch className="w-4 h-4 text-amber-400" />
                <span>Curadoria</span>
              </Link>
            </div>

            <div className="pt-2 border-t border-slate-800/70 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Fontes Oficiais Auditáveis (SHA-256)
              </span>
              <span className="font-mono text-sky-400">CC-BY 4.0</span>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
