-- ==============================================================================
-- Radar GLP-1 Brasil: Monitor Nacional de Apreensões de Canetas Emagrecedoras
-- Migração Inicial 0001_init.sql
-- ==============================================================================

-- 1. Extensões
create extension if not exists postgis;
create extension if not exists vector;
create extension if not exists pg_trgm;
create extension if not exists unaccent;
create extension if not exists pgcrypto;

create schema if not exists core;

-- Wrapper IMMUTABLE para unaccent (necessário para colunas geradas e índices)
create or replace function core.f_unaccent(text) returns text
language sql immutable parallel safe strict as
$$ select public.unaccent('public.unaccent'::regdictionary, $1) $$;

-- 2. Enums
create type core.tipo_fonte as enum ('primaria', 'secundaria');
create type core.confiabilidade as enum ('A', 'B', 'C');
create type core.status_documento as enum (
  'coletado', 'texto_extraido', 'descartado', 'triado',
  'extraido', 'processado', 'erro_coleta', 'erro_extracao',
  'evidencia_orfa', 'espelho'
);
create type core.camada_evento as enum ('fisica', 'regulatoria', 'judicial');
create type core.tipo_medida as enum (
  'apreensao', 'confisco_perdimento', 'interdicao', 'inutilizacao',
  'suspensao', 'proibicao', 'recolhimento', 'cancelamento_afe',
  'desdobramento_judicial'
);
create type core.precisao_geo as enum ('endereco', 'local_nomeado', 'municipio', 'uf', 'nacional');
create type core.precisao_data as enum ('dia', 'semana', 'mes', 'inferida_publicacao');
create type core.status_evento as enum ('rascunho', 'em_revisao', 'publicado', 'descartado', 'fundido');
create type core.categoria_produto as enum ('nucleo_glp1', 'peptideo_fora_nucleo', 'nao_identificado');
create type core.esfera as enum ('federal', 'estadual', 'municipal');

-- 3. Tabelas Geográficas e Dicionário
create table if not exists core.ufs (
  codigo_ibge smallint primary key,
  sigla char(2) unique not null,
  nome text not null,
  regiao text not null,
  geom geometry(MultiPolygon, 4326) not null,
  centroide geometry(Point, 4326) not null
);

create table if not exists core.municipios (
  codigo_ibge integer primary key,
  nome text not null,
  nome_norm text generated always as (lower(core.f_unaccent(nome))) stored,
  uf_sigla char(2) not null references core.ufs(sigla),
  centroide geometry(Point, 4326) not null,
  faixa_fronteira boolean not null default false
);
create index if not exists idx_municipios_nome_norm on core.municipios using gin (nome_norm gin_trgm_ops);
create index if not exists idx_municipios_uf on core.municipios (uf_sigla);

create table if not exists core.pontos_logisticos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  tipo text not null check (tipo in ('aeroporto','porto','fronteira','centro_postal','posto_rodoviario','unidade_aduaneira')),
  aliases text[] not null default '{}',
  codigo_ibge integer references core.municipios(codigo_ibge),
  geom geometry(Point, 4326) not null
);

create table if not exists core.dicionario_termos (
  id uuid primary key default gen_random_uuid(),
  termo text not null,
  termo_norm text generated always as (lower(core.f_unaccent(termo))) stored,
  camada text not null check (camada in ('nucleo_principio','nucleo_marca','coloquial','marca_irregular','ampliada')),
  principio_ativo text,
  categoria core.categoria_produto not null default 'nucleo_glp1',
  ativo boolean not null default true,
  versao integer not null default 1,
  criado_em timestamptz not null default now(),
  unique (termo_norm, camada)
);

-- 4. Fontes, Documentos e Extrações
create table if not exists core.fontes (
  codigo varchar(3) primary key, -- P01..P10, S01..S04
  nome text not null,
  tipo core.tipo_fonte not null,
  categoria text not null,
  orgao_emissor text,
  url_base text,
  confiabilidade core.confiabilidade not null,
  frequencia_cron text not null,
  ativo boolean not null default true,
  ultimo_cursor jsonb,
  ultima_execucao timestamptz
);

