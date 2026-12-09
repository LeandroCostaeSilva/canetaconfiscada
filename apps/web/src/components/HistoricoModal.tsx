"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { BarChart3, X, Download, TrendingUp, ShieldAlert, Sparkles, Filter, Loader2, Calendar } from "lucide-react";
import { ItemSerieHistorica } from "@/types";

const MESES_ABR: Record<string, string> = {
  "01": "Jan",
  "02": "Fev",
  "03": "Mar",
  "04": "Abr",
  "05": "Mai",
  "06": "Jun",
  "07": "Jul",
  "08": "Ago",
  "09": "Set",
  "10": "Out",
  "11": "Nov",
  "12": "Dez",
};

const MESES_EXTENSO: Record<string, string> = {
  "01": "Janeiro",
  "02": "Fevereiro",
  "03": "Março",
  "04": "Abril",
  "05": "Maio",
  "06": "Junho",
  "07": "Julho",
  "08": "Agosto",
  "09": "Setembro",
  "10": "Outubro",
  "11": "Novembro",
  "12": "Dezembro",
};

// Formatação amigável para o eixo da abscissa (X)
const formatarMesAbscissa = (valor: string) => {
  if (!valor) return "";
  const partes = valor.split("-");
  if (partes.length === 2) {
    const [ano, mes] = partes;
    const nomeMes = MESES_ABR[mes] || mes;
    return `${nomeMes}/${ano.slice(2)}`;
  }
  return valor;
};

// Formatação para tooltip detalhado
const formatarMesTooltip = (valor: string) => {
  if (!valor) return "";
  const partes = valor.split("-");
  if (partes.length === 2) {
    const [ano, mes] = partes;
    const nomeMes = MESES_EXTENSO[mes] || mes;
    return `${nomeMes} de ${ano}`;
  }
  return valor;
};

// Tooltip personalizado detalhando canetas paraguaias, marcas regulares e peptídeos
interface TooltipPayloadItem {
  payload: ItemSerieHistorica;
}

