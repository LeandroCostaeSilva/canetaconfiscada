import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ShieldCheck,
  MapPin,
  Calendar,
  Package,
  FileText,
  ExternalLink,
  ChevronLeft,
  Quote,
  Building2,
  Lock,
  Share2,
} from "lucide-react";
import { getEventoPorCodigo, getEventos } from "@/lib/eventosService";
import { isMarcaRegularAnvisa, formatarMarcaComRessalva } from "@/lib/marcaUtils";
import BotoesCitacao from "./BotoesCitacao";

interface PageProps {
  params: Promise<{ codigo: string }>;
}

export async function generateStaticParams() {
  const eventos = await getEventos();
  return eventos.map((evento) => ({
    codigo: evento.codigo_publico,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { codigo } = await params;
  const evento = await getEventoPorCodigo(codigo);

  if (!evento) {
    return {
      title: `Registro ${codigo} | Radar GLP-1 Brasil`,
      description: "Registro de fiscalização de análogos de GLP-1 e peptídeos.",
    };
  }

  const produtosNomes = evento.produtos.map((p) => p.nome).join(", ");
  return {
    title: `${evento.codigo_publico} • ${evento.municipio}/${evento.uf_sigla} | Radar GLP-1 Brasil`,
    description: `Apreensão e medidas fiscais sobre ${produtosNomes} em ${evento.municipio}/${evento.uf_sigla} em ${evento.data_fato}.`,
    openGraph: {
      title: `${evento.codigo_publico} — ${evento.municipio}/${evento.uf_sigla}`,
      description: evento.resumo,
      type: "article",
    },
  };
}

export default async function EventoPage({ params }: PageProps) {
  const { codigo } = await params;
  const evento = await getEventoPorCodigo(codigo);

  if (!evento) {
    notFound();
  }

  const ano = evento.data_fato.slice(0, 4);
  const dataHoje = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const citacaoABNT = `RADAR GLP-1 BRASIL. Registro de Fiscalização ${evento.codigo_publico}: ${evento.municipio} - ${evento.uf_sigla}, ${evento.data_fato}. Disponível em: https://radar-glp1.org/eventos/${evento.codigo_publico}. Acesso em: ${dataHoje}.`;
  const citacaoAPA = `Radar GLP-1 Brasil. (${ano}). Enforcement Record ${evento.codigo_publico} (${evento.municipio}, Brazil). Retrieved from https://radar-glp1.org/eventos/${evento.codigo_publico}`;

  const isFisica = evento.camada === "fisica";
  const isJudicial = evento.camada === "judicial";

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 py-10 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-4xl space-y-8">
        {/* Topbar de Navegação */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar ao Mapa Nacional</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 bg-slate-900 border border-slate-700 text-slate-300 rounded-md font-mono">
              {evento.codigo_publico}
            </span>
          </div>
        </div>

        {/* Header do Evento */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider ${
                  isFisica
                    ? "bg-rose-950/80 border border-rose-800 text-rose-300"
                    : isJudicial
                    ? "bg-indigo-950/80 border border-indigo-800 text-indigo-300"
                    : "bg-amber-950/80 border border-amber-800 text-amber-300"
                }`}
              >
                {isFisica
                  ? "Apreensão Física"
                  : isJudicial
                  ? "Mandado Judicial"
                  : "Medida Regulatória"}
              </span>
              <span className="px-3 py-1 bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-semibold rounded-full">
                Score de Confiança: {Math.round(evento.confianca * 100)}%
              </span>
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Janela: Últimos 12 Meses
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            Fiscalização de Canetas e Peptídeos em {evento.municipio}/{evento.uf_sigla}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 mt-2">
            <span className="flex items-center gap-1.5 text-sky-400">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>
                {evento.local_descricao || `${evento.municipio} - ${evento.uf_sigla}`} (Precisão: {evento.precisao_geo})
              </span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Data do Fato: {evento.data_fato}</span>
            </span>
          </div>
        </div>

        {/* Detalhes dos Produtos e Órgãos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Produtos */}
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-sky-400" />
              Produtos e Substâncias Apreendidas
            </h2>
            <div className="space-y-3">
              {evento.produtos.map((p, i) => {
                const citaMarcaRegular = isMarcaRegularAnvisa(p.marca || p.nome);
                return (
                  <div key={i} className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-sm text-slate-200 block">{p.nome}</span>
                        {p.marca && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <span>Marca:</span>
                            <span className={`font-medium ${citaMarcaRegular ? "text-sky-300" : "text-slate-200"}`}>
                              {citaMarcaRegular ? formatarMarcaComRessalva(p.marca) : p.marca}
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="text-xs font-bold text-sky-400 font-mono shrink-0">
                        {p.quantidade.toLocaleString("pt-BR")} {p.unidade}(s)
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">
                      Princípio Ativo: <span className="text-slate-300 font-medium">{p.principio_ativo}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                            p.categoria === "nucleo_glp1"
                              ? "bg-sky-950 text-sky-400 border border-sky-800"
                              : "bg-indigo-950 text-indigo-400 border border-indigo-800"
                          }`}
                        >
                          {p.categoria === "nucleo_glp1" ? "Núcleo GLP-1" : "Peptídeo Ampliado"}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${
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
                        {citaMarcaRegular && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-950/80 text-amber-300 border border-amber-800/80">
                            LOTE FALSIFICADO • MARCA REGULAR ANVISA
                          </span>
                        )}
                      </div>
                      {p.situacao && (
                        <span className="text-amber-400/90 text-left sm:text-right break-words">{p.situacao}</span>
                      )}
                    </div>
                    {citaMarcaRegular && (
                      <div className="text-[10px] text-amber-300/90 bg-amber-950/30 p-2 rounded-lg border border-amber-900/50 leading-relaxed mt-1.5">
                        <strong>Nota Regulatória:</strong> Medicamento de referência devidamente registrado na ANVISA. A medida fiscal restringe-se única e exclusivamente a <strong>lotes falsificados, adulterados ou de procedência clandestina</strong>.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Atores / Órgãos */}
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-emerald-400" />
                Órgãos e Autoridades Atuantes
              </h2>
              <div className="space-y-3">
                {evento.orgaos && evento.orgaos.length > 0 ? (
                  evento.orgaos.map((org, i) => (
                    <div
                      key={i}
                      className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl flex items-center justify-between"
                    >
                      <div>
                        <div className="font-semibold text-sm text-slate-200">{org.nome}</div>
                        <div className="text-xs text-slate-400">Papel na operação: {org.papel}</div>
                      </div>
                      <span className="text-xs font-mono px-2 py-0.5 bg-slate-900 border border-slate-700 text-slate-300 rounded">
                        {org.sigla}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-500">Órgão oficial registrado no auto de apreensão.</div>
                )}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800/80 text-xs text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Conformidade com a Lei Geral de Proteção de Dados (LGPD)</span>
            </div>
          </div>
        </div>

        {/* Resumo Factual e Evidências */}
        <div className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-4">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            Resumo Factual Auditável
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            {evento.resumo}
          </p>

          <h3 className="text-sm font-bold text-slate-200 pt-2">
            Fontes Oficiais com Hash SHA-256 de Integridade
          </h3>
          <div className="space-y-2.5">
            {evento.fontes.map((f, i) => (
              <div
                key={i}
                className="p-3.5 bg-slate-950 border border-slate-800/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                        f.tipo === "primaria"
                          ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                          : "bg-slate-900 text-slate-400"
                      }`}
                    >
                      {f.tipo}
                    </span>
                    <span>{f.nome || f.veiculo} ({f.data})</span>
                  </div>
                  {f.titulo && (
                    <div className="text-xs font-medium text-slate-300">{f.titulo}</div>
                  )}
                  {/* Link Exato Completo */}
                  <div className="pt-1">
                    <span className="text-[10px] text-slate-400 font-medium block">Link exato da publicação:</span>
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-sky-400 hover:text-sky-300 break-all underline decoration-sky-500/40 hover:decoration-sky-300 block"
                      title="Abrir em nova guia"
                    >
                      {f.url}
                    </a>
                  </div>
                  {f.sha256 && (
                    <div className="text-[10px] font-mono text-slate-500 break-all pt-1">
                      SHA-256: {f.sha256}
                    </div>
                  )}
                </div>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-white font-medium py-2 px-3 bg-sky-950/70 hover:bg-sky-900 border border-sky-800/80 rounded-xl shrink-0 transition-colors shadow-sm"
                >
                  <span>Acessar Notícia Oficial</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Como Citar este Dado com Botões de Cópia Interativos */}
        <BotoesCitacao citacaoABNT={citacaoABNT} citacaoAPA={citacaoAPA} />
      </div>
    </div>
  );
}