create table if not exists core.documentos (
  id uuid primary key default gen_random_uuid(),
  fonte_codigo varchar(3) not null references core.fontes(codigo),
  url text not null,
  url_canonica text not null,
  titulo text,
  veiculo text,
  data_publicacao date,
  coletado_em timestamptz not null default now(),
  http_status smallint,
  mime_type text,
  storage_path text not null,
  sha256_conteudo char(64) not null,
  sha256_texto char(64),
  simhash bigint,
  wayback_url text,
  texto_limpo text,
  status core.status_documento not null default 'coletado',
  motivo_status text,
  espelho_de uuid references core.documentos(id),
  versao integer not null default 1,
  unique (url_canonica, sha256_conteudo)
);
create index if not exists idx_documentos_status on core.documentos (status);
create index if not exists idx_documentos_fonte_data on core.documentos (fonte_codigo, data_publicacao desc);
create index if not exists idx_documentos_sha256_texto on core.documentos (sha256_texto);

create table if not exists core.extracoes (
  id uuid primary key default gen_random_uuid(),
  documento_id uuid not null references core.documentos(id) on delete cascade,
  etapa text not null check (etapa in ('triagem','extracao','parser_dou')),
  modelo text,
  prompt_versao text,
  schema_versao text not null default '1.0.0',
  payload jsonb not null,
  valido boolean not null,
  tokens_entrada integer,
  tokens_saida integer,
  custo_usd numeric(10,5),
  criado_em timestamptz not null default now()
);
create index if not exists idx_extracoes_doc_etapa on core.extracoes (documento_id, etapa);

-- 5. Eventos e Entidades Relacionadas
create table if not exists core.eventos (
  id uuid primary key default gen_random_uuid(),
  codigo_publico text unique not null,
  camada core.camada_evento not null,
  tipos_medida core.tipo_medida[] not null check (cardinality(tipos_medida) > 0),
  data_fato date not null,
  precisao_data core.precisao_data not null,
  uf_sigla char(2) references core.ufs(sigla),
  codigo_ibge integer references core.municipios(codigo_ibge),
  ponto_logistico_id uuid references core.pontos_logisticos(id),
  local_descricao text,
  tipo_local text,
  base_geolocalizacao text not null check (base_geolocalizacao in ('local_do_fato','sede_empresa_cnpj','unidade_orgao','nacional')),
  precisao_geo core.precisao_geo not null,
  geom geometry(Point, 4326),
  geom_exibicao geometry(Point, 4326),
  circunstancia text,
  operacao_nome text,
  valor_estimado_brl numeric(14,2),
  pessoas_detidas_qtd integer,
  resumo text not null,
  embedding_resumo vector(1024),
  confianca numeric(3,2) not null check (confianca between 0 and 1),
  n_fontes integer not null default 0,
  tem_fonte_primaria boolean not null default false,
  status core.status_evento not null default 'rascunho',
  fundido_em uuid references core.eventos(id),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  publicado_em timestamptz,
  check (precisao_geo = 'nacional' or geom is not null)
);
create index if not exists idx_eventos_geom_exibicao on core.eventos using gist (geom_exibicao);
create index if not exists idx_eventos_status_data on core.eventos (status, data_fato desc);
create index if not exists idx_eventos_uf_data on core.eventos (uf_sigla, data_fato);
create index if not exists idx_eventos_tipos_medida on core.eventos using gin (tipos_medida);
create index if not exists idx_eventos_embedding on core.eventos using hnsw (embedding_resumo vector_cosine_ops);

create table if not exists core.evento_documentos (
  evento_id uuid not null references core.eventos(id) on delete cascade,
  documento_id uuid not null references core.documentos(id),
  extracao_id uuid references core.extracoes(id),
  papel text not null check (papel in ('origem','confirmacao','desdobramento','espelho')),
  evidencias jsonb not null default '[]',
  vinculado_por text not null default 'sistema',
  vinculado_em timestamptz not null default now(),
  primary key (evento_id, documento_id)
);

create table if not exists core.evento_produtos (
  id uuid primary key default gen_random_uuid(),
  evento_id uuid not null references core.eventos(id) on delete cascade,
  descricao_original text not null,
  principio_ativo text,
  marca text,
  marca_registrada boolean,
  categoria core.categoria_produto not null,
  situacoes text[] not null default '{}',
  forma_farmaceutica text,
  quantidade numeric(14,2),
  unidade_quantidade text,
  quantidade_unidades_estimada numeric(14,2),
  quantidade_texto_original text,
  lotes text[] not null default '{}',
  origem_declarada text
);
create index if not exists idx_evento_produtos_evento on core.evento_produtos (evento_id);
create index if not exists idx_evento_produtos_principio on core.evento_produtos (principio_ativo);
create index if not exists idx_evento_produtos_categoria on core.evento_produtos (categoria);

create table if not exists core.orgaos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  sigla text,
  esfera core.esfera not null,
  uf_sigla char(2) references core.ufs(sigla),
  unique (nome, uf_sigla)
);

