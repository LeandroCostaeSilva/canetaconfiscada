-- ==============================================================================
-- Radar GLP-1 Brasil: Monitor Nacional de Apreensões de Canetas Emagrecedoras
-- Migração 0002_security_hardening.sql: Hardening e Proteção Contra Invasão
-- ==============================================================================

-- 1. Ativação de Row Level Security (RLS) em TODAS as tabelas do Schema core
alter table if exists core.ufs enable row level security;
alter table if exists core.municipios enable row level security;
alter table if exists core.pontos_logisticos enable row level security;
alter table if exists core.dicionario_termos enable row level security;
alter table if exists core.fontes enable row level security;
alter table if exists core.documentos enable row level security;
alter table if exists core.extracoes enable row level security;
alter table if exists core.eventos enable row level security;
alter table if exists core.evento_documentos enable row level security;
alter table if exists core.evento_produtos enable row level security;
alter table if exists core.orgaos enable row level security;
alter table if exists core.evento_orgaos enable row level security;
alter table if exists core.empresas enable row level security;
alter table if exists core.evento_empresas enable row level security;
alter table if exists core.atos_oficiais enable row level security;
alter table if exists core.evento_chaves enable row level security;
alter table if exists core.evento_relacoes enable row level security;
alter table if exists core.dedup_decisoes enable row level security;
alter table if exists core.revisoes enable row level security;
alter table if exists core.estatisticas_oficiais enable row level security;
alter table if exists core.pipeline_execucoes enable row level security;

-- Forçar RLS até para proprietários da tabela (defense-in-depth)
alter table if exists core.eventos force row level security;
alter table if exists core.documentos force row level security;
alter table if exists core.dedup_decisoes force row level security;
alter table if exists core.pipeline_execucoes force row level security;

-- 2. Revogação de Acesso Irrestrito (Princípio do Menor Privilégio - Least Privilege)
revoke all on schema core from public, anon;
grant usage on schema core to anon, authenticated, service_role;

-- Revoga mutações de dados para perfis públicos
revoke insert, update, delete, truncate on all tables in schema core from anon, public;

-- Concede leitura apenas em tabelas de catálogo/visualização pública
grant select on core.ufs to anon, authenticated;
grant select on core.municipios to anon, authenticated;
grant select on core.pontos_logisticos to anon, authenticated;
grant select on core.dicionario_termos to anon, authenticated;
grant select on core.eventos to anon, authenticated;
grant select on core.evento_produtos to anon, authenticated;
grant select on core.evento_documentos to anon, authenticated;
grant select on core.orgaos to anon, authenticated;
grant select on core.evento_orgaos to anon, authenticated;
grant select on core.empresas to anon, authenticated;
grant select on core.evento_empresas to anon, authenticated;
grant select on core.atos_oficiais to anon, authenticated;
grant select on core.evento_chaves to anon, authenticated;
grant select on core.evento_relacoes to anon, authenticated;
grant select on core.estatisticas_oficiais to anon, authenticated;

-- Tabelas operacionais internas (fontes, extracoes, dedup_decisoes, pipeline_execucoes)
-- permanecem RESTRITAS a service_role e usuários com perfil autenticado autorizado
grant select on core.documentos to authenticated;
grant select on core.dedup_decisoes to authenticated;
grant select on core.revisoes to authenticated;

-- Acesso operacional irrestrito apenas para o service_role (backends de ingestão)
grant all on all tables in schema core to service_role;
grant all on all sequences in schema core to service_role;
grant all on all routines in schema core to service_role;

-- 3. Políticas de Row Level Security (RLS) Granulares

-- --- Tabelas de Consulta Geográfica e Dicionário (Leitura Pública, Escrita Apenas Admin) ---
drop policy if exists ufs_select_policy on core.ufs;
create policy ufs_select_policy on core.ufs for select to anon, authenticated using (true);

drop policy if exists municipios_select_policy on core.municipios;
create policy municipios_select_policy on core.municipios for select to anon, authenticated using (true);

drop policy if exists pontos_logisticos_select_policy on core.pontos_logisticos;
create policy pontos_logisticos_select_policy on core.pontos_logisticos for select to anon, authenticated using (true);

drop policy if exists dicionario_select_policy on core.dicionario_termos;
create policy dicionario_select_policy on core.dicionario_termos for select to anon, authenticated using (ativo = true);

drop policy if exists dicionario_admin_policy on core.dicionario_termos;
create policy dicionario_admin_policy on core.dicionario_termos for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'))
  with check ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'));

-- --- Tabelas de Eventos e Produtos Relacionados ---
drop policy if exists evento_produtos_select_policy on core.evento_produtos;
create policy evento_produtos_select_policy on core.evento_produtos for select to anon, authenticated
  using (exists (select 1 from core.eventos e where e.id = evento_id and e.status = 'publicado'));

drop policy if exists evento_documentos_select_policy on core.evento_documentos;
create policy evento_documentos_select_policy on core.evento_documentos for select to anon, authenticated
  using (exists (select 1 from core.eventos e where e.id = evento_id and e.status = 'publicado'));

drop policy if exists evento_orgaos_select_policy on core.evento_orgaos;
create policy evento_orgaos_select_policy on core.evento_orgaos for select to anon, authenticated
  using (exists (select 1 from core.eventos e where e.id = evento_id and e.status = 'publicado'));

drop policy if exists evento_empresas_select_policy on core.evento_empresas;
create policy evento_empresas_select_policy on core.evento_empresas for select to anon, authenticated
  using (exists (select 1 from core.eventos e where e.id = evento_id and e.status = 'publicado'));

drop policy if exists estatisticas_select_policy on core.estatisticas_oficiais;
create policy estatisticas_select_policy on core.estatisticas_oficiais for select to anon, authenticated using (true);

-- --- Tabelas de Curadoria e Auditoria (dedup_decisoes e revisoes) ---
drop policy if exists dedup_decisoes_curador_policy on core.dedup_decisoes;
create policy dedup_decisoes_curador_policy on core.dedup_decisoes for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'))
  with check ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'));

drop policy if exists revisoes_curador_policy on core.revisoes;
create policy revisoes_curador_policy on core.revisoes for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'))
  with check ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'));

-- --- Tabelas de Ingestão e Pipeline (Isolamento Máximo) ---
drop policy if exists pipeline_execucoes_isolamento on core.pipeline_execucoes;
create policy pipeline_execucoes_isolamento on core.pipeline_execucoes for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists fontes_admin_policy on core.fontes;
create policy fontes_admin_policy on core.fontes for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'))
  with check ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'));

drop policy if exists extracoes_admin_policy on core.extracoes;
create policy extracoes_admin_policy on core.extracoes for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'))
  with check ((auth.jwt() -> 'app_metadata' ->> 'papel') in ('admin', 'curador'));

-- 4. Mitigação de Search Path Hijacking em Funções SECURITY DEFINER
-- Garante que funções privilegiadas não sejam manipuladas por esquemas temporários ou injeção de caminho
alter function if exists public.get_eventos_geojson(
  numeric[], date, date, text[], core.camada_evento[],
  core.tipo_medida[], text[], core.categoria_produto[], boolean
) set search_path = core, public, pg_temp;

alter function if exists public.serie_temporal_12m()
set search_path = core, public, pg_temp;