const CustomTooltipCategoria = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}) => {
  if (active && payload && payload.length) {
    const item: ItemSerieHistorica = payload[0].payload;
    const totalMes = item.unidades_nucleo_glp1 + item.unidades_peptideos_fora_nucleo;
    return (
      <div className="bg-[#0b1329] border border-slate-800 p-3 sm:p-3.5 rounded-xl shadow-2xl text-xs space-y-2 min-w-[240px] sm:min-w-[310px] max-w-[88vw]">
        <div className="font-bold text-slate-100 border-b border-slate-800 pb-1.5 flex justify-between items-center">
          <span>{formatarMesTooltip(item.mes)}</span>
          <span className="text-[10px] text-slate-400 font-normal">{item.total_eventos} ações registradas</span>
        </div>
        <div className="space-y-1.5 text-[11px]">
          <div className="flex justify-between items-center text-amber-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />
              Canetas Paraguaias (GLP-1):
            </span>
            <span className="font-mono font-bold">{item.unidades_canetas_paraguaias.toLocaleString("pt-BR")} un</span>
          </div>
          <div className="flex justify-between items-center text-sky-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
              Lotes Falsificados Regulares (GLP-1):
            </span>
            <span className="font-mono font-bold">{item.unidades_marcas_regulares_falsificadas.toLocaleString("pt-BR")} un</span>
          </div>
          <div className="flex justify-between items-center text-emerald-300 font-semibold border-t border-slate-800/80 pt-1">
            <span>Subtotal Núcleo GLP-1:</span>
            <span className="font-mono font-bold">{item.unidades_nucleo_glp1.toLocaleString("pt-BR")} un</span>
          </div>
          <div className="flex justify-between items-center text-indigo-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-400 inline-block" />
              Peptídeos Fora do Núcleo:
            </span>
            <span className="font-mono font-bold">{item.unidades_peptideos_fora_nucleo.toLocaleString("pt-BR")} un</span>
          </div>
          <div className="flex justify-between items-center text-slate-100 font-bold border-t border-slate-700 pt-1 mt-1 text-xs">
            <span>Total Confiscado no Mês:</span>
            <span className="font-mono text-sky-300 font-bold">{totalMes.toLocaleString("pt-BR")} un</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// Tooltip personalizado detalhando Fabricação Nacional vs Fabricados no Exterior
const CustomTooltipOrigem = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}) => {
  if (active && payload && payload.length) {
    const item: ItemSerieHistorica = payload[0].payload;
    const totalMes = (item.unidades_fabricacao_nacional || 0) + (item.unidades_fabricacao_exterior || 0);
    const pctExt = totalMes > 0 ? (((item.unidades_fabricacao_exterior || 0) / totalMes) * 100).toFixed(1) : "0";
    const pctNac = totalMes > 0 ? (((item.unidades_fabricacao_nacional || 0) / totalMes) * 100).toFixed(1) : "0";

    return (
      <div className="bg-[#0b1329] border border-slate-800 p-3.5 rounded-xl shadow-2xl text-xs space-y-2 min-w-[330px]">
        <div className="font-bold text-slate-100 border-b border-slate-800 pb-1.5 flex justify-between items-center">
          <span>{formatarMesTooltip(item.mes)}</span>
          <span className="text-[10px] text-slate-400 font-normal">{item.total_eventos} ações fiscais</span>
        </div>
        <div className="space-y-1.5 text-[11px]">
          <div className="flex justify-between items-center text-sky-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
              Fabricados no Exterior:
            </span>
            <span className="font-mono font-bold">
              {(item.unidades_fabricacao_exterior || 0).toLocaleString("pt-BR")} un ({pctExt}%)
            </span>
          </div>
          <div className="flex justify-between items-center text-emerald-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
              Fabricação Nacional:
            </span>
            <span className="font-mono font-bold">
              {(item.unidades_fabricacao_nacional || 0).toLocaleString("pt-BR")} un ({pctNac}%)
            </span>
          </div>
          <div className="flex justify-between items-center text-slate-100 font-bold border-t border-slate-700 pt-1 mt-1 text-xs">
            <span>Total Confiscado no Mês:</span>
            <span className="font-mono text-sky-300 font-bold">{totalMes.toLocaleString("pt-BR")} un</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

interface HistoricoModalProps {
  triggerClassName?: string;
}

export default function HistoricoModal({ triggerClassName }: HistoricoModalProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<ItemSerieHistorica[]>([]);
  const [visao, setVisao] = useState<"categoria" | "origem">("categoria");
  const [kpis, setKpis] = useState({
    totalUnidades: 0,
    totalEventos: 0,
    totalCanetasParaguaias: 0,
    totalMarcasRegulares: 0,
    totalPeptideosForaNucleo: 0,
    totalFabricacaoNacional: 0,
    totalFabricacaoExterior: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const carregarDados = async () => {
    setLoading(true);
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
    const endpoint = isStatic
      ? `${basePath}/static-api/serie-12m.json`
      : `${basePath}/api/v1/serie-12m?_t=${Date.now()}`;
    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      const json = await res.json();
      setDados(json.dados || []);
      setKpis({
        totalUnidades: json.total_periodo_unidades || 0,
        totalEventos: json.total_periodo_eventos || 0,
        totalCanetasParaguaias: json.total_canetas_paraguaias || 0,
        totalMarcasRegulares: json.total_marcas_regulares_falsificadas || 0,
        totalPeptideosForaNucleo: json.total_peptideos_fora_nucleo || 0,
        totalFabricacaoNacional: json.total_fabricacao_nacional || 0,
        totalFabricacaoExterior: json.total_fabricacao_exterior || 0,
      });
    } catch (err) {
      console.error("Erro ao carregar dados históricos:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (dados.length === 0) {
      carregarDados();
    }
  };

  const exportarCSV = () => {
    if (dados.length === 0) return;
    const header = "Mes,MesFormatado,TotalEventos,CanetasParaguaiasGLP1,LotesFalsificadosMarcasRegularesGLP1,TotalNucleoGLP1,PeptideosForaNucleo,TotalGeralUnidades,FabricacaoNacional,FabricadosExterior\n";
    const rows = dados
      .map(
        (d) =>
          `${d.mes},${formatarMesAbscissa(d.mes)},${d.total_eventos},${d.unidades_canetas_paraguaias},${d.unidades_marcas_regulares_falsificadas},${d.unidades_nucleo_glp1},${d.unidades_peptideos_fora_nucleo},${d.unidades_nucleo_glp1 + d.unidades_peptideos_fora_nucleo},${d.unidades_fabricacao_nacional || 0},${d.unidades_fabricacao_exterior || 0}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `radar-glp1-historico-12-meses-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const modalConteudo = isOpen && (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="bg-slate-900 border border-slate-800 text-slate-100 w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[94dvh]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-800 bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="p-2 bg-sky-500/10 rounded-xl text-sky-400 border border-sky-500/20 shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-bold text-slate-100 flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="truncate">Evolução Histórica de Apreensões</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 bg-sky-950 text-sky-400 border border-sky-800 rounded-full shrink-0">
                  Últimos 12 Meses
                </span>
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 line-clamp-1">
                Acompanhamento temporal mensal de canetas do núcleo GLP-1 e peptídeos ampliados
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-slate-700 shrink-0"
            title="Fechar gráfico (Esc)"
            aria-label="Fechar gráfico histórico"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corpo com Scroll para Viewports Reduzidas */}
        <div className="overflow-y-auto flex-1 flex flex-col">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-4 py-3.5 sm:px-6 sm:py-4 bg-slate-950/40 border-b border-slate-800/80 shrink-0">
            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <span className="text-xs text-slate-400">Total de Unidades Confiscadas</span>
              <div className="text-2xl font-bold text-sky-400 mt-0.5">
                {kpis.totalUnidades.toLocaleString("pt-BR")}
              </div>
              <div className="text-[11px] flex flex-col gap-0.5 mt-1.5 font-medium border-t border-slate-800/60 pt-1.5">
                <span className="text-amber-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                  <strong>{kpis.totalCanetasParaguaias.toLocaleString("pt-BR")}</strong> Canetas Paraguaias (GLP-1)
                </span>
                <span className="text-sky-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-500 inline-block" />
                  <strong>{kpis.totalMarcasRegulares.toLocaleString("pt-BR")}</strong> Lotes Falsificados (GLP-1)
                </span>
                <span className="text-indigo-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />
                  <strong>{kpis.totalPeptideosForaNucleo.toLocaleString("pt-BR")}</strong> Peptídeos Fora Núcleo
                </span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <span className="text-xs text-slate-400">Total de Eventos Registrados</span>
              <div className="text-2xl font-bold text-indigo-400 mt-0.5">
                {kpis.totalEventos.toLocaleString("pt-BR")}
              </div>
              <span className="text-[11px] text-slate-400 mt-0.5 block leading-relaxed">
                Apreensões em fronteiras, aeroportos, rodovias e medidas cautelares no DOU
              </span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <span className="text-xs text-slate-400">Status da Base e Rastreabilidade</span>
              <div className="text-lg font-semibold text-emerald-400 mt-1 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" /> 100% Auditável via ETL
              </div>
              <span className="text-[11px] text-slate-400 mt-0.5 block leading-relaxed">
                Dados oficiais consolidados com checagem de hash SHA-256 e links de fontes
              </span>
            </div>
          </div>

          {/* Controles do Gráfico */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 px-4 py-3 sm:px-6 border-b border-slate-800 bg-slate-900/40 shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-400 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5" /> Segmentar por:
              </span>
              <div className="grid grid-cols-2 sm:inline-flex p-1 bg-slate-950 border border-slate-800 rounded-lg gap-1">
                <button
                  onClick={() => setVisao("categoria")}
                  className={`px-2.5 sm:px-3 py-1.5 sm:py-1 text-[11px] sm:text-xs font-medium rounded-md transition-all cursor-pointer text-center ${
                    visao === "categoria"
                      ? "bg-sky-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className="hidden sm:inline">Canetas Paraguaias & GLP-1 vs Peptídeos</span>
                  <span className="sm:hidden">GLP-1 × Peptídeos</span>
                </button>
                <button
                  onClick={() => setVisao("origem")}
                  className={`px-2.5 sm:px-3 py-1.5 sm:py-1 text-[11px] sm:text-xs font-medium rounded-md transition-all cursor-pointer text-center ${
                    visao === "origem"
                      ? "bg-sky-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className="hidden sm:inline">Fabricação Nacional vs Fabricados no Exterior</span>
                  <span className="sm:hidden">Nacional × Exterior</span>
                </button>
              </div>
            </div>

            <button
              onClick={exportarCSV}
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 transition-colors cursor-pointer w-full sm:w-auto"
            >
              <Download className="w-3.5 h-3.5 text-sky-400" />
              <span>Exportar Série (CSV)</span>
            </button>
          </div>

          {/* Legenda Informativa dos Eixos (Abscissa e Ordenada) */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 pt-3 pb-1 text-[11px] text-slate-400 bg-slate-950/20">
            <div className="flex items-center gap-1.5 text-slate-300">
              <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>
                Eixo da Abscissa (Horizontal): <strong className="text-sky-300">Mês de Referência (Últimos 12 Meses)</strong>
              </span>
            </div>
            <div className="text-slate-400">
              Eixo da Ordenada (Vertical): <strong className="text-slate-300">Unidades de Medicamento</strong>
            </div>
          </div>

          {/* Área do Gráfico com Altura Responsiva */}
          <div className="p-3 sm:p-6 flex-1 min-h-[280px] sm:min-h-[380px] flex items-center justify-center">
            {loading ? (
              <div className="flex flex-col items-center gap-2 text-slate-400 text-sm">
                <Loader2 className="w-6 h-6 animate-spin text-sky-400" />
                <span>Carregando série temporal dos últimos 12 meses...</span>
              </div>
            ) : dados.length === 0 ? (
              <div className="text-slate-500 text-sm">Nenhum dado disponível no momento.</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                {visao === "categoria" ? (
                  <BarChart data={dados} margin={{ top: 12, right: 12, left: -8, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis
                      dataKey="mes"
                      stroke="#64748b"
                      tickLine={{ stroke: "#475569" }}
                      axisLine={{ stroke: "#334155" }}
                      tick={{ fill: "#cbd5e1", fontSize: 10, fontWeight: 500 }}
                      tickFormatter={formatarMesAbscissa}
                      interval={0}
                      angle={-25}
                      textAnchor="end"
                      height={48}
                    />
                    <YAxis
                      stroke="#64748b"
                      tickLine={{ stroke: "#475569" }}
                      axisLine={{ stroke: "#334155" }}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                    />
                    <Tooltip content={<CustomTooltipCategoria />} />
                    <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "14px" }} />
                    <Bar
                      dataKey="unidades_canetas_paraguaias"
                      name="Canetas Paraguaias (T36, Lipoless, TG, Tirzec, etc. - Núcleo GLP-1)"
                      fill="#f59e0b"
                      stackId="a"
                    />
                    <Bar
                      dataKey="unidades_marcas_regulares_falsificadas"
                      name="Lotes Falsificados de Marcas Regulares (Ozempic, Mounjaro, etc. - Núcleo GLP-1)"
                      fill="#0284c7"
                      stackId="a"
                    />
                    <Bar
                      dataKey="unidades_peptideos_fora_nucleo"
                      name="Peptídeos Fora do Núcleo GLP-1 (BPC-157, TB-500, GHK-Cu, MOTS-c, etc.)"
                      fill="#818cf8"
                      radius={[4, 4, 0, 0]}
                      stackId="a"
                    />
                  </BarChart>
                ) : (
                  <LineChart data={dados} margin={{ top: 12, right: 12, left: -8, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis
                      dataKey="mes"
                      stroke="#64748b"
                      tickLine={{ stroke: "#475569" }}
                      axisLine={{ stroke: "#334155" }}
                      tick={{ fill: "#cbd5e1", fontSize: 10, fontWeight: 500 }}
                      tickFormatter={formatarMesAbscissa}
                      interval={0}
                      angle={-25}
                      textAnchor="end"
                      height={48}
                    />
                    <YAxis
                      stroke="#64748b"
                      tickLine={{ stroke: "#475569" }}
                      axisLine={{ stroke: "#334155" }}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      tickFormatter={(v) => v.toLocaleString("pt-BR")}
                    />
                    <Tooltip content={<CustomTooltipOrigem />} />
                    <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "14px" }} />
                    <Line
                      type="monotone"
                      dataKey="unidades_fabricacao_exterior"
                      name="Fabricados no Exterior (Importação Ilegal / Contrabando Aduaneiro)"
                      stroke="#0284c7"
                      strokeWidth={2.8}
                      dot={{ r: 4, fill: "#0284c7" }}
                      activeDot={{ r: 6, fill: "#38bdf8" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="unidades_fabricacao_nacional"
                      name="Fabricação Nacional (Manipulação Irregular / Envase Clandestino Urbano)"
                      stroke="#10b981"
                      strokeWidth={2.8}
                      dot={{ r: 4, fill: "#10b981" }}
                      activeDot={{ r: 6, fill: "#34d399" }}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            )}
          </div>

          {/* Nota Regulatória Institucional */}
          <div className="p-3 bg-sky-950/30 border border-sky-900/60 rounded-xl flex items-start gap-2.5 text-[11px] text-slate-300">
            <span className="text-sky-400 font-bold shrink-0 mt-0.5">ℹ</span>
            <div className="leading-relaxed space-y-1">
              <p>
                <strong className="text-emerald-400">Distinção de Fabricação para Fiscalização:</strong> A inteligência fiscal categoriza os produtos em <strong>Fabricação Nacional</strong> (manipulação irregular em farmácias magistrais e envase artesanal clandestino urbano) versus <strong>Fabricados no Exterior</strong> (canetas paraguaias clandestinas, contrabando fronteiriço ou importação de peptídeos sem anuência sanitária).
              </p>
              <p>
                <strong className="text-amber-400">Canetas Paraguaias (Núcleo GLP-1):</strong> Produtos como <strong>T36</strong>, <strong>Lipoless</strong>, <strong>TG</strong>, <strong>Tirzec</strong>, <strong>Gluconex</strong>, <strong>Tirzedral</strong>, <strong>Synedica</strong>, <strong>Rapha</strong>, <strong>Slimex</strong> e <strong>Tirzemax</strong> são produzidos clandestinamente ou importados do Paraguai sem qualquer registro sanitário no Brasil (totalizando <strong>{kpis.totalCanetasParaguaias.toLocaleString("pt-BR")} unidades</strong> apreendidas e computadas nas colunas).
              </p>
              <p>
                <strong className="text-sky-300">Marcas com Registro Regular:</strong> Marcas comerciais como <strong>Ozempic®</strong>, <strong>Wegovy®</strong>, <strong>Rybelsus®</strong>, <strong>Mounjaro®</strong>, <strong>Saxenda®</strong> e <strong>Victoza®</strong> possuem registro regular e autorizado no Brasil pela ANVISA. As métricas e volumes deste histórico referem-se <strong>exclusivamente a lotes falsificados</strong> apreendidos pelas forças de segurança.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 text-xs text-slate-500 bg-slate-950/80 flex items-center justify-between shrink-0">
          <span>Fonte: Radar GLP-1 Brasil • Consolidação DOU, Receita Federal, PF, PRF, PC e VISAs</span>
          <span className="text-sky-400 font-mono">CC-BY 4.0 Dados Abertos</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Botão de Ação Rápida no Topo */}
      <button
        onClick={handleOpen}
        className={
          triggerClassName ||
          "flex items-center gap-2 px-3 sm:px-3.5 py-1.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-sky-950/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        }
        title="Visualizar evolução temporal de apreensões e medidas regulatórias"
      >
        <BarChart3 className="w-4 h-4 text-sky-200 shrink-0" />
        <span className="hidden sm:inline">Gráfico Histórico (12 Meses)</span>
        <span className="sm:hidden">Gráfico</span>
      </button>

      {/* Renderizado via Portal diretamente no body com z-[9999] */}
      {mounted && typeof document !== "undefined" && createPortal(modalConteudo || null, document.body)}
    </>
  );
}