create table if not exists core.evento_orgaos (
  evento_id uuid references core.eventos(id) on delete cascade,
  orgao_id uuid references core.orgaos(id),
  papel text not null check (papel in ('executor','apoio','emissor_ato')),
  primary key (evento_id, orgao_id, papel)
);

create table if not exists core.empresas (
  id uuid primary key default gen_random_uuid(),
  cnpj char(14) unique,
  razao_social text not null,
  codigo_ibge integer references core.municipios(codigo_ibge),
  geom_sede geometry(Point, 4326),
  enriquecido_em timestamptz
);

create table if not exists core.evento_empresas (
  evento_id uuid references core.eventos(id) on delete cascade,
  empresa_id uuid references core.empresas(id),
  papel text not null,
  primary key (evento_id, empresa_id, papel)
);

create table if not exists core.atos_oficiais (
  evento_id uuid primary key references core.eventos(id) on delete cascade,
  numero_ato text not null,
  data_ato date not null,
  secao_dou smallint,
  edicao_dou text,
  pagina_dou integer,
  expediente text,
  unidade_emissora text,
  motivacao text
);

-- 6. Deduplicação, Relações e Curadoria
create table if not exists core.evento_chaves (
  tipo_chave text not null check (tipo_chave in ('ato_dou_cnpj','lote_principio','processo_cnj','operacao_uf')),
  valor text not null,
  evento_id uuid not null references core.eventos(id) on delete cascade,
  primary key (tipo_chave, valor)
);

create table if not exists core.evento_relacoes (
  evento_origem uuid references core.eventos(id) on delete cascade,
  evento_destino uuid references core.eventos(id) on delete cascade,
  tipo text not null check (tipo in ('origina','desdobramento','mesmo_produto')),
  criado_por text not null default 'sistema',
  primary key (evento_origem, evento_destino, tipo),
  check (evento_origem <> evento_destino)
);

create table if not exists core.dedup_decisoes (
  id uuid primary key default gen_random_uuid(),
  candidato_payload jsonb not null,
  evento_alvo_id uuid references core.eventos(id),
  camada_match text not null check (camada_match in ('C1','C3C4','manual')),
  scores jsonb not null,
  decisao text not null check (decisao in ('vinculado','novo','revisao','vetado','desfeito')),
  algoritmo_versao text not null,
  decidido_por uuid,
  criado_em timestamptz not null default now()
);

create table if not exists core.revisoes (
  id uuid primary key default gen_random_uuid(),
  evento_id uuid not null references core.eventos(id) on delete cascade,
  curador_id uuid not null,
  acao text not null check (acao in ('aprovar','editar','descartar','fundir','desfazer_fusao')),
  diff jsonb,
  comentario text,
  criado_em timestamptz not null default now()
);

create table if not exists core.estatisticas_oficiais (
  id uuid primary key default gen_random_uuid(),
  orgao text not null,
  uf_sigla char(2) references core.ufs(sigla),
  periodo_inicio date not null,
  periodo_fim date not null,
  indicador text not null,
  principio_ativo text,
  valor numeric(16,2) not null,
  documento_id uuid references core.documentos(id),
  protocolo_lai text
);

create table if not exists core.pipeline_execucoes (
  id uuid primary key default gen_random_uuid(),
  fonte_codigo varchar(3) references core.fontes(codigo),
  flow text not null,
  iniciado_em timestamptz not null default now(),
  finalizado_em timestamptz,
  itens_descobertos integer default 0,
  itens_novos integer default 0,
  eventos_criados integer default 0,
  erros integer default 0,
  custo_llm_usd numeric(10,4) default 0,
  log jsonb
);

-- 7. Triggers de Atualização Automática de Contadores
create or replace function core.atualiza_contadores_evento() returns trigger
language plpgsql as $$
begin
  update core.eventos e set
    n_fontes = (
      select count(*) from core.evento_documentos ed
      where ed.evento_id = e.id and ed.papel <> 'espelho'
    ),
    tem_fonte_primaria = exists (
      select 1 from core.evento_documentos ed
      join core.documentos d on d.id = ed.documento_id
      join core.fontes f on f.codigo = d.fonte_codigo
      where ed.evento_id = e.id and f.tipo = 'primaria'
    ),
    atualizado_em = now()
  where e.id = coalesce(new.evento_id, old.evento_id);
  return null;
end $$;

drop trigger if exists trg_contadores on core.evento_documentos;
create trigger trg_contadores
after insert or delete on core.evento_documentos
for each row execute function core.atualiza_contadores_evento();

