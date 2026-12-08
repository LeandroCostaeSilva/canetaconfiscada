-- ==============================================================================
-- Migração 0003: Distinção de Fabricação Nacional vs Fabricados no Exterior
-- Radar GLP-1 Brasil: Monitor Nacional de Apreensões de Canetas Emagrecedoras
-- ==============================================================================

-- 1. Criação do tipo enum de origem de fabricação caso não exista
do $$
begin
  if not exists (select 1 from pg_type where typname = 'origem_fabricacao') then
    create type core.origem_fabricacao as enum ('nacional', 'exterior', 'nao_identificada');
  end if;
end$$;

-- 2. Adição da coluna origem_fabricacao na tabela core.evento_produtos
alter table if exists core.evento_produtos
add column if not exists origem_fabricacao varchar(20) not null default 'exterior'
check (origem_fabricacao in ('nacional', 'exterior', 'nao_identificada'));

-- 3. Criação de índice para otimização de consultas e relatórios analíticos de inteligência fiscal
create index if not exists idx_evento_produtos_origem_fabricacao
on core.evento_produtos (origem_fabricacao);

-- 4. Comentários para documentação e integridade do catálogo de dados
comment on column core.evento_produtos.origem_fabricacao is
'Classificação de inteligência fiscal-sanitária: nacional (manipulação clandestina/magistral ou envase urbano nacional) vs exterior (importação ilegal, contrabando fronteiriço ou canetas paraguaias).';
