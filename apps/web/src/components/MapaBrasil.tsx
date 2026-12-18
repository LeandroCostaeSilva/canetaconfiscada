"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  MapPin,
  ExternalLink,
  Layers,
  Calendar,
  AlertTriangle,
  FileText,
  Building2,
  Package,
  Info,
  Flame,
  ShieldAlert,
  ArrowUpRight,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Copy,
  Check,
  X,
  Filter,
  Loader2,
  Sparkles,
  Dna,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { EventoExibicao, CamadaEvento, CategoriaProduto, DensidadeEstado } from "@/types";
import { DADOS_UFS_BRASIL } from "./dadosBrasilGeo";
import { isMarcaRegularAnvisa, formatarMarcaComRessalva, AVISO_LEGAL_MARCAS_REGULARES } from "@/lib/marcaUtils";
import QuemSomosModal from "./QuemSomosModal";

export default function MapaBrasil() {
  const [eventos, setEventos] = useState<EventoExibicao[]>([]);
  const [loading, setLoading] = useState(true);
  const [eventoSelecionado, setEventoSelecionado] = useState<EventoExibicao | null>(null);
  const [modoVisualizacao, setModoVisualizacao] = useState<"marcadores" | "coropletico">("marcadores");
  const [filtroCamada, setFiltroCamada] = useState<string>("todas");
  const [filtroCategoria, setFiltroCategoria] = useState<string>("todas");
  const [filtroPrincipio, setFiltroPrincipio] = useState<string>("todos");
  const [filtroUf, setFiltroUf] = useState<string>("todas");
  const [busca, setBusca] = useState<string>("");
  const [hoverUf, setHoverUf] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [copiado, setCopiado] = useState(false);
  const [copiouUrlIndex, setCopiouUrlIndex] = useState<number | null>(null);

  const handleCopyUrl = (url: string, index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
    setCopiouUrlIndex(index);
    setTimeout(() => setCopiouUrlIndex(null), 2500);
  };

  // Zoom e Pan no SVG (Desktop Mouse + Mobile Touch)
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [mobileFiltrosAberto, setMobileFiltrosAberto] = useState(false);
  const [mobileLegendaAberta, setMobileLegendaAberta] = useState(false);

  // Carregar eventos da API (ou snapshot estático no GitHub Pages)
  useEffect(() => {
    async function carregar() {
      setLoading(true);
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
      const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
      const endpoint = isStatic
        ? `${basePath}/static-api/eventos.json`
        : `${basePath}/api/v1/eventos?_t=${Date.now()}`;
      try {
        const res = await fetch(endpoint, { cache: "no-store" });
        const json = await res.json();
        if (json.eventos) {
          setEventos(json.eventos.filter((e: any) => Boolean(e && e.produtos && e.lat && e.lng)));
        }
      } catch (err) {
        console.error("Erro ao carregar eventos da API:", err);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  // Verificação de marcas paraguaias / clandestinas com ações da ANVISA
  const isMarcaParaguaia = (texto?: string) => {
    if (!texto) return false;
    return /t36|j36|lipoless|tirzec|gluconex|glucone|tirzedral|tirzedra|\bt\.?\s?g\.?\b|synedica|rapha|slimex|tirzepatide there|tirzemax|tz gold|retagen|liberty pharma|ayus genetics|\br\.?\s?t\.?\s?120\b/i.test(texto);
  };

  // Contadores globais de categorias
  const contagemGlp1 = useMemo(() => {
    return eventos.filter((e) => e.produtos.some((p) => p.categoria === "nucleo_glp1")).length;
  }, [eventos]);

  const contagemPeptideos = useMemo(() => {
    return eventos.filter((e) => e.produtos.some((p) => p.categoria === "peptideo_fora_nucleo")).length;
  }, [eventos]);

  const contagemParaguaias = useMemo(() => {
    return eventos.filter((e) =>
      e.produtos.some((p) => isMarcaParaguaia(p.marca) || isMarcaParaguaia(p.nome))
    ).length;
  }, [eventos]);

  // Lista dinâmica de princípios ativos únicos para o seletor
  const principiosDisponiveis = useMemo(() => {
    const mapaNomes: Record<string, string> = {
      semaglutida: "Semaglutida",
      tirzepatida: "Tirzepatida",
      retatrutida: "Retatrutida (Tri-agonista)",
      cagrilintida: "Cagrilintida / CagriSema",
      liraglutida: "Liraglutida",
      dulaglutida: "Dulaglutida",
      "bpc-157": "BPC-157 (Peptídeo)",
      "tb-500": "TB-500 (Peptídeo)",
      "cjc-1295 / ipamorelin": "CJC-1295 / Ipamorelin",
      "melanotan ii": "Melanotan II",
      "pt-141": "PT-141 (Bremelanotide)",
      epithalon: "Epithalon",
      tesamorelin: "Tesamorelin / GHRP",
      "aod-9604": "AOD-9604 (Fragmento GH)",
      "mots-c": "MOTS-c (Peptídeo Mitocondrial)",
      "ghrp-6": "GHRP-6",
      "ghk-cu": "GHK-Cu (Peptídeo de Cobre)",
      "peptideos diversos": "Peptídeos Sintéticos Diversos",
      "esteroides anabolizantes": "Esteroides Anabolizantes",
    };

    const keys = new Set<string>();
    eventos.forEach((e) => {
      e.produtos.forEach((p) => {
        const pNorm = p.principio_ativo.toLowerCase().trim();
        keys.add(pNorm);
      });
    });

    return Array.from(keys).map((k) => ({
      key: k,
      label: mapaNomes[k] || k.toUpperCase(),
    })).sort((a, b) => a.label.localeCompare(b.label));
  }, [eventos]);

  // Filtragem reativa
  const eventosFiltrados = useMemo(() => {
    return eventos.filter((ev) => {
      if (filtroCamada !== "todas" && ev.camada !== filtroCamada) return false;
      if (filtroUf !== "todas" && ev.uf_sigla.toUpperCase() !== filtroUf.toUpperCase()) return false;
      if (filtroCategoria !== "todas") {
        const temCat = ev.produtos.some((p) => p.categoria === filtroCategoria);
        if (!temCat) return false;
      }
      if (filtroPrincipio !== "todos") {
        if (filtroPrincipio === "paraguaias") {
          const temParaguaia = ev.produtos.some(
            (p) => isMarcaParaguaia(p.marca) || isMarcaParaguaia(p.nome)
          );
          if (!temParaguaia) return false;
        } else {
          const fp = filtroPrincipio.toLowerCase();
          const temPrincipioOuMarca = ev.produtos.some((p) =>
            p.principio_ativo.toLowerCase().includes(fp) ||
            (p.marca && p.marca.toLowerCase().includes(fp)) ||
            (p.nome && p.nome.toLowerCase().includes(fp))
          );
          if (!temPrincipioOuMarca) return false;
        }
      }
      if (busca.trim()) {
        const termo = busca.toLowerCase().trim();
        const matchMun = ev.municipio.toLowerCase().includes(termo);
        const matchUf = ev.uf_sigla.toLowerCase().includes(termo);
        const matchCod = ev.codigo_publico.toLowerCase().includes(termo);
        const matchProd = ev.produtos.some(
          (p) =>
            p.nome.toLowerCase().includes(termo) ||
            p.principio_ativo.toLowerCase().includes(termo) ||
            (p.marca && p.marca.toLowerCase().includes(termo)) ||
            (p.situacao && p.situacao.toLowerCase().includes(termo)) ||
            (p.forma_farmaceutica && p.forma_farmaceutica.toLowerCase().includes(termo))
        );
        const matchOrgao = ev.orgaos?.some(
          (o) =>
            o.nome.toLowerCase().includes(termo) ||
            o.sigla.toLowerCase().includes(termo)
        );
        const matchRes = ev.resumo.toLowerCase().includes(termo);
        if (!matchMun && !matchUf && !matchCod && !matchProd && !matchOrgao && !matchRes) {
          return false;
        }
      }
      return true;
    });
  }, [eventos, filtroCamada, filtroCategoria, filtroPrincipio, filtroUf, busca]);

  // Estatísticas agregadas por UF para o modo coroplético
  const densidadePorUf = useMemo(() => {
    const mapa: Record<string, { apreensoes: number; unidades: number; glp1Unidades: number; peptideoUnidades: number; categorias: Set<string> }> = {};

    DADOS_UFS_BRASIL.forEach((uf) => {
      mapa[uf.sigla] = { apreensoes: 0, unidades: 0, glp1Unidades: 0, peptideoUnidades: 0, categorias: new Set() };
    });

    eventosFiltrados.forEach((ev) => {
      if (!mapa[ev.uf_sigla]) {
        mapa[ev.uf_sigla] = { apreensoes: 0, unidades: 0, glp1Unidades: 0, peptideoUnidades: 0, categorias: new Set() };
      }
      mapa[ev.uf_sigla].apreensoes += 1;
      ev.produtos.forEach((p) => {
        const qtd = p.quantidade || 0;
        mapa[ev.uf_sigla].unidades += qtd;
        if (p.categoria === "nucleo_glp1") {
          mapa[ev.uf_sigla].glp1Unidades += qtd;
        } else if (p.categoria === "peptideo_fora_nucleo") {
          mapa[ev.uf_sigla].peptideoUnidades += qtd;
        }
        mapa[ev.uf_sigla].categorias.add(p.categoria);
      });
    });

    return mapa;
  }, [eventosFiltrados]);

  // Função para mapear coordenadas geográficas (lat, lng) para a viewBox 0 0 800 800 do SVG
  const converterCoordsParaSvg = (lat: number, lng: number, ufSigla: string) => {
    const minLng = -73.990238;
    const maxLng = -32.390875;
    const minLat = -33.751358;
    const maxLat = 5.270972;
    const padX = 40;
    const padY = 40;
    const targetW = 720;
    const targetH = 720;

    let x = padX + ((lng - minLng) / (maxLng - minLng)) * targetW;
    let y = padY + ((maxLat - lat) / (maxLat - minLat)) * targetH;

    // Fallback para o centroide oficial caso haja divergência
    if (isNaN(x) || isNaN(y) || x < 0 || x > 800 || y < 0 || y > 800) {
      const ufGeo = DADOS_UFS_BRASIL.find((u) => u.sigla === ufSigla);
      if (ufGeo) {
        x = ufGeo.cx;
        y = ufGeo.cy;
      }
    }

    return { x, y };
  };

  // Cores do coroplético baseadas em apreensões e unidades
  const getCorUfCoropletico = (sigla: string) => {
    const dados = densidadePorUf[sigla];
    if (!dados || dados.apreensoes === 0) {
      return "#0f172a"; // slate-900 escuro sem registro
    }
    if (dados.apreensoes >= 3 || dados.unidades >= 2500) {
      return "#e11d48"; // rose-600 crítico
    }
    if (dados.apreensoes === 2 || dados.unidades >= 1000) {
      return "#ea580c"; // orange-600 alta
    }
    return "#0284c7"; // sky-600 moderada
  };

  const handleCopyAbnt = (ev: EventoExibicao) => {
    const dataFatoFmt = ev.data_fato;
    const hoje = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
    const citacao = `RADAR GLP-1 BRASIL. Registro de Fiscalização ${ev.codigo_publico}: ${ev.municipio} - ${ev.uf_sigla}, ${dataFatoFmt}. Disponível em: https://radar-glp1.org/eventos/${ev.codigo_publico}. Acesso em: ${hoje}.`;

    navigator.clipboard.writeText(citacao);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  // Controles de mouse drag pan
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y,
      });
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      setIsDragging(true);
      touchStart.current = { x: t.clientX - pan.x, y: t.clientY - pan.y };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging && touchStart.current && e.touches.length === 1) {
      const t = e.touches[0];
      setPan({
        x: t.clientX - touchStart.current.x,
        y: t.clientY - touchStart.current.y,
      });
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchStart.current = null;
  };

  const resetZoomPan = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const filtrosAtivosQtd = [
    filtroCamada !== "todas",
    filtroCategoria !== "todas",
    filtroPrincipio !== "todos",
    filtroUf !== "todas",
    busca.trim() !== "",
  ].filter(Boolean).length;

  const limparFiltros = () => {
    setFiltroCamada("todas");
    setFiltroCategoria("todas");
    setFiltroPrincipio("todos");
    setFiltroUf("todas");
    setBusca("");
  };

  return (
    <div className="relative w-full h-full bg-[#070b12] overflow-hidden flex select-none">
      {/* Botão Oficial Flutuante: Quem Somos (Desktop Web) */}
      <div className="hidden md:block absolute top-4 right-4 z-40 pointer-events-auto">
        <QuemSomosModal
          variant="map-floating"
          triggerClassName="flex items-center gap-2 px-3.5 py-2 bg-slate-950/95 hover:bg-slate-900 active:bg-slate-850 border border-sky-500/60 hover:border-sky-400 text-sky-200 hover:text-white rounded-2xl text-xs font-bold shadow-2xl shadow-sky-950/60 backdrop-blur-xl transition-all duration-200 cursor-pointer group"
        />
      </div>

      {/* BARRA COMPACTA MOBILE (< md) + PAINEL EXPANSÍVEL DE FILTROS */}
      <div className="md:hidden absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
        {/* Seletor de Modo Compacto */}
        <div className="flex items-center gap-1 bg-slate-950/95 p-1 rounded-xl border border-slate-800 shadow-xl backdrop-blur-md pointer-events-auto">
          <button
            type="button"
            onClick={() => setModoVisualizacao("marcadores")}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              modoVisualizacao === "marcadores"
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <MapPin className="w-3 h-3" />
            <span>Pontos</span>
          </button>
          <button
            type="button"
            onClick={() => setModoVisualizacao("coropletico")}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              modoVisualizacao === "coropletico"
                ? "bg-rose-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Flame className="w-3 h-3" />
            <span>Por UF</span>
          </button>
        </div>

        {/* Botão Filtros + Contador Mobile */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setMobileFiltrosAberto((v) => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold shadow-xl backdrop-blur-md cursor-pointer transition-colors ${
              mobileFiltrosAberto || filtrosAtivosQtd > 0
                ? "bg-sky-950/95 border-sky-500/70 text-sky-200"
                : "bg-slate-950/95 border-slate-800 text-slate-200"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
            <span>Filtros</span>
            {filtrosAtivosQtd > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-sky-500 text-slate-950 text-[10px] font-bold">
                {filtrosAtivosQtd}
              </span>
            )}
            {mobileFiltrosAberto ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          <div className="flex items-center gap-1.5 bg-slate-950/95 px-2.5 py-1.5 rounded-xl border border-slate-800 text-[11px] text-slate-200 font-semibold shadow-xl backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{eventosFiltrados.length}</span>
          </div>
        </div>
      </div>

      {/* Painel Expansível de Filtros Mobile (< md) */}
      {mobileFiltrosAberto && (
        <div className="md:hidden absolute top-14 left-3 right-3 z-40 bg-slate-950/98 border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl space-y-3 max-h-[68dvh] overflow-y-auto animate-fade-in">
          {/* Busca Mobile */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar cidade, marca, produto, peptídeo..."
              className="w-full pl-8 pr-8 py-2 bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 text-xs rounded-xl focus:outline-none focus:border-sky-500"
            />
            {busca && (
              <button
                type="button"
                onClick={() => setBusca("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Camada Mobile */}
          {modoVisualizacao === "marcadores" && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Camada Fiscal</span>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: "todas", label: `Todas (${eventos.length})`, active: "bg-slate-800 text-white border-slate-600" },
                  { id: "fisica", label: "Físicas", active: "bg-rose-950 text-rose-300 border-rose-700" },
                  { id: "regulatoria", label: "Regulatórias", active: "bg-amber-950 text-amber-300 border-amber-700" },
                  { id: "judicial", label: "Judiciais", active: "bg-indigo-950 text-indigo-300 border-indigo-700" },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFiltroCamada(c.id)}
                    className={`px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      filtroCamada === c.id ? c.active : "bg-slate-900 border-slate-800 text-slate-400"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categoria Química Mobile */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Categoria & Recorte</span>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setFiltroCategoria("todas")}
                className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer ${
                  filtroCategoria === "todas"
                    ? "bg-slate-800 text-white border-slate-600"
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                Todas ({eventos.length})
              </button>
              <button
                type="button"
                onClick={() => setFiltroCategoria("nucleo_glp1")}
                className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer ${
                  filtroCategoria === "nucleo_glp1"
                    ? "bg-sky-950 text-sky-300 border-sky-700"
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                Núcleo GLP-1 ({contagemGlp1})
              </button>
              <button
                type="button"
                onClick={() => setFiltroCategoria("peptideo_fora_nucleo")}
                className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer ${
                  filtroCategoria === "peptideo_fora_nucleo"
                    ? "bg-purple-950 text-purple-300 border-purple-700"
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                Fora Núcleo ({contagemPeptideos})
              </button>
              <button
                type="button"
                onClick={() => setFiltroPrincipio(filtroPrincipio === "paraguaias" ? "todos" : "paraguaias")}
                className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer ${
                  filtroPrincipio === "paraguaias"
                    ? "bg-amber-950 text-amber-300 border-amber-700"
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                Paraguaias ({contagemParaguaias})
              </button>
            </div>
          </div>

          {/* Seletores Fármaco e UF Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <select
              value={filtroPrincipio}
              onChange={(e) => setFiltroPrincipio(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl focus:outline-none focus:border-sky-500"
            >
              <option value="todos">Todos os Fármacos / Peptídeos</option>
              <option value="paraguaias">★ Todas as Canetas Paraguaias ({contagemParaguaias})</option>
              <optgroup label="Marcas Paraguaias (ANVISA)">
                <option value="t36">T36 / J36 (RE 3.626)</option>
                <option value="lipoless">Lipoless / Lipoless MD (RE 690)</option>
                <option value="tirzec">Tirzec (RE 641)</option>
                <option value="gluconex">Gluconex (RE 1.519)</option>
                <option value="tirzedral">Tirzedral (RE 1.519)</option>
                <option value="tg">TG / T.G. (RE 214)</option>
                <option value="synedica">Synedica (RE 214)</option>
                <option value="rapha">Rapha (RE 2.238)</option>
                <option value="slimex">Slimex (RE 1.847)</option>
                <option value="tirzemax">Tirzemax (RE 2.238)</option>
                <option value="tz gold">TZ Gold (RE 4.622)</option>
                <option value="retagen">Retagen / Liberty Pharma (RE 4.035)</option>
                <option value="ayus genetics">Ayus Genetics (RE 4.622)</option>
                <option value="r.t. 120">R.T. 120 (Op. Alcance Regulatório RO)</option>
              </optgroup>
              <optgroup label="Núcleo GLP-1">
                <option value="semaglutida">Semaglutida</option>
                <option value="tirzepatida">Tirzepatida</option>
                <option value="retatrutida">Retatrutida</option>
                <option value="cagrilintida">Cagrilintida / CagriSema</option>
                <option value="liraglutida">Liraglutida</option>
                <option value="dulaglutida">Dulaglutida</option>
              </optgroup>
              <optgroup label="Peptídeos Fora do Núcleo">
                <option value="bpc-157">BPC-157</option>
                <option value="tb-500">TB-500</option>
                <option value="ghk-cu">GHK-Cu</option>
                <option value="mots-c">MOTS-c</option>
                <option value="aod-9604">AOD-9604</option>
                <option value="cjc-1295">CJC-1295 / Ipamorelin</option>
                <option value="melanotan">Melanotan II</option>
                <option value="peptideos diversos">Peptídeos Sintéticos Diversos</option>
                <option value="esteroides anabolizantes">Esteroides Anabolizantes</option>
              </optgroup>
            </select>

            <select
              value={filtroUf}
              onChange={(e) => setFiltroUf(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl focus:outline-none focus:border-sky-500"
            >
              <option value="todas">Todas as UFs (27 Estados)</option>
              {DADOS_UFS_BRASIL.map((u) => (
                <option key={u.sigla} value={u.sigla}>
                  {u.sigla} - {u.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={limparFiltros}
              className="px-3 py-1.5 text-xs text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-xl cursor-pointer"
            >
              Limpar filtros
            </button>
            <button
              type="button"
              onClick={() => setMobileFiltrosAberto(false)}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-xl cursor-pointer"
            >
              Ver {eventosFiltrados.length} no mapa
            </button>
          </div>
        </div>
      )}

      {/* Barra de Filtros e Controles Superiores (Desktop Web md+) */}
      <div className="hidden md:flex absolute top-4 left-4 right-40 z-30 flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Controles de Modo & Camadas */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-950/90 p-1.5 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-md pointer-events-auto">
          <button
            onClick={() => setModoVisualizacao("marcadores")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              modoVisualizacao === "marcadores"
                ? "bg-sky-600 text-white shadow-md shadow-sky-900/40"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Marcadores Pontuais</span>
          </button>

          <button
            onClick={() => setModoVisualizacao("coropletico")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              modoVisualizacao === "coropletico"
                ? "bg-rose-600 text-white shadow-md shadow-rose-900/40"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Densidade por UF</span>
          </button>

          <div className="h-4 w-px bg-slate-800 hidden sm:block mx-1"></div>

          {modoVisualizacao === "marcadores" && (
            <div className="flex items-center gap-1 text-xs">
              <button
                onClick={() => setFiltroCamada("todas")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  filtroCamada === "todas"
                    ? "bg-slate-800 text-white font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Todas ({eventos.length})
              </button>
              <button
                onClick={() => setFiltroCamada("fisica")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  filtroCamada === "fisica"
                    ? "bg-rose-950/90 text-rose-300 font-semibold border border-rose-800"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Físicas
              </button>
              <button
                onClick={() => setFiltroCamada("regulatoria")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  filtroCamada === "regulatoria"
                    ? "bg-amber-950/90 text-amber-300 font-semibold border border-amber-800"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Regulatórias
              </button>
              <button
                onClick={() => setFiltroCamada("judicial")}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  filtroCamada === "judicial"
                    ? "bg-indigo-950/90 text-indigo-300 font-semibold border border-indigo-800"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Judiciais
              </button>
            </div>
          )}
        </div>

        {/* Busca e Filtro de Categoria e Princípio Ativo */}
        <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
          {/* Seletor de Categoria de Substância */}
          <div className="bg-slate-950/90 p-1 rounded-xl border border-slate-800 shadow-xl backdrop-blur-md hidden md:flex items-center text-xs">
            <button
              onClick={() => setFiltroCategoria("todas")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                filtroCategoria === "todas" ? "bg-slate-800 text-white font-medium" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Todas ({eventos.length})
            </button>
            <button
              onClick={() => setFiltroCategoria("nucleo_glp1")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                filtroCategoria === "nucleo_glp1"
                  ? "bg-sky-950 text-sky-300 font-semibold border border-sky-800"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
              <span>Núcleo GLP-1 ({contagemGlp1})</span>
            </button>
            <button
              onClick={() => setFiltroCategoria("peptideo_fora_nucleo")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                filtroCategoria === "peptideo_fora_nucleo"
                  ? "bg-purple-950 text-purple-300 font-semibold border border-purple-800"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
              <span>Peptídeos Fora Núcleo ({contagemPeptideos})</span>
            </button>
            <button
              onClick={() => {
                if (filtroPrincipio === "paraguaias") {
                  setFiltroPrincipio("todos");
                } else {
                  setFiltroPrincipio("paraguaias");
                }
              }}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                filtroPrincipio === "paraguaias"
                  ? "bg-amber-950 text-amber-300 font-semibold border border-amber-800"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <span>Canetas Paraguaias ({contagemParaguaias})</span>
            </button>
          </div>

          {/* Seletor de Princípio Ativo */}
          <div className="bg-slate-950/90 rounded-xl border border-slate-800 shadow-xl backdrop-blur-md hidden xl:flex items-center">
            <Dna className="w-3.5 h-3.5 text-purple-400 ml-2.5 pointer-events-none" />
            <select
              value={filtroPrincipio}
              onChange={(e) => setFiltroPrincipio(e.target.value)}
              className="pl-2 pr-3 py-1.5 bg-transparent text-slate-300 text-xs rounded-xl focus:outline-none focus:border-sky-500 cursor-pointer font-medium"
            >
              <option value="todos" className="bg-slate-950 text-slate-200">Todos os Fármacos / Peptídeos</option>
              <optgroup label="Marcas Paraguaias (Ações Fiscais ANVISA)" className="bg-slate-900 text-amber-400">
                <option value="paraguaias" className="bg-slate-950 text-amber-300 font-bold">★ Todas as Canetas Paraguaias ({contagemParaguaias})</option>
                <option value="t36" className="bg-slate-950 text-slate-200">T36 / J36 (RE 3.626)</option>
                <option value="lipoless" className="bg-slate-950 text-slate-200">Lipoless / Lipoless MD (RE 690)</option>
                <option value="tirzec" className="bg-slate-950 text-slate-200">Tirzec (RE 641)</option>
                <option value="gluconex" className="bg-slate-950 text-slate-200">Gluconex / Glucone (RE 1.519)</option>
                <option value="tirzedral" className="bg-slate-950 text-slate-200">Tirzedral / Tirzedra (RE 1.519)</option>
                <option value="tg" className="bg-slate-950 text-slate-200">TG / T.G. (RE 214)</option>
                <option value="synedica" className="bg-slate-950 text-slate-200">Synedica (RE 214)</option>
                <option value="rapha" className="bg-slate-950 text-slate-200">Rapha (RE 2.238)</option>
                <option value="slimex" className="bg-slate-950 text-slate-200">Slimex / Slimex MD (RE 1.847)</option>
                <option value="tirzepatide there" className="bg-slate-950 text-slate-200">Tirzepatide There (RE 2.238)</option>
                <option value="tirzemax" className="bg-slate-950 text-slate-200">Tirzemax (RE 2.238)</option>
                <option value="tz gold" className="bg-slate-950 text-slate-200">TZ Gold (RE 4.622)</option>
                <option value="retagen" className="bg-slate-950 text-slate-200">Retagen / Liberty Pharma (RE 4.035)</option>
                <option value="ayus genetics" className="bg-slate-950 text-slate-200">Ayus Genetics (RE 4.622)</option>
                <option value="r.t. 120" className="bg-slate-950 text-slate-200">R.T. 120 (Op. Alcance Regulatório RO)</option>
              </optgroup>
              <optgroup label="Agonistas GLP-1 & Co-agonistas" className="bg-slate-900 text-sky-400">
                <option value="semaglutida" className="bg-slate-950 text-slate-200">Semaglutida (lotes falsificados: Ozempic/Wegovy)</option>
                <option value="tirzepatida" className="bg-slate-950 text-slate-200">Tirzepatida (lotes falsificados: Mounjaro)</option>
                <option value="retatrutida" className="bg-slate-950 text-slate-200">Retatrutida (Tri-agonista GGG)</option>
                <option value="cagrilintida" className="bg-slate-950 text-slate-200">Cagrilintida / CagriSema</option>
                <option value="liraglutida" className="bg-slate-950 text-slate-200">Liraglutida (lotes falsificados: Saxenda/Victoza)</option>
                <option value="dulaglutida" className="bg-slate-950 text-slate-200">Dulaglutida (Trulicity)</option>
              </optgroup>
              <optgroup label="Peptídeos Fora do Núcleo" className="bg-slate-900 text-purple-400">
                <option value="bpc-157" className="bg-slate-950 text-slate-200">BPC-157 (Recuperação/Cura)</option>
                <option value="tb-500" className="bg-slate-950 text-slate-200">TB-500 (Thymosin Beta-4)</option>
                <option value="ghk-cu" className="bg-slate-950 text-slate-200">GHK-Cu (Peptídeo de Cobre)</option>
                <option value="mots-c" className="bg-slate-950 text-slate-200">MOTS-c (Peptídeo Mitocondrial)</option>
                <option value="aod-9604" className="bg-slate-950 text-slate-200">AOD-9604 (Fragmento GH)</option>
                <option value="cjc-1295" className="bg-slate-950 text-slate-200">CJC-1295 / Ipamorelin</option>
                <option value="melanotan" className="bg-slate-950 text-slate-200">Melanotan II (Bronzeamento)</option>
                <option value="pt-141" className="bg-slate-950 text-slate-200">PT-141 (Bremelanotide)</option>
                <option value="epithalon" className="bg-slate-950 text-slate-200">Epithalon / Sermorelin</option>
                <option value="tesamorelin" className="bg-slate-950 text-slate-200">Tesamorelin / GHRP</option>
                <option value="peptideos diversos" className="bg-slate-950 text-slate-200">Peptídeos Sintéticos Diversos</option>
                <option value="esteroides anabolizantes" className="bg-slate-950 text-slate-200">Esteroides Anabolizantes / Boldenona</option>
              </optgroup>
            </select>
          </div>

          {/* Seletor de UF (27 Estados agrupados por região) */}
          <div className="bg-slate-950/90 rounded-xl border border-slate-800 shadow-xl backdrop-blur-md hidden lg:flex items-center">
            <select
              value={filtroUf}
              onChange={(e) => setFiltroUf(e.target.value)}
              className="px-2.5 py-1.5 bg-transparent text-slate-300 text-xs rounded-xl focus:outline-none focus:border-sky-500 cursor-pointer font-medium"
            >
              <option value="todas" className="bg-slate-950 text-slate-200">Todas as UFs (27 Estados)</option>
              <optgroup label="Norte" className="bg-slate-900 text-emerald-400">
                <option value="AM" className="bg-slate-950 text-slate-200">AM - Amazonas</option>
                <option value="PA" className="bg-slate-950 text-slate-200">PA - Pará</option>
                <option value="RO" className="bg-slate-950 text-slate-200">RO - Rondônia</option>
                <option value="RR" className="bg-slate-950 text-slate-200">RR - Roraima</option>
                <option value="AP" className="bg-slate-950 text-slate-200">AP - Amapá</option>
                <option value="TO" className="bg-slate-950 text-slate-200">TO - Tocantins</option>
                <option value="AC" className="bg-slate-950 text-slate-200">AC - Acre</option>
              </optgroup>
              <optgroup label="Nordeste" className="bg-slate-900 text-amber-400">
                <option value="BA" className="bg-slate-950 text-slate-200">BA - Bahia</option>
                <option value="PE" className="bg-slate-950 text-slate-200">PE - Pernambuco</option>
                <option value="CE" className="bg-slate-950 text-slate-200">CE - Ceará</option>
                <option value="MA" className="bg-slate-950 text-slate-200">MA - Maranhão</option>
                <option value="PB" className="bg-slate-950 text-slate-200">PB - Paraíba</option>
                <option value="RN" className="bg-slate-950 text-slate-200">RN - Rio Grande do Norte</option>
                <option value="AL" className="bg-slate-950 text-slate-200">AL - Alagoas</option>
                <option value="PI" className="bg-slate-950 text-slate-200">PI - Piauí</option>
                <option value="SE" className="bg-slate-950 text-slate-200">SE - Sergipe</option>
              </optgroup>
              <optgroup label="Centro-Oeste" className="bg-slate-900 text-indigo-400">
                <option value="DF" className="bg-slate-950 text-slate-200">DF - Distrito Federal</option>
                <option value="GO" className="bg-slate-950 text-slate-200">GO - Goiás</option>
                <option value="MS" className="bg-slate-950 text-slate-200">MS - Mato Grosso do Sul</option>
                <option value="MT" className="bg-slate-950 text-slate-200">MT - Mato Grosso</option>
              </optgroup>
              <optgroup label="Sudeste" className="bg-slate-900 text-sky-400">
                <option value="SP" className="bg-slate-950 text-slate-200">SP - São Paulo</option>
                <option value="RJ" className="bg-slate-950 text-slate-200">RJ - Rio de Janeiro</option>
                <option value="MG" className="bg-slate-950 text-slate-200">MG - Minas Gerais</option>
                <option value="ES" className="bg-slate-950 text-slate-200">ES - Espírito Santo</option>
              </optgroup>
              <optgroup label="Sul" className="bg-slate-900 text-rose-400">
                <option value="PR" className="bg-slate-950 text-slate-200">PR - Paraná</option>
                <option value="RS" className="bg-slate-950 text-slate-200">RS - Rio Grande do Sul</option>
                <option value="SC" className="bg-slate-950 text-slate-200">SC - Santa Catarina</option>
              </optgroup>
            </select>
          </div>

          {/* Campo de Busca Rápida */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar cidade, marca, produto, peptídeo..."
              className="pl-8 pr-8 py-1.5 bg-slate-950/90 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs rounded-xl focus:outline-none focus:border-sky-500 shadow-xl backdrop-blur-md w-48 sm:w-60 transition-all"
            />
            {busca && (
              <button
                onClick={() => setBusca("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Botões Flutuantes de Zoom e Reset */}
      <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6 z-30 flex flex-col gap-1 bg-slate-950/90 p-1 sm:p-1.5 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-md">
        <button
          onClick={() => setZoom((z) => Math.min(z + 0.25, 2.5))}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-850 rounded-xl transition-colors cursor-pointer"
          title="Aproximar mapa"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(z - 0.25, 0.75))}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-850 rounded-xl transition-colors cursor-pointer"
          title="Afastar mapa"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={resetZoomPan}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-850 rounded-xl transition-colors cursor-pointer"
          title="Redefinir visualização"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Resumo UF Selecionada no Mobile (Modo Coroplético / Toque) */}
      {modoVisualizacao === "coropletico" && filtroUf !== "todas" && (
        <div className="md:hidden absolute bottom-16 left-16 right-3 z-30 bg-slate-950/95 border border-sky-700/70 rounded-xl p-3 shadow-2xl backdrop-blur-md text-xs space-y-1">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1">
            <span className="font-bold text-white">
              {DADOS_UFS_BRASIL.find((u) => u.sigla === filtroUf)?.nome || filtroUf} ({filtroUf})
            </span>
            <button
              type="button"
              onClick={() => setFiltroUf("todas")}
              className="text-[10px] text-sky-400 underline cursor-pointer"
            >
              Limpar UF
            </button>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>{densidadePorUf[filtroUf]?.apreensoes || 0} ocorrência(s)</span>
            <span className="font-mono font-bold text-sky-300">
              {(densidadePorUf[filtroUf]?.unidades || 0).toLocaleString("pt-BR")} un
            </span>
          </div>
        </div>
      )}

      {/* Botão Legenda Compacta Mobile (< md) */}
      <div className="md:hidden absolute bottom-3 right-3 z-30 flex flex-col items-end gap-2">
        {mobileLegendaAberta && (
          <div className="bg-slate-950/95 border border-slate-800 rounded-2xl p-3 shadow-2xl backdrop-blur-md text-[11px] space-y-1.5 min-w-[195px] animate-fade-in">
            {modoVisualizacao === "marcadores" ? (
              <>
                <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span><span className="text-slate-200">Apreensão Física</span></div>
                <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span><span className="text-slate-200">Medida Regulatória</span></div>
                <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span><span className="text-slate-200">Mandado Judicial</span></div>
                <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span><span className="text-purple-300">Peptídeos Fora Núcleo</span></div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-rose-600"></span><span className="text-slate-200">Crítica (&gt;2.500 un)</span></div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-orange-600"></span><span className="text-slate-200">Alta (&gt;1.000 un)</span></div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-sky-600"></span><span className="text-slate-200">Moderada (Ativa)</span></div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-slate-800"></span><span className="text-slate-400">Sem Registro</span></div>
              </>
            )}
          </div>
        )}
        <button
          type="button"
          onClick={() => setMobileLegendaAberta((v) => !v)}
          className="px-3 py-1.5 bg-slate-950/90 border border-slate-800 text-slate-300 text-[11px] font-semibold rounded-xl shadow-xl backdrop-blur-md flex items-center gap-1.5 cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          <span>Legenda</span>
        </button>
      </div>

      {/* Badge de Total de Ocorrências Ativas */}
      <div className="absolute bottom-6 right-6 z-20 hidden md:flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-slate-400 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>
          <strong className="text-white">{eventosFiltrados.length}</strong> evento(s) filtrado(s) em todo o Brasil
        </span>
      </div>

      {/* ÁREA DO MAPA CARTOGRÁFICO INTERATIVO (SVG VETORIAL SIRGAS 2000) */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="flex-1 w-full h-full relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] overflow-hidden"
      >
        {loading ? (
          <div className="flex flex-col items-center gap-3 text-slate-400 px-4 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-sky-400" />
            <span className="text-xs font-mono">Carregando malha territorial e ocorrências fiscais...</span>
          </div>
        ) : (
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: isDragging ? "none" : "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="relative w-[min(92vw,520px)] h-[min(92vw,520px)] sm:w-[640px] sm:h-[640px] lg:w-[780px] lg:h-[780px] flex items-center justify-center shrink-0"
          >
            <svg
              viewBox="0 0 800 800"
              className="w-full h-full filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <filter id="glow-marker" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="glow-peptide" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* RENDERIZAÇÃO DAS 27 UNIDADES FEDERATIVAS COM DELIMITAÇÃO PRECISA */}
              {DADOS_UFS_BRASIL.map((uf) => {
                const dadosUf = densidadePorUf[uf.sigla];
                const isHovered = hoverUf === uf.sigla;
                const isSelectedUf = filtroUf === uf.sigla;
                const isCoropletico = modoVisualizacao === "coropletico";

                const fillCor = isCoropletico
                  ? getCorUfCoropletico(uf.sigla)
                  : isSelectedUf
                  ? "#1e293b"
                  : isHovered
                  ? "#172338"
                  : "#091120";

                const strokeCor = isSelectedUf
                  ? "#38bdf8"
                  : isHovered
                  ? "#60a5fa"
                  : isCoropletico
                  ? "rgba(15, 23, 42, 0.9)"
                  : "#2b3d56";

                const strokeWidth = isSelectedUf ? "2.8" : isHovered ? "2.2" : "1.3";

                return (
                  <g
                    key={uf.sigla}
                    onMouseEnter={() => setHoverUf(uf.sigla)}
                    onMouseLeave={() => setHoverUf(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFiltroUf(filtroUf === uf.sigla ? "todas" : uf.sigla);
                    }}
                    className="cursor-pointer transition-colors"
                  >
                    <path
                      d={uf.path}
                      fill={fillCor}
                      stroke={strokeCor}
                      strokeWidth={strokeWidth}
                      className="transition-all duration-200"
                    />
                    {/* Sigla no Centroide da UF */}
                    <text
                      x={uf.cx}
                      y={uf.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={`text-[9.5px] font-mono select-none pointer-events-none transition-colors ${
                        isSelectedUf
                          ? "fill-sky-300 font-extrabold text-[11px]"
                          : isHovered
                          ? "fill-sky-200 font-bold text-[10.5px]"
                          : isCoropletico && dadosUf?.apreensoes > 0
                          ? "fill-white font-bold"
                          : "fill-slate-400 font-semibold"
                      }`}
                      fillOpacity={isCoropletico && dadosUf?.apreensoes > 0 ? "1" : "0.85"}
                    >
                      {uf.sigla}
                    </text>
                  </g>
                );
              })}

              {/* RENDERIZAÇÃO DE MARCADORES PONTUAIS (MODO MARCADORES) */}
              {modoVisualizacao === "marcadores" &&
                eventosFiltrados.map((ev) => {
                  const { x, y } = converterCoordsParaSvg(ev.lat, ev.lng, ev.uf_sigla);
                  const isFisica = ev.camada === "fisica";
                  const isJudicial = ev.camada === "judicial";
                  const isSelected = eventoSelecionado?.id === ev.id;
                  const temForaNucleo = ev.produtos.some((p) => p.categoria === "peptideo_fora_nucleo");
                  const temGlp1 = ev.produtos.some((p) => p.categoria === "nucleo_glp1");
                  const temParaguaia = ev.produtos.some((p) => isMarcaParaguaia(p.marca) || isMarcaParaguaia(p.nome));

                  const pinColor = isFisica
                    ? "#f43f5e" // rose
                    : isJudicial
                    ? "#818cf8" // indigo
                    : "#f59e0b"; // amber

                  return (
                    <g
                      key={ev.id}
                      transform={`translate(${x}, ${y})`}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setEventoSelecionado(ev);
                      }}
                      className="cursor-pointer group"
                    >
                      {/* Área de Clique Confortável (Hit Target) */}
                      <circle r="22" fill="transparent" className="cursor-pointer" />

                      {/* Efeito Pulse para Apreensões Físicas */}
                      {isFisica && (
                        <circle
                          r={isSelected ? "19" : "13"}
                          fill="none"
                          stroke={temForaNucleo ? "#a855f7" : pinColor}
                          strokeWidth="1.5"
                          opacity="0.6"
                          className="animate-ping"
                        />
                      )}

                      {/* Halo Violeta de Destaque para Peptídeos Fora do Núcleo */}
                      {temForaNucleo && (
                        <circle
                          r={isSelected ? "16" : "11"}
                          fill="none"
                          stroke="#a855f7"
                          strokeWidth={isSelected ? "2.5" : "1.8"}
                          strokeDasharray={temGlp1 ? "3 2" : "none"}
                          filter="url(#glow-peptide)"
                          opacity="0.85"
                          className="transition-all duration-200 group-hover:scale-125"
                        />
                      )}

                      {/* Círculo de Fundo */}
                      <circle
                        r={isSelected ? "12" : "8"}
                        fill="#090d16"
                        stroke={pinColor}
                        strokeWidth={isSelected ? "3" : "2"}
                        filter="url(#glow-marker)"
                        className="transition-all duration-200 group-hover:scale-125"
                      />

                      {/* Ponto Central */}
                      <circle
                        r={isSelected ? "5" : "3.5"}
                        fill={pinColor}
                        className="transition-all duration-200"
                      />

                      {/* Ponto indicador de Peptídeo Fora do Núcleo */}
                      {temForaNucleo && (
                        <circle
                          cx="6"
                          cy="-6"
                          r="3.5"
                          fill="#a855f7"
                          stroke="#090d16"
                          strokeWidth="1.2"
                        />
                      )}

                      {/* Ponto indicador de Caneta Paraguaia / Clandestina */}
                      {temParaguaia && (
                        <circle
                          cx="-6"
                          cy="-6"
                          r="3.5"
                          fill="#f59e0b"
                          stroke="#090d16"
                          strokeWidth="1.2"
                        />
                      )}
                    </g>
                  );
                })}
            </svg>
          </div>
        )}

        {/* Tooltip Hover no Modo Coroplético com Discriminação de Substâncias */}
        {modoVisualizacao === "coropletico" && hoverUf && (
          <div
            style={{ top: mousePos.y + 16, left: mousePos.x + 16 }}
            className="fixed pointer-events-none z-50 px-3.5 py-2.5 bg-slate-950/95 border border-slate-700 text-slate-100 rounded-xl shadow-2xl backdrop-blur-md max-w-xs animate-fade-in"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-1.5 mb-1.5">
              <span className="font-bold text-xs text-white">
                {DADOS_UFS_BRASIL.find((u) => u.sigla === hoverUf)?.nome || hoverUf} ({hoverUf})
              </span>
              <span className="text-[10px] px-1.5 py-0.2 bg-slate-900 border border-slate-700 rounded text-slate-300 font-mono">
                {densidadePorUf[hoverUf]?.apreensoes || 0} caso(s)
              </span>
            </div>
            <div className="space-y-1.5 text-[11px] text-slate-300">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400">Total Unidades:</span>
                <span className="font-bold text-white font-mono">
                  {(densidadePorUf[hoverUf]?.unidades || 0).toLocaleString("pt-BR")}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pl-2 border-l border-sky-500/40">
                <span className="text-slate-400">Núcleo GLP-1:</span>
                <span className="font-semibold text-sky-400 font-mono">
                  {(densidadePorUf[hoverUf]?.glp1Unidades || 0).toLocaleString("pt-BR")} un
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pl-2 border-l border-purple-500/40">
                <span className="text-slate-400">Peptídeos Fora Núcleo:</span>
                <span className="font-semibold text-purple-400 font-mono">
                  {(densidadePorUf[hoverUf]?.peptideoUnidades || 0).toLocaleString("pt-BR")} un
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-1 border-t border-slate-800">
                <span className="text-slate-400">Status Fiscal:</span>
                <span
                  className={`font-semibold text-[10px] uppercase ${
                    (densidadePorUf[hoverUf]?.apreensoes || 0) >= 3
                      ? "text-rose-400"
                      : (densidadePorUf[hoverUf]?.apreensoes || 0) >= 1
                      ? "text-sky-400"
                      : "text-slate-500"
                  }`}
                >
                  {(densidadePorUf[hoverUf]?.apreensoes || 0) >= 3
                    ? "Densidade Crítica"
                    : (densidadePorUf[hoverUf]?.apreensoes || 0) >= 1
                    ? "Densidade Ativa"
                    : "Sem Registro"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Legenda Inferior Cartográfica */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-5 bg-slate-950/85 px-4 py-2 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-md text-xs text-slate-400">
          {modoVisualizacao === "marcadores" ? (
            <>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]"></span>
                <span className="text-slate-300 font-medium">Apreensão Física</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
                <span className="text-slate-300 font-medium">Medida Regulatória (DOU)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_8px_#818cf8]"></span>
                <span className="text-slate-300 font-medium">Mandado Judicial</span>
              </div>
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]"></span>
                <span className="text-purple-300 font-medium">+ Peptídeos Fora Núcleo</span>
              </div>
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
                <span className="text-amber-300 font-medium">+ Canetas Paraguaias</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-rose-600"></span>
                <span className="text-slate-300 font-medium">Crítica (&gt;2.500 un)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-orange-600"></span>
                <span className="text-slate-300 font-medium">Alta (&gt;1.000 un)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-sky-600"></span>
                <span className="text-slate-300 font-medium">Moderada (Ativa)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-800"></span>
                <span className="text-slate-500">Sem Registro</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* DRAWER LATERAL DE DETALHES DO EVENTO SELECIONADO (Tela cheia no mobile, sidebar no desktop) */}
      {eventoSelecionado && (
        <aside className="fixed inset-0 sm:static sm:inset-auto w-full sm:w-96 h-full bg-slate-950/98 sm:bg-slate-950/95 border-l border-slate-800 p-4 sm:p-6 flex flex-col justify-between shadow-2xl backdrop-blur-xl overflow-y-auto animate-fade-in z-50 sm:z-40 relative">
          {/* Botão de Fechamento Flutuante Rápido */}
          <button
            onClick={() => setEventoSelecionado(null)}
            className="absolute top-4 right-4 z-50 px-2.5 py-1.5 rounded-xl bg-slate-900/95 hover:bg-rose-950/90 text-slate-300 hover:text-rose-300 border border-slate-700/80 hover:border-rose-700/80 transition-all shadow-xl cursor-pointer group flex items-center gap-1.5"
            title="Fechar identificação do evento (Esc)"
            aria-label="Fechar identificação do evento"
          >
            <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200 text-slate-400 group-hover:text-rose-300" />
            <span className="text-[11px] font-medium tracking-wide">Fechar</span>
          </button>

          <div>
            {/* Topbar do Drawer */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 pr-20">
              <div>
                <span className="text-xs font-mono text-sky-400 font-bold">
                  {eventoSelecionado.codigo_publico}
                </span>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-1.5 mt-0.5">
                  {eventoSelecionado.municipio}, {eventoSelecionado.uf_sigla}
                </h3>
              </div>
            </div>

            {/* Ações e Metadados do Evento */}
            <div className="space-y-4">
              {/* Botão de Link para Página Permanente */}
              <div className="flex items-center gap-2">
                <Link
                  href={`/eventos/${eventoSelecionado.codigo_publico}`}
                  className="flex-1 py-2 px-3 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center justify-between shadow-lg shadow-sky-900/30 transition-all group cursor-pointer"
                >
                  <span>Registro Permanente & ABNT</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

                <button
                  onClick={() => handleCopyAbnt(eventoSelecionado)}
                  className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl transition-colors cursor-pointer"
                  title="Copiar citação formatada"
                >
                  {copiado ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Alerta de Marca Paraguaia / Clandestina */}
              {eventoSelecionado.produtos.some((p) => isMarcaParaguaia(p.marca) || isMarcaParaguaia(p.nome)) && (
                <div className="bg-amber-950/40 border border-amber-800/80 rounded-xl p-3 flex items-start gap-2.5 shadow-lg">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-200/90 leading-relaxed">
                    <strong className="text-amber-300 font-semibold">Alerta Sanitário - Marca Paraguaia / Clandestina:</strong> Este evento envolve canetas emagrecedoras sem registro sanitário com medidas de apreensão e recolhimento determinadas pela ANVISA (Resoluções-RE).
                  </div>
                </div>
              )}

              {/* Data e Localização */}
              <div className="bg-slate-900/70 border border-slate-800 p-3 rounded-xl space-y-1 text-xs">
                <div className="text-slate-400 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" /> Data do Fato
                  </span>
                  <span className="text-slate-200 font-medium">{eventoSelecionado.data_fato}</span>
                </div>
                {eventoSelecionado.local_descricao && (
                  <div className="text-slate-400 flex items-start justify-between pt-1 border-t border-slate-800/60">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" /> Local
                    </span>
                    <span className="text-slate-300 text-right text-[11px] max-w-[200px] truncate">
                      {eventoSelecionado.local_descricao}
                    </span>
                  </div>
                )}
              </div>

              {/* Produtos e Substâncias com Detalhamento de Forma Farmacêutica */}
              <div>
                <span className="text-xs text-slate-400 flex items-center gap-1 mb-1.5">
                  <Package className="w-3.5 h-3.5 text-slate-500" /> Produtos & Substâncias Identificadas
                </span>
                <div className="space-y-2">
                  {eventoSelecionado.produtos.map((p, i) => (
                    <div
                      key={i}
                      className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl text-xs space-y-1.5"
                    >
                      <div className="flex flex-col gap-1.5">
                        <span className="font-semibold text-slate-200 leading-snug">{p.nome}</span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                              p.categoria === "nucleo_glp1"
                                ? "bg-sky-950 text-sky-400 border border-sky-800"
                                : "bg-purple-950 text-purple-300 border border-purple-800"
                            }`}
                          >
                            {p.categoria === "nucleo_glp1" ? "Núcleo GLP-1" : "Peptídeo Fora Núcleo"}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 flex items-center gap-1 ${
                              p.origem_fabricacao === "nacional"
                                ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                                : "bg-sky-950 text-sky-300 border border-sky-800"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full inline-block ${
                                p.origem_fabricacao === "nacional" ? "bg-emerald-400 animate-pulse" : "bg-sky-400"
                              }`}
                            />
                            {p.origem_fabricacao === "nacional" ? "Fabricação Nacional" : "Fabricado no Exterior"}
                          </span>
                        </div>
                      </div>
                      {p.marca && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <span className="text-slate-400 text-[11px]">Marca:</span>
                          <span className={`text-[11px] font-semibold ${
                            isMarcaParaguaia(p.marca)
                              ? "text-amber-300 bg-amber-950/70 px-1.5 py-0.5 rounded border border-amber-800"
                              : isMarcaRegularAnvisa(p.marca)
                              ? "text-sky-300 bg-sky-950/60 px-1.5 py-0.5 rounded border border-sky-800/80"
                              : "text-slate-200"
                          }`}>
                            {isMarcaRegularAnvisa(p.marca) ? formatarMarcaComRessalva(p.marca) : p.marca}
                          </span>
                          {isMarcaRegularAnvisa(p.marca || p.nome) && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-950/90 text-amber-300 font-bold border border-amber-800/90 tracking-wider">
                              LOTE FALSIFICADO • MARCA REGULAR ANVISA
                            </span>
                          )}
                          {isMarcaParaguaia(p.marca) && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 font-bold border border-rose-800 tracking-wider">
                              PARAGUAIA / CLANDESTINA
                            </span>
                          )}
                        </div>
                      )}
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>Princípio Ativo: <strong className="text-slate-300 font-medium">{p.principio_ativo}</strong></span>
                        {p.forma_farmaceutica && (
                          <span className="px-1.5 py-0.2 bg-slate-800 text-slate-300 rounded text-[9.5px] border border-slate-700">
                            {p.forma_farmaceutica}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[11px] pt-0.5 border-t border-slate-800/60">
                        <span className="text-slate-400">Origem Declarada / Fiscal:</span>
                        <span className={`font-semibold ${
                          p.origem_fabricacao === "nacional" ? "text-emerald-300" : "text-sky-300"
                        }`}>
                          {p.origem_fabricacao === "nacional"
                            ? "Nacional (Manipulação / Envase Clandestino)"
                            : "Exterior (Importação Ilegal / Contrabando Aduaneiro)"}
                        </span>
                      </div>
                      <div className="text-sky-400 font-bold text-xs pt-0.5">
                        {p.quantidade.toLocaleString("pt-BR")} {p.unidade.replace("_", " ")}(s)
                      </div>
                      {p.situacao && (
                        <div className={`text-[10px] pt-0.5 ${isMarcaParaguaia(p.marca) || isMarcaParaguaia(p.nome) ? "text-amber-300 font-medium bg-slate-950/60 p-1.5 rounded border border-amber-900/40" : "text-amber-400/90"}`}>
                          {p.situacao}
                        </div>
                      )}
                      {isMarcaRegularAnvisa(p.marca || p.nome) && (
                        <div className="text-[10px] text-amber-300/90 bg-amber-950/30 p-2 rounded-lg border border-amber-900/50 leading-relaxed mt-1">
                          <strong>Esclarecimento Sanitário:</strong> O medicamento de referência possui registro regular no Brasil perante a ANVISA. O auto de infração/apreensão refere-se especificamente a <strong>lotes falsificados, adulterados ou contrabandeados</strong>.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Órgãos Atuantes */}
              {eventoSelecionado.orgaos && eventoSelecionado.orgaos.length > 0 && (
                <div>
                  <span className="text-xs text-slate-400 flex items-center gap-1 mb-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-500" /> Órgãos Atuantes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {eventoSelecionado.orgaos.map((org, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300 font-medium"
                        title={org.nome}
                      >
                        {org.sigla} ({org.papel})
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Resumo Factual */}
              <div>
                <span className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                  <FileText className="w-3.5 h-3.5 text-slate-500" /> Resumo Factual Auditável
                </span>
                <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed">
                  {eventoSelecionado.resumo}
                </p>
              </div>

              {/* Fontes Oficiais & Auditabilidade com Link Exato e Completo */}
              <div className="pt-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                    Fontes Oficiais & Auditabilidade
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded-full border border-slate-800 font-mono">
                    {eventoSelecionado.fontes.length} fonte{eventoSelecionado.fontes.length > 1 ? "s" : ""}
                  </span>
                </div>

                <div className="space-y-3">
                  {eventoSelecionado.fontes.map((f, i) => (
                    <div
                      key={i}
                      className="p-3 bg-slate-900/90 border border-slate-800 hover:border-sky-700/60 rounded-xl text-xs space-y-2 transition-all shadow-sm group"
                    >
                      {/* Cabeçalho da Fonte: Badge Tipo + Veículo + Data */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9.5px] uppercase font-bold shrink-0 ${
                              f.tipo === "primaria"
                                ? "bg-emerald-950 text-emerald-400 border border-emerald-800/80"
                                : "bg-sky-950 text-sky-400 border border-sky-800/80"
                            }`}
                          >
                            {f.tipo === "primaria" ? "Oficial / Primária" : "Secundária"}
                          </span>
                          <span className="font-semibold text-slate-200 text-xs truncate">
                            {f.nome || f.veiculo}
                          </span>
                        </div>
                        {f.data && (
                          <span className="text-[10px] text-slate-400 shrink-0 flex items-center gap-1 font-mono">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            {f.data}
                          </span>
                        )}
                      </div>

                      {/* Título da Notícia / Despacho */}
                      {f.titulo && (
                        <p className="text-[11.5px] text-slate-300 font-medium leading-snug line-clamp-2">
                          {f.titulo}
                        </p>
                      )}

                      {/* Hiperlink Exato & URL Completa com Abertura em Nova Guia */}
                      <div className="bg-slate-950/90 p-2.5 rounded-lg border border-slate-800/90 space-y-1.5">
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span className="font-medium text-slate-400">Link exato da publicação:</span>
                          <button
                            type="button"
                            onClick={(e) => handleCopyUrl(f.url, i, e)}
                            className="text-slate-400 hover:text-sky-300 flex items-center gap-1 transition-colors cursor-pointer px-1 py-0.5 rounded bg-slate-900 border border-slate-800"
                            title="Copiar URL completa"
                          >
                            {copiouUrlIndex === i ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-[10px] text-emerald-400 font-medium">Copiado!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Link Clicável Direto para Nova Guia com URL Completa Visível */}
                        <a
                          href={f.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start gap-1.5 text-[10.5px] text-sky-400 hover:text-sky-300 group/link transition-colors font-mono break-all leading-relaxed"
                          title="Abrir notícia original em nova guia"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5 text-sky-400 group-hover/link:text-sky-200 shrink-0 mt-0.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                          <span className="underline underline-offset-2 decoration-sky-500/40 group-hover/link:decoration-sky-300">
                            {f.url}
                          </span>
                        </a>

                        {/* Botão de Ação Primária para Abertura em Nova Guia */}
                        <a
                          href={f.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full mt-1.5 py-1.5 px-2.5 bg-sky-950/70 hover:bg-sky-900/70 text-sky-300 hover:text-white border border-sky-800/70 hover:border-sky-500 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                        >
                          <span>Acessar Notícia Oficial na Íntegra</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      {/* Hash SHA-256 de Auditabilidade */}
                      {f.sha256 && (
                        <div className="text-[9.5px] font-mono text-slate-500 pt-0.5 flex items-center justify-between">
                          <span className="truncate" title={f.sha256}>
                            SHA-256: {f.sha256.slice(0, 24)}...
                          </span>
                          <span className="text-[9px] text-emerald-500/80 font-sans font-medium shrink-0 flex items-center gap-0.5">
                            <Check className="w-2.5 h-2.5" /> íntegro
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Rodapé do Drawer com Ação de Fechar Explícita */}
          <div className="mt-6 pt-3 border-t border-slate-800 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Score de Confiança</span>
              <span className="font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                {Math.round(eventoSelecionado.confianca * 100)}%
              </span>
            </div>
            <button
              onClick={() => setEventoSelecionado(null)}
              className="w-full py-2.5 px-3 bg-slate-900 hover:bg-slate-850 active:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
            >
              <X className="w-4 h-4 text-slate-400" />
              <span>Fechar Identificação do Evento</span>
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
