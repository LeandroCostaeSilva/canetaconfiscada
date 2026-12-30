# Caneta Confiscada • Radar GLP-1 Brasil

> **Observatório Nacional Georreferenciado de Apreensões, Ações Fiscais e Atos Regulatórios sobre Canetas Emagrecedoras (Núcleo GLP-1) e Peptídeos Sintéticos Irregulares no Brasil**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Open Data: CC-BY 4.0](https://img.shields.io/badge/Open%20Data-CC--BY%204.0-emerald.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.2-black?logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![Python ETL](https://img.shields.io/badge/Python-ETL%20Pipeline-3776ab?logo=python)](pipeline/flows/pipeline_flow.py)
[![Supabase PostGIS](https://img.shields.io/badge/Database-Supabase%20PostGIS-3ecf8e?logo=supabase)](supabase/migrations/0001_init.sql)
[![GitHub Pages Deploy](https://github.com/LeandroCostaeSilva/canetaconfiscada/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/LeandroCostaeSilva/canetaconfiscada/actions/workflows/deploy-pages.yml)

O **Caneta Confiscada (Radar GLP-1 Brasil)** é uma plataforma aberta, georreferenciada e auditável voltada ao monitoramento sistemático de apreensões físicas (aduana, rodovias federais, aeroportos, remessas postais e laboratórios clandestinos), operações policiais, medidas sanitárias da **ANVISA / DOU** e decisões judiciais relacionadas a **análogos de GLP-1** e **peptídeos sintéticos fora do núcleo** em território brasileiro.

> **Nota Institucional de Independência:** Projeto técnico-científico independente da sociedade civil, sem vínculo institucional ou delegação de órgãos públicos, estruturado sob princípios de dados abertos e transparência (Lei nº 12.527/2011).

---

## 🎯 Visão Geral e Cobertura Consolidada

| Indicador do Observatório | Valor Verificado | Escopo |
| :--- | :---: | :--- |
| **Eventos Fiscais & Regulatórios Consolidados** | **85 eventos** | Base canônica com hashes SHA-256 e links de origem |
| **Janela Móvel Ativa (12 meses)** | **84 eventos** | Período **Jan/2026 a Dez/2026** |
| **Abrangência Territorial** | **27 UFs** | Cobertura completa em todas as unidades federativas do Brasil |
| **Volume Total Mapeado (12 meses)** | **132.167 unidades** | Soma de lotes, frascos, ampolas, canetas e atos regulatórios |
| **Núcleo GLP-1 & Co-agonistas** | **119.601 unidades** | Tirzepatida, Semaglutida, Retatrutida, Liraglutida, Dulaglutida, Cagrilintida |
| **Peptídeos Fora do Núcleo & Associados** | **12.566 unidades** | BPC-157, TB-500, GHK-Cu, MOTS-c, AOD-9604, CJC-1295, Melanotan II e peptídeos diversos |

---

## ✨ Funcionalidades e Módulos da Plataforma

- **Mapa Cartográfico Interativo do Brasil (`MapaBrasil`)**:
  - Alternância instantânea entre **Marcadores Pontuais Georreferenciados** e **Mapa Coroplético por UF**.
  - Filtros combinados por **Camada** (`física`, `regulatória`, `judicial`), **Categoria Química** (`nucleo_glp1`, `peptideo_fora_nucleo`), **Princípio Ativo / Marca Paraguaia proibida pela ANVISA** (`T36/J36`, `Lipoless`, `Tirzec`, `Gluconex`, `Tirzedral`, `TG/T.G.`, `Synedica`, `Rapha`, `Slimex`, `Tirzepatide There`, `Tirzemax`, `TZ Gold`, `Retagen`, `Ayus Genetics`), **UF** e **Busca Textual**.
  - Painel lateral com ficha detalhada, citação pronta em padrão **ABNT** e fontes primárias/secundárias auditáveis.
- **Gráfico Histórico de 12 Meses (`HistoricoModal`)**:
  - Visualização em **Recharts** comparando a série mensal (`Jan/26`–`Dez/26`) sob duas óticas: **Classe do Produto** (Canetas Paraguaias GLP-1 × Lotes Falsificados Regulares × Peptídeos Fora do Núcleo) e **Origem de Fabricação** (Exterior × Nacional).
- **Relatório Analítico de Inteligência em PDF (`relatorio_inteligencia_pdf.py`)**:
  - Geração em **ReportLab + Matplotlib** com síntese analítica assistida por **DeepSeek AI**, autenticada por login/senha com verificação **SHA-256** no servidor (`POST /api/v1/exportacao/pdf`).
- **Catálogo de Canetas Paraguaias e Atos da ANVISA (`CanetasParaguaiasModal`)**:
  - Compilação das Resoluções-RE da ANVISA publicadas no DOU com proibição de importação, propaganda, comércio e determinação de apreensão.
- **Dicionário Terminológico Versionado (`DicionarioModal`)**:
  - Taxonomia bilíngue/estruturada separando agonistas do núcleo GLP-1 de peptídeos experimentais fora do núcleo.
- **Painel de Curadoria & Deduplicação (`/curadoria`) & Permalinks (`/eventos/[codigo]`)**:
  - Fluxo humano assistido para resolução de casos limítrofes da cascata C1–C5 e páginas permanentes por evento com citações **ABNT/APA**.

---

## 🏛️ Arquitetura do Sistema (3 Planos Integrados)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ 1. INGESTÃO & ETL EM PYTHON (pipeline/)                                    │
│    Conectores P01..P09 + S01 ──► Estágios E1..E9 ──► Deduplicação C1..C5   │
│    (DOU/ANVISA, RFB, PF, PRF, PC-SP, PC-PR, VISAs, DataJud, Google News)   │
└───────────────────────────────────┬────────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ 2. PERSISTÊNCIA & BASE CANÔNICA (supabase/ + pipeline/data/)               │
│    PostgreSQL 15+ / PostGIS (migrations 0001..0003, RLS, SIRGAS 2000)      │
│    Fallback Canônico Local: eventosService.ts + eventos_consolidados.json  │
└───────────────────────────────────┬────────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ 3. APLICAÇÃO WEB & RELATÓRIOS (apps/web/)                                  │
│    Next.js 15 App Router • React 19 • Tailwind CSS 4 • Recharts            │
│    REST API (/api/v1/*) + Exportação Estática GitHub Pages (output:export) │
└────────────────────────────────────────────────────────────────────────────┘
```

### Estágios do Pipeline ETL (E1 a E9) e Deduplicação (C1 a C5)
1. **E1–E2 (Descoberta e Captura)**: Varredura nos conectores modulares (`P01` DOU/ANVISA, `P03` RFB, `P04` PF, `P05` PRF, `P06` PC-SP, `P07` PC-PR, `P08` VISAs, `P09` DataJud, `S01` Google News) com geração de hash `SHA-256`.
2. **E3–E4 (Extração & Pré-filtro)**: Limpeza textual (`extract_text.py`) e filtragem por dicionário terminológico (`pre_filter.py`).
3. **E5–E6 (Triagem & Extração Estruturada)**: Classificação de relevância (`triage.py`) e normalização de fármacos, quantidades, marcas e origem (`extract_llm.py`).
4. **E7 (Geocodificação IBGE)**: Atribuição de município, UF e coordenadas geográficas (`geocode.py`).
5. **E8–E9 (Deduplicação C1–C5 e Publicação)**: Cruzamento geoespacial, temporal e farmacológico (`dedup.py`, `publish.py`) preservando rastreabilidade de múltiplas fontes por evento.

---

## 📂 Estrutura do Repositório

```text
CanetaConfiscada/
├── .github/
│   └── workflows/
│       ├── ci.yml                         # Validação automática (ETL Python + TypeScript + Build Next.js)
│       └── deploy-pages.yml               # Build estático e deploy automático para GitHub Pages
├── apps/
│   └── web/
│       ├── next.config.ts                 # Config dinâmica Next.js (SSR/API local e GITHUB_PAGES=true export)
│       ├── package.json                   # Next.js 15.2.1, React 19, Recharts, MapLibre GL, Tailwind 4
│       ├── public/                        # Ícones SVG/PNG e .nojekyll para GitHub Pages
│       ├── scripts/
│       │   └── prepare-pages-data.mjs     # Gera snapshot JSON/CSV estático para publicação no GitHub Pages
│       └── src/
│           ├── app/
│           │   ├── page.tsx               # Mapa Nacional e barra principal de ferramentas
│           │   ├── metodologia/           # Documentação pública de metodologia e LGPD
│           │   ├── curadoria/             # Painel de curadoria e dicionário
│           │   ├── eventos/[codigo]/      # Permalinks auditáveis (SSG via generateStaticParams)
│           │   └── api/v1/                # Endpoints REST (eventos, serie-12m, curadoria, auth, csv/geojson/pdf)
│           ├── components/                # MapaBrasil, HistoricoModal, RelatorioPdfModal, Modais auxiliares
│           └── lib/                       # eventosService, dicionarioData, canetasParaguaiasData, marcaUtils, supabase
├── pipeline/
│   ├── connectors/                        # base.py, p01_dou.py, p03..p09, s01_gnews.py
│   ├── etl/                               # extract_text, pre_filter, triage, extract_llm, geocode, dedup, publish
│   ├── flows/
│   │   └── pipeline_flow.py               # Orquestrador ponta a ponta da esteira ETL
│   ├── reports/
│   │   └── relatorio_inteligencia_pdf.py  # Gerador de relatório executivo em PDF (ReportLab + DeepSeek)
│   ├── data/
│   │   └── eventos_consolidados.json      # Snapshot JSON sincronizado dos eventos consolidados
│   ├── prompts/                           # Prompts estruturados de triagem/extração
│   └── schemas/                           # Modelos e JSON Schemas de validação
├── supabase/
│   ├── migrations/                        # 0001_init.sql, 0002_security_hardening.sql, 0003_origem_fabricacao.sql
│   └── seed/                              # seed_eventos.sql, seed_dicionario.sql
├── extrair_eventos.py                     # Utilitário de extração da base canônica TypeScript
├── .env.example                           # Modelo de variáveis de ambiente (sem credenciais reais)
├── LICENSE                                # Licença MIT
└── README.md
```

---

## 💻 Requisitos e Execução Local

### Pré-requisitos
- **Node.js 20+** e **npm**
- **Python 3.10+** (para a pipeline ETL e geração de PDFs com `reportlab`, `matplotlib`, `httpx`)
- *(Opcional)* Projeto **Supabase** (PostgreSQL + PostGIS) caso queira persistência remota em nuvem; sem variáveis Supabase configuradas em `.env.local`, o sistema opera integralmente com a base canônica local (`eventosService.ts`).

### 1. Configurar variáveis de ambiente
Copie os arquivos de exemplo e preencha apenas localmente (nunca versione `.env` ou `.env.local`):
```bash
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
```

### 2. Executar o Pipeline ETL e sincronizar snapshots
Na raiz do repositório:
```bash
python -m pipeline.flows.pipeline_flow
python extrair_eventos.py
node pipeline/exportar_json_consolidados.js
```

### 3. Iniciar a Aplicação Web (Modo Completo com APIs)
```bash
cd apps/web
npm install --legacy-peer-deps
npm run dev
```
Acesse **http://localhost:3000**.

### 4. Rotas e Endpoints (Modo Completo)
- `/` — Mapa interativo nacional e filtros analíticos
- `/metodologia` — Metodologia E1–E9, deduplicação C1–C5 e governança LGPD
- `/curadoria` — Revisão de ambiguidades e gestão do dicionário
- `/eventos/[codigo]` — Registro permanente auditável por evento (`ABNT` / `APA`)
- `GET /api/v1/eventos` — Eventos georreferenciados filtráveis (`?camada=`, `?uf=`, `?categoria=`)
- `GET /api/v1/serie-12m` — Série histórica agregada (`Jan/2026`–`Dez/2026`)
- `GET /api/v1/exportacao/csv` — Exportação tabular em CSV (`CC-BY 4.0`)
- `GET /api/v1/exportacao/geojson` — Exportação espacial em GeoJSON (`SIRGAS 2000`)
- `POST /api/v1/exportacao/pdf` — Emissão autenticada do relatório executivo em PDF

---

## 🌐 Publicação no GitHub Pages e GitHub Actions

O projeto já está preparado para publicação automática via **GitHub Actions** no **GitHub Pages** (**https://canetaconfiscada.com.br/**):

1. **Workflow de Deploy ([`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml))**:
   - Acionado automaticamente a cada `push` na branch `main` (ou manualmente via `workflow_dispatch`).
   - Executa `node scripts/prepare-pages-data.mjs` para gerar o snapshot estático (`/static-api/eventos.json`, `/static-api/serie-12m.json`, `/static-api/eventos.csv`).
   - Compila o frontend Next.js em modo estático (`GITHUB_PAGES=true` com `output: "export"` e `PAGES_BASE_PATH` detectado automaticamente via `actions/configure-pages@v5` — raiz `/` no domínio próprio `canetaconfiscada.com.br`), gerando inclusive todas as rotas estáticas `/eventos/[codigo]/`.
   - Publica o artefato `apps/web/out` via `actions/deploy-pages@v4`.
2. **Workflow de CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml))**:
   - Valida a pipeline Python (`python -m pipeline.flows.pipeline_flow` e compilação de `relatorio_inteligencia_pdf.py`), verificação TypeScript (`npx tsc --noEmit`) e build Next.js em todo `push` e `pull_request`.
3. **Ativação no GitHub**:
   - No repositório **Settings → Pages → Build and deployment**, selecione **Source: GitHub Actions**.

> **Nota sobre o modo estático (GitHub Pages):** Mapa interativo, filtros, gráfico histórico de 12 meses, catálogo de canetas paraguaias, dicionário, metodologia, permalinks dos eventos e exportação CSV funcionam 100% no GitHub Pages. Endpoints que exigem servidor backend e processamento Python/IA em tempo real (como `POST /api/v1/exportacao/pdf`) requerem execução com servidor Node.js + Python (localhost, Vercel ou VPS).

---

## ⚖️ Conformidade, Privacidade (LGPD) e Licenças

- **Dados Pessoais (LGPD)**: Nomes de pessoas físicas investigadas, CPFs ou qualificações pessoais não compõem os registros públicos estruturados do observatório.
- **Atos Públicos Oficiais**: Nomes empresariais e CNPJs exibidos em atos regulatórios limitam-se a reproduzir publicações oficiais da ANVISA no Diário Oficial da União (DOU).
- **Licenciamento**:
  - **Código-fonte**: Licença **MIT** ([`LICENSE`](LICENSE)).
  - **Conjunto de dados abertos consolidados**: **Creative Commons Attribution 4.0 International (CC-BY 4.0)**.
