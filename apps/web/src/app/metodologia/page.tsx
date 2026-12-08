import React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ShieldCheck,
  Database,
  Scale,
  GitBranch,
  Layers,
  FileCode,
  Lock,
  Globe2,
  ExternalLink,
  BookOpen,
  CheckCircle2,
  Cpu
} from "lucide-react";

export default function MetodologiaPage() {
  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 py-10 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-5xl space-y-10">
        {/* Topbar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar ao Mapa Nacional</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 bg-emerald-950 text-emerald-400 border border-emerald-800/80 rounded-full font-medium">
              Open Data • CC-BY 4.0
            </span>
            <span className="text-xs px-2.5 py-1 bg-sky-950 text-sky-400 border border-sky-800/80 rounded-full font-medium">
              Open Source • MIT
            </span>
          </div>
        </div>

        {/* Hero Header */}
        <div className="bg-slate-900/80 border border-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800/80 border border-slate-700 text-slate-300 rounded-full text-xs font-medium">
              <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              Documentação Metodológica & Rigor Técnico
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Metodologia de Ingestão, Triagem e Georreferenciamento
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              O <strong>Radar GLP-1 Brasil</strong> consolida e audita ocorrências de fiscalização física,
              perdimentos aduaneiros, atos regulatórios da ANVISA e decisões judiciais relativas a análogos do GLP-1
              e peptídeos no território brasileiro.
            </p>
          </div>
        </div>

        {/* Seção 1: Arquitetura em 9 Estágios (E1 a E9) */}
        <div className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Cpu className="w-5 h-5 text-sky-400" />
            1. Pipeline de Dados em 9 Estágios (E1 a E9)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Cada publicação oficial ou matéria jornalística passa por um funil determinístico e semântico antes de se tornar um registro público:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
              <span className="font-mono text-sky-400 font-bold block">E1 & E2 • Coleta e Ingestão</span>
              <p className="text-slate-300">Conectores modulares coletam HTML/PDF original, registram o timestamp UTC e geram o hash criptográfico SHA-256 de integridade.</p>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
              <span className="font-mono text-sky-400 font-bold block">E3 & E4 • Limpeza & Dicionário</span>
              <p className="text-slate-300">Remoção de boilerplate HTML/PDF e pré-filtro determinístico normalizado (unaccent) contra o dicionário terminológico.</p>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
              <span className="font-mono text-sky-400 font-bold block">E5 • Triagem de Relevância</span>
              <p className="text-slate-300">Classificador (Haiku / Heurística) avalia se o texto relata ato fiscal concreto (apreensão, interdição, proibição, mandado).</p>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
              <span className="font-mono text-sky-400 font-bold block">E6 • Extração Estruturada</span>
              <p className="text-slate-300">Identificação de produtos, marcas, lotes, dosagens, quantidades numéricas e evidências literais textuais.</p>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
              <span className="font-mono text-sky-400 font-bold block">E7 • Geocodificação & Jitter</span>
              <p className="text-slate-300">Resolução de coordenadas pelo código IBGE municipal e aplicação de jitter determinístico para evitar falsas precisões.</p>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
              <span className="font-mono text-sky-400 font-bold block">E8 & E9 • Deduplicação & Publicação</span>
              <p className="text-slate-300">Avaliação em cascata (C1 a C5) com veto e pontuação ponderada. Registros aprovados recebem código público permanente.</p>
            </div>
          </div>
        </div>

        {/* Seção 2: Taxonomia de Substâncias */}
        <div className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-indigo-400" />
            2. Taxonomia: Núcleo GLP-1 vs. Peptídeos Fora do Núcleo
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            O sistema classifica as substâncias em duas grandes categorias, com distinção visual e filtros independentes:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-sky-300">Núcleo GLP-1 & Análogos Diretos</h3>
                <span className="px-2 py-0.5 bg-sky-950 text-sky-400 border border-sky-800 rounded text-[10px] font-mono">
                  nucleo_glp1
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Medicamentos biológicos com registro sanitário no Brasil ou em fase clínica avançada indicados para diabetes tipo 2 e obesidade:
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li><strong className="text-slate-100">Semaglutida</strong> (lotes falsificados de marcas regulares na ANVISA: Ozempic, Wegovy, Rybelsus)</li>
                <li><strong className="text-slate-100">Tirzepatida</strong> (lotes falsificados da marca regular Mounjaro; e marca sem registro no Brasil: Zepbound)</li>
                <li><strong className="text-slate-100">Liraglutida</strong> (lotes falsificados de marcas regulares: Saxenda, Victoza)</li>
                <li><strong className="text-slate-100">Retatrutida / Cagrilintida</strong> (Pesquisa clínica e manipulações ilícitas)</li>
              </ul>
              <div className="mt-3 p-3 bg-amber-950/40 border border-amber-900/60 rounded-xl text-[11px] text-amber-200/90 leading-relaxed">
                <strong>Esclarecimento Regulatório Obrigatório:</strong> Marcas como <em>Ozempic, Wegovy, Rybelsus, Mounjaro, Saxenda e Victoza</em> são devidamente registradas e regulares na ANVISA. A citação dessas marcas neste monitor está <strong>sempre vinculada à apreensão de lotes falsificados ou contrabandeados</strong>, garantindo distinção absoluta frente aos medicamentos originais e autorizados.
              </div>
            </div>

            <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-indigo-300">Peptídeos Sintéticos Fora do Núcleo</h3>
                <span className="px-2 py-0.5 bg-indigo-950 text-indigo-400 border border-indigo-800 rounded text-[10px] font-mono">
                  peptideo_fora_nucleo
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Peptídeos frequentemente associados a tráfico e contrabando conjunto em academias, clínicas e remessas internacionais:
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li><strong className="text-slate-200">BPC-157</strong> (Body Protection Compound 157)</li>
                <li><strong className="text-slate-200">TB-500</strong> (Thymosin Beta-4 sintético)</li>
                <li><strong className="text-slate-200">Ipamorelin / GHRP-6</strong> (Secretagogos do hormônio do crescimento)</li>
                <li><strong className="text-slate-200">Fragmentos peptídicos injetáveis</strong> de uso humano proibido</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Seção 3: Deduplicação C1 a C5 e Resolução de Ambiguidade */}
        <div className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <GitBranch className="w-5 h-5 text-amber-400" />
            3. Motor de Deduplicação em Cascata (C1 a C5)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Para evitar que a mesma apreensão seja contada múltiplas vezes quando noticiada por vários veículos ou órgãos diferentes, o sistema aplica 5 camadas de verificação:
          </p>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <span className="font-mono text-amber-400 font-bold shrink-0">C1 • Chaves Fortes:</span>
              <span className="text-slate-300">Número de Processo Administrativo, Número de Resolução-RE da ANVISA ou Inquérito Policial. Vínculo automático em caso de match exato.</span>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <span className="font-mono text-amber-400 font-bold shrink-0">C2 • Regras de Veto:</span>
              <span className="text-slate-300">Eventos em estados distintos, com datas separadas por mais de 30 dias ou de naturezas incompatíveis recebem veto irrevogável de fusão.</span>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <span className="font-mono text-amber-400 font-bold shrink-0">C3 • Similaridade de Atributos:</span>
              <span className="text-slate-300">Cálculo ponderado entre proximidade geográfica (40%), proximidade temporal (30%) e sobreposição dos fármacos apreendidos (30%).</span>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <span className="font-mono text-amber-400 font-bold shrink-0">C4 • Faixa de Ambiguidade (0.60 a 0.85):</span>
              <span className="text-slate-300">Casos com pontuação intermediária não são fundidos automaticamente; são retidos e encaminhados para a <Link href="/curadoria" className="text-sky-400 underline">Fila de Curadoria Humana</Link>.</span>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <span className="font-mono text-amber-400 font-bold shrink-0">C5 • Reversibilidade e Auditoria:</span>
              <span className="text-slate-300">Toda fusão mantém o registro histórico das fontes e pode ser desfeita a qualquer momento sem corrupção dos dados originais.</span>
            </div>
          </div>
        </div>

        {/* Seção 4: Conformidade LGPD & Direitos Autorais */}
        <div className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-emerald-400" />
            4. Conformidade Ética e Privacidade (LGPD)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
              <div className="font-semibold text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Anonimização de Pessoas Físicas
              </div>
              <p>
                O sistema <strong>não armazena nem exibe</strong> nomes de motoristas, passageiros, investigados ou presos.
                Apenas dados quantitativos agregados (ex.: contagem de detidos) são preservados para fins estatísticos.
              </p>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
              <div className="font-semibold text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Pessoas Jurídicas e Atos Oficiais
              </div>
              <p>
                Razões sociais e números de CNPJ são indexados exclusivamente a partir de atos públicos publicados
                no Diário Oficial da União (DOU) ou decisões judiciais transitadas.
              </p>
            </div>
          </div>
        </div>

        {/* Seção 5: Licença de Uso & Citação */}
        <div className="bg-slate-900/40 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-sky-400" />
            5. Licenciamento e Dados Abertos
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            O código-fonte deste projeto é distribuído sob licença livre <strong>MIT</strong>, e a base de dados
            pública consolidada está sob a licença <strong>Creative Commons Atribuição 4.0 Internacional (CC-BY 4.0)</strong>.
            Qualquer pesquisador, jornalista ou autoridade pode utilizar, republicar e analisar os dados, desde que citada a fonte.
          </p>
        </div>
      </div>
    </div>
  );
}
