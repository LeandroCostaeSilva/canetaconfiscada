"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  Users,
  X,
  ShieldCheck,
  Code2,
  AlertTriangle,
  Scale,
  Database,
  ExternalLink,
  HeartPulse,
  Globe2,
  FileText,
  Lock,
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";

interface QuemSomosModalProps {
  /**
   * Permite customizar as classes do botão de gatilho
   */
  triggerClassName?: string;
  /**
   * Variante visual do botão de gatilho:
   * - "map-floating": Botão com destaque visual e backdrop-blur para sobreposição no canto superior direito do mapa
   * - "nav-button": Botão compacto para a barra de navegação superior (header)
   */
  variant?: "map-floating" | "nav-button";
}

export default function QuemSomosModal({
  triggerClassName,
  variant = "map-floating",
}: QuemSomosModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fechar ao pressionar a tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const modalConteudo = isOpen && (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#070b14] border border-slate-800 rounded-2xl sm:rounded-3xl w-full max-w-5xl max-h-[94dvh] shadow-2xl flex flex-col overflow-hidden relative">
        {/* Cabeçalho do Modal */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 border-b border-slate-800/90 bg-slate-950/90 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3.5">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`}
              alt="Caneta Confiscada"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl shadow-md border border-sky-400/40 shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-sky-400 font-mono">
                  Caneta Confiscada
                </span>
                <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Iniciativa Independente
                </span>
                <span className="hidden sm:inline-block text-[10px] font-semibold text-slate-400 border border-slate-800 bg-slate-900 px-2 py-0.5 rounded-full">
                  Dados Abertos
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 mt-0.5">
                <Users className="w-5 h-5 text-sky-400" />
                <span>Quem Somos & Apresentação do Projeto</span>
              </h2>
              <p className="text-xs text-slate-400 hidden sm:block">
                Observatório civil de inteligência de dados sobre apreensões de análogos GLP-1 e peptídeos no Brasil.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-slate-700"
              title="Fechar (Esc)"
              aria-label="Fechar modal Quem Somos"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Corpo do Modal com Rolagem */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-xs sm:text-[13px] leading-relaxed">
          {/* Card de Apresentação e Declaração de Independência */}
          <div className="bg-gradient-to-r from-sky-950/50 via-slate-900/60 to-indigo-950/50 border border-sky-800/50 rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex items-start gap-3.5 relative z-10">
              <div className="p-2.5 bg-sky-900/40 border border-sky-600/40 rounded-xl text-sky-300 shrink-0 mt-0.5">
                <Globe2 className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-sky-300 tracking-wide uppercase font-mono">
                    Manifesto de Transparência Cidadã
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  O Que É o Projeto Caneta Confiscada (Radar GLP-1 Brasil)?
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  O <strong>Caneta Confiscada (Radar GLP-1 Brasil)</strong> é uma plataforma de pesquisa, georreferenciamento e inteligência analítica desenvolvida para conferir <strong>transparência e visibilidade pública</strong> ao cenário de proliferação do mercado clandestino de canetas emagrecedoras e peptídeos sintéticos no Brasil.
                </p>
                <div className="pt-2 border-t border-sky-800/40 text-xs text-sky-200/90 flex items-start gap-2 bg-sky-950/40 p-3 rounded-xl">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Natureza Estritamente Independente:</strong> Este projeto é uma iniciativa técnico-científica independente da sociedade civil, <strong>sem qualquer vínculo institucional, subordinação funcional ou delegação formal de órgãos do Estado</strong>. O portal atua como um observatório de dados abertos sob a égide da <strong>Lei de Acesso à Informação (Lei nº 12.527/2011)</strong> e princípios de controle social.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Grid de 4 Pilares Fundamentais */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <span>Pilares de Atuação e Metodologia</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pilar 1: Fontes Oficiais */}
              <div className="bg-slate-900/80 border border-slate-800 hover:border-sky-800/80 p-4 rounded-2xl space-y-2 transition-colors">
                <div className="flex items-center gap-2.5 text-sky-400">
                  <div className="p-2 rounded-lg bg-sky-950/80 border border-sky-800/60">
                    <Database className="w-4 h-4" />
                  </div>
                  <h5 className="font-bold text-sm text-slate-100">
                    1. Monitoramento de Dados Abertos
                  </h5>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Consolidação sistemática de registros públicos divulgados na internet em fontes <strong>oficiais primárias</strong> (Diário Oficial da União, Resoluções da ANVISA, comunicados da Receita Federal, Polícia Federal e PRF) e fontes <strong>secundárias jornalísticas</strong> especializadas.
                </p>
                <div className="text-[11px] text-slate-400 pt-1 flex items-center gap-1 font-mono">
                  <span>Auditabilidade completa:</span>
                  <span className="text-emerald-400 font-semibold">Hashes imutáveis SHA-256</span>
                </div>
              </div>

              {/* Pilar 2: Tecnologia Python */}
              <div className="bg-slate-900/80 border border-slate-800 hover:border-emerald-800/80 p-4 rounded-2xl space-y-2 transition-colors">
                <div className="flex items-center gap-2.5 text-emerald-400">
                  <div className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-800/60">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <h5 className="font-bold text-sm text-slate-100">
                    2. Engenharia de Dados em Python
                  </h5>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  O projeto utiliza a linguagem <strong>Python</strong> como espinha dorsal para sua esteira automatizada de extração (ETL em 9 estágios E1 a E9), higienização sintática, desduplicação em cascata (C1 a C5) e classificação entre <strong>Fabricação Nacional</strong> e <strong>Fabricados no Exterior</strong>.
                </p>
                <div className="text-[11px] text-slate-400 pt-1 flex items-center gap-1 font-mono">
                  <span>Stack:</span>
                  <span className="text-sky-300">Pydantic • PostGIS • ReportLab • Recharts</span>
                </div>
              </div>

              {/* Pilar 3: Risco Sanitário */}
              <div className="bg-slate-900/80 border border-slate-800 hover:border-rose-800/80 p-4 rounded-2xl space-y-2 transition-colors">
                <div className="flex items-center gap-2.5 text-rose-400">
                  <div className="p-2 rounded-lg bg-rose-950/80 border border-rose-800/60">
                    <HeartPulse className="w-4 h-4" />
                  </div>
                  <h5 className="font-bold text-sm text-slate-100">
                    3. Alerta Sanitário & Saúde Pública
                  </h5>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  A explosão da demanda pelas denominadas "canetas emagrecedoras" atrai redes criminosas. Os riscos ao consumidor são alarmantes: <strong>ruptura crônica da cadeia de frio (2°C a 8°C)</strong>, envase artesanal não estéril com perigo de choque séptico e dosagens desconhecidas que causam hipoglicemia severa.
                </p>
                <div className="text-[11px] text-rose-300/90 pt-1 font-medium">
                  Produtos sem registro na ANVISA (T36, Lipoless, TG, Tirzec, etc.)
                </div>
              </div>

              {/* Pilar 4: Delitos Penais e Tributários */}
              <div className="bg-slate-900/80 border border-slate-800 hover:border-amber-800/80 p-4 rounded-2xl space-y-2 transition-colors">
                <div className="flex items-center gap-2.5 text-amber-400">
                  <div className="p-2 rounded-lg bg-amber-950/80 border border-amber-800/60">
                    <Scale className="w-4 h-4" />
                  </div>
                  <h5 className="font-bold text-sm text-slate-100">
                    4. Crimes Tributários e Penais
                  </h5>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  O comércio ilegal dessas substâncias configura crimes hediondos contra a saúde pública tipificados no <strong>Artigo 273 do Código Penal</strong> (falsificação/adulteração medicinal), além de <strong>Contrabando (Art. 334-A)</strong>, descaminho aduaneiro, lavagem de capitais e evasão de divisas.
                </p>
                <div className="text-[11px] text-amber-300/90 pt-1 font-medium">
                  Controle de fronteiras terrestres (PR/MS) e entrepostos aéreos/postais (SP)
                </div>
              </div>
            </div>
          </div>

          {/* Arquitetura dos 3 Planos (Conforme README.md) */}
          <div className="bg-slate-950/70 border border-slate-800 p-5 rounded-2xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
              <Cpu className="w-4 h-4 text-sky-400" />
              <span>Arquitetura do Sistema (Documentação README.md)</span>
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
              <div className="p-3 bg-slate-900/90 border border-slate-800/80 rounded-xl space-y-1.5">
                <span className="font-bold text-sky-400 text-[11px] uppercase tracking-wider font-mono">
                  Plano 1: Ingestão & ETL
                </span>
                <p className="text-slate-300 leading-snug">
                  Workers em Python executando conectores federais (DOU, RFB, PF, PRF), estaduais (PC-SP, PC-PR, VISAs) e de notícias. Deduplicação determinística em 5 níveis (C1 a C5).
                </p>
              </div>

              <div className="p-3 bg-slate-900/90 border border-slate-800/80 rounded-xl space-y-1.5">
                <span className="font-bold text-emerald-400 text-[11px] uppercase tracking-wider font-mono">
                  Plano 2: Persistência PostGIS
                </span>
                <p className="text-slate-300 leading-snug">
                  Banco de dados relacional e espacial PostgreSQL com PostGIS (coordenadas SIRGAS 2000), views cacheadas e integridade relacional entre eventos, produtos e fontes.
                </p>
              </div>

              <div className="p-3 bg-slate-900/90 border border-slate-800/80 rounded-xl space-y-1.5">
                <span className="font-bold text-indigo-400 text-[11px] uppercase tracking-wider font-mono">
                  Plano 3: Web & Relatórios
                </span>
                <p className="text-slate-300 leading-snug">
                  Aplicação Next.js 15 com mapa cartográfico interativo, gráficos de evolução temporal (12 meses), geração de relatórios de inteligência em PDF e exportação aberta CSV.
                </p>
              </div>
            </div>
          </div>

          {/* Conformidade e Privacidade (LGPD) */}
          <div className="p-4 bg-slate-900/50 border border-slate-800/90 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-slate-300 font-semibold text-xs">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Conformidade com a LGPD e Ética na Divulgação de Dados</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-400 pl-6 list-disc">
              <li>
                <strong className="text-slate-200">Pessoas Físicas:</strong> Nenhum nome próprio, CPF ou dado pessoal identificador de investigados ou indivíduos detidos é armazenado ou divulgado na plataforma pública; mantém-se exclusivamente o cômputo numérico agregado para fins estatísticos.
              </li>
              <li>
                <strong className="text-slate-200">Pessoas Jurídicas:</strong> Razões sociais e CNPJs são exibidos exclusivamente quando originados de atos administrativos formais publicados no Diário Oficial da União (DOU).
              </li>
              <li>
                <strong className="text-slate-200">Licenciamento Aberto:</strong> Dados estruturados disponibilizados sob licença <em>Creative Commons Attribution 4.0 International (CC-BY 4.0)</em>, fomentando o livre uso por jornalistas, acadêmicos e pesquisadores.
              </li>
            </ul>
          </div>
        </div>

        {/* Rodapé do Modal com Ações */}
        <div className="px-6 py-4 border-t border-slate-800 text-xs text-slate-400 bg-slate-950/90 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="text-sky-400 font-mono font-bold">Caneta Confiscada</span>
            <span>•</span>
            <span>Monitor Nacional de Apreensões & Ações Fiscais</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/metodologia"
              onClick={() => setIsOpen(false)}
              className="py-1.5 px-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>Ver Metodologia Completa</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => setIsOpen(false)}
              className="py-1.5 px-3.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md transition-all cursor-pointer"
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
      {/* Botão Gatilho baseado na variante escolhida */}
      {variant === "map-floating" ? (
        <button
          onClick={() => setIsOpen(true)}
          className={
            triggerClassName ||
            "pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-950/90 hover:bg-sky-950/80 active:bg-sky-900/80 border border-sky-500/40 hover:border-sky-400/80 text-sky-200 hover:text-white rounded-xl text-xs font-bold shadow-2xl backdrop-blur-md transition-all duration-200 cursor-pointer group"
          }
          title="Quem Somos: Conheça os objetivos, dados abertos e metodologia da Caneta Confiscada"
        >
          <Users className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
          <span>Quem Somos</span>
        </button>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className={
            triggerClassName ||
            "flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
          }
          title="Quem Somos: Conheça os objetivos, dados abertos e metodologia da Caneta Confiscada"
        >
          <Users className="w-3.5 h-3.5 text-sky-400" />
          <span>Quem Somos</span>
        </button>
      )}

      {/* Renderização no Body via Portal para sobreposição impecável */}
      {mounted && typeof document !== "undefined" && createPortal(modalConteudo, document.body)}
    </>
  );
}
