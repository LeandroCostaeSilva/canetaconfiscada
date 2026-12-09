import React from "react";
import Link from "next/link";
import MapaBrasil from "@/components/MapaBrasil";
import HistoricoModal from "@/components/HistoricoModal";
import RelatorioPdfModal from "@/components/RelatorioPdfModal";
import DicionarioModal from "@/components/DicionarioModal";
import CanetasParaguaiasModal from "@/components/CanetasParaguaiasModal";
import QuemSomosModal from "@/components/QuemSomosModal";
import MobileNavMenu from "@/components/MobileNavMenu";
import { ShieldCheck, GitBranch } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export default function Home() {
  const csvHref = isStaticExport
    ? `${basePath}/static-api/eventos.csv`
    : `${basePath}/api/v1/exportacao/csv`;

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#070b12]">
      {/* Barra de Navegação Superior */}
      <header className="min-h-[68px] lg:min-h-[76px] py-2 px-3 sm:px-6 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md flex items-center justify-between gap-3 z-40 shrink-0">
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          {/* Card SVG oficial da marca Caneta Confiscada */}
          <div className="shrink-0 relative group">
            <img
              src={`${basePath}/icon.svg`}
              alt="Caneta Confiscada"
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl shadow-md shadow-sky-950/80 border border-sky-400/40 transition-transform group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            {/* Nome do Sistema e Badge em Destaque Visual */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <span className="text-[11px] sm:text-[13px] font-black tracking-wider uppercase text-sky-400 font-mono drop-shadow-[0_1px_3px_rgba(56,189,248,0.35)]">
                Caneta Confiscada
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold tracking-wide uppercase px-2 sm:px-2.5 py-0.5 bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 rounded-full shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Dados Abertos
              </span>
            </div>
            <h1 className="text-xs sm:text-base font-extrabold tracking-tight text-white mt-0.5 leading-snug line-clamp-2 lg:line-clamp-1">
              Radar GLP-1 e peptídeos sintéticos irregulares no Brasil
            </h1>
            <p className="text-[11px] text-slate-400 leading-tight hidden sm:block">
              Monitor Nacional de Apreensão & Ações Fiscais • Últimos 12 meses
            </p>
          </div>
        </div>

        {/* Navegação Mobile / Tablet (< lg) */}
        <MobileNavMenu csvHref={csvHref} isStaticExport={isStaticExport} />

        {/* Ações Centrais / Direita — Desktop Web (lg+) */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          {/* Botão de Destaque: Gráfico Histórico 12 Meses */}
          <HistoricoModal />

          {/* Botões de Exportação */}
          <div className="flex items-center gap-2">
            <a
              href={csvHref}
              download={isStaticExport ? "radar_glp1_eventos.csv" : undefined}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-medium rounded-xl transition-colors"
              title="Baixar todos os eventos publicados em CSV"
            >
              CSV
            </a>
            <RelatorioPdfModal />
          </div>

          {/* Botão Oficial Quem Somos (Apresentação do Projeto e Dados Abertos) */}
          <QuemSomosModal variant="nav-button" />

          {/* Link para Metodologia */}
          <Link
            href="/metodologia"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium rounded-xl transition-colors"
          >
            <span>Metodologia</span>
          </Link>

          {/* Botão Oficial das Canetas Paraguaias (Ações e Resoluções-RE ANVISA) */}
          <CanetasParaguaiasModal />

          {/* Botão Oficial do Dicionário (Núcleo GLP-1 x Peptídios Fora do Núcleo) */}
          <DicionarioModal />

          {/* Link para Curadoria */}
          <Link
            href="/curadoria"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium rounded-xl transition-colors"
          >
            <GitBranch className="w-3.5 h-3.5 text-amber-400" />
            <span>Curadoria</span>
          </Link>

          <div className="hidden 2xl:flex items-center gap-2 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Fontes Auditáveis
            </span>
          </div>
        </div>
      </header>

      {/* Área do Mapa e Painel */}
      <main className="flex-1 relative overflow-hidden">
        <MapaBrasil />
      </main>
    </div>
  );
}