-- 8. Camada Pública: Views, Funções e Políticas RLS

-- View pública consumida pelo frontend/mapa
create or replace view public.v_eventos_mapa
with (security_invoker = on) as
select
  e.id,
  e.codigo_publico,
  e.camada,
  e.tipos_medida,
  e.data_fato,
  e.precisao_data,
  e.uf_sigla,
  m.nome as municipio,
  e.precisao_geo,
  e.base_geolocalizacao,
  st_x(e.geom_exibicao) as lng,
  st_y(e.geom_exibicao) as lat,
  e.confianca,
  e.n_fontes,
  e.tem_fonte_primaria,
  array_agg(distinct p.principio_ativo) filter (where p.principio_ativo is not null) as principios_ativos,
  array_agg(distinct p.categoria) filter (where p.categoria is not null) as categorias,
  sum(p.quantidade_unidades_estimada) as unidades_estimadas
from core.eventos e
left join core.municipios m on m.codigo_ibge = e.codigo_ibge
left join core.evento_produtos p on p.evento_id = e.id
where e.status = 'publicado'
group by e.id, m.nome;

-- Função para retorno GeoJSON com bbox e filtros temporais (padrão: últimos 12 meses)
create or replace function public.eventos_geojson(
  p_bbox double precision[] default null, -- [minLng, minLat, maxLng, maxLat]
  p_inicio date default null,
  p_fim date default null,
  p_ufs text[] default null,
  p_camadas core.camada_evento[] default null,
  p_medidas core.tipo_medida[] default null,
  p_principios text[] default null,
  p_categorias core.categoria_produto[] default null,
  p_so_primaria boolean default false
) returns jsonb
language sql stable security definer set search_path = core, public as $$
  select jsonb_build_object(
    'type', 'FeatureCollection',
    'features', coalesce(jsonb_agg(
      jsonb_build_object(
        'type', 'Feature',
        'id', e.id,
        'geometry', st_asgeojson(e.geom_exibicao)::jsonb,
        'properties', jsonb_build_object(
          'codigo', e.codigo_publico,
          'camada', e.camada,
          'medidas', e.tipos_medida,
          'data', e.data_fato,
          'precisao_geo', e.precisao_geo,
          'n_fontes', e.n_fontes,
          'primaria', e.tem_fonte_primaria
        )
      )
    ), '[]'::jsonb)
  )
  from core.eventos e
  where e.status = 'publicado'
    and (p_bbox is null or e.geom_exibicao && st_makeenvelope(p_bbox[1], p_bbox[2], p_bbox[3], p_bbox[4], 4326))
    and (p_inicio is null or e.data_fato >= p_inicio)
    and (p_fim is null or e.data_fato <= p_fim)
    and (p_ufs is null or e.uf_sigla = any(p_ufs))
    and (p_camadas is null or e.camada = any(p_camadas))
    and (p_medidas is null or e.tipos_medida && p_medidas)
    and (not p_so_primaria or e.tem_fonte_primaria)
    and (p_principios is null or exists (
      select 1 from core.evento_produtos p
      where p.evento_id = e.id and p.principio_ativo = any(p_principios)
    ))
    and (p_categorias is null or exists (
      select 1 from core.evento_produtos p
      where p.evento_id = e.id and p.categoria = any(p_categorias)
    ));
$$;

-- Função para série temporal dos últimos 12 meses (suporte ao novo botão de gráficos)
create or replace function public.serie_temporal_12m()
returns table (
  mes text,
  camada text,
  categoria text,
  total_eventos bigint,
  total_unidades numeric
)
language sql stable security definer set search_path = core, public as $$
  select
    to_char(e.data_fato, 'YYYY-MM') as mes,
    e.camada::text,
    coalesce(p.categoria::text, 'nao_identificado') as categoria,
    count(distinct e.id) as total_eventos,
    sum(coalesce(p.quantidade_unidades_estimada, 0)) as total_unidades
  from core.eventos e
  left join core.evento_produtos p on p.evento_id = e.id
  where e.status = 'publicado'
    and e.data_fato >= (current_date - interval '12 months')
  group by 1, 2, 3
  order by 1 asc;
$$;

-- 9. Row Level Security (RLS)
alter table core.eventos enable row level security;

create policy leitura_publica_eventos on core.eventos
  for select to anon, authenticated
  using (status = 'publicado');

create policy curadoria_eventos on core.eventos
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('curador','admin'))
  with check ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('curador','admin'));

alter table core.documentos enable row level security;

create policy curadoria_documentos on core.documentos
  for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('curador','admin'));
