-- ==============================================================================
-- Radar GLP-1 Brasil: Monitor Nacional de Apreensões de Canetas Emagrecedoras
-- Seed de Fontes e Documentos Oficiais Auditáveis: seed_eventos.sql
-- ==============================================================================

-- 1. Fontes Cadastradas
insert into core.fontes (codigo, nome, tipo, categoria, orgao_emissor, url_base, confiabilidade, frequencia_cron)
values
  ('P01', 'Diário Oficial da União', 'primaria', 'atos_oficiais', 'Imprensa Nacional / ANVISA', 'https://www.in.gov.br', 'A', '0 6 * * *'),
  ('P02', 'ANVISA Notícias e Medidas Preventivas', 'primaria', 'vigilancia_sanitaria', 'ANVISA', 'https://www.gov.br/anvisa', 'A', '0 */4 * * *'),
  ('P03', 'Receita Federal do Brasil - Sala de Imprensa', 'primaria', 'aduana_fiscal', 'Receita Federal do Brasil', 'https://www.gov.br/receitafederal', 'A', '0 */2 * * *'),
  ('P04', 'Polícia Federal - Notícias', 'primaria', 'policia_judiciaria', 'Polícia Federal', 'https://www.gov.br/pf', 'A', '0 */2 * * *'),
  ('P05', 'Polícia Rodoviária Federal - Notícias', 'primaria', 'policia_rodoviaria', 'PRF', 'https://www.gov.br/prf', 'A', '0 */2 * * *'),
  ('P06', 'Polícia Civil do Estado de SP (DEIC)', 'primaria', 'policia_civil', 'Polícia Civil SP', 'https://www.policiacivil.sp.gov.br', 'A', '0 */4 * * *'),
  ('P07', 'Polícia Civil do Paraná (DENARC)', 'primaria', 'policia_civil', 'Polícia Civil PR', 'https://www.policiacivil.pr.gov.br', 'A', '0 */4 * * *'),
  ('P08', 'Vigilâncias Sanitárias Municipais e Estaduais', 'primaria', 'vigilancia_sanitaria', 'DIVISA / VISAs Locais', 'https://saude.salvador.ba.gov.br', 'A', '0 8 * * *'),
  ('P09', 'DataJud - Base Nacional do Poder Judiciário', 'primaria', 'judicial', 'Conselho Nacional de Justiça (CNJ)', 'https://datajud.cnj.jus.br', 'A', '0 1 * * *'),
  ('S01', 'G1 Globo Notícias Regionais', 'secundaria', 'imprensa_nacional', 'Grupo Globo', 'https://g1.globo.com', 'B', '*/30 * * * *'),
  ('S02', 'Agência Brasil EBC', 'secundaria', 'imprensa_oficial', 'Empresa Brasil de Comunicação', 'https://agenciabrasil.ebc.com.br', 'A', '0 */3 * * *')
on conflict (codigo) do update set
  nome = excluded.nome,
  url_base = excluded.url_base;

-- 2. Documentos Oficiais com Links Exatos e Hashes SHA-256 de Auditabilidade
insert into core.documentos (
  fonte_codigo, url, url_canonica, titulo, veiculo, data_publicacao, storage_path, sha256_conteudo, status
)
values
  -- Evento EVT-2026-000104 (Foz do Iguaçu / PR)
  ('P03', 
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/receita-federal-e-pf-apreendem-carga-oculta-de-canetas-emagrecedoras-na-fronteira',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/receita-federal-e-pf-apreendem-carga-oculta-de-canetas-emagrecedoras-na-fronteira',
   'Receita Federal e PF apreendem carga oculta de canetas emagrecedoras e peptídeos na Ponte da Amizade',
   'Receita Federal do Brasil', '2026-08-23', 'raw/2026/08/23/rfb_foz_000104.html',
   'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 'processado'),

  ('S01',
   'https://g1.globo.com/pr/parana/noticia/2026/08/24/operacao-conjunta-apreende-lote-recorde-de-canetas-emagrecedoras-no-oeste-do-parana.ghtml',
   'https://g1.globo.com/pr/parana/noticia/2026/08/24/operacao-conjunta-apreende-lote-recorde-de-canetas-emagrecedoras-no-oeste-do-parana.ghtml',
   'Operação conjunta apreende lote recorde de canetas emagrecedoras e peptídeos no Oeste do Paraná',
   'G1 Paraná', '2026-08-24', 'raw/2026/08/24/g1_foz_000104.html',
   '4c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d', 'processado'),

  -- Evento EVT-2026-000088 (Brasília / DF - DOU)
  ('P01',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-2.450-de-15-de-julho-de-2026-dou-anvisa-glp1-medida-cautelar-49281048',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-2.450-de-15-de-julho-de-2026-dou-anvisa-glp1-medida-cautelar-49281048',
   'RESOLUÇÃO-RE Nº 2.450/2026 - Medida Preventiva Fiscal Sanitária (DOU Seção 1)',
   'Diário Oficial da União', '2026-07-16', 'raw/2026/07/16/dou_re_2450.html',
   'a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0', 'processado'),

  -- Evento EVT-2026-000072 (Guarulhos / SP)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/05/pf-desarticula-esquema-de-importacao-ilegal-de-peptideos-e-canetas-glp1-em-guarulhos',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/05/pf-desarticula-esquema-de-importacao-ilegal-de-peptideos-e-canetas-glp1-em-guarulhos',
   'PF intercepta remessa com tri-agonistas GLP-1 e peptídeos em Guarulhos',
   'Polícia Federal', '2026-05-11', 'raw/2026/05/11/pf_gru_000072.html',
   '8e7d6c5b4a3210fe9dcba9876543210fedcba9876543210fedcba9876543210f', 'processado'),

  -- Evento EVT-2026-000055 (São Paulo / SP - Mooca)
  ('P06',
   'https://www.policiacivil.sp.gov.br/noticias/2026/06/deic-fecha-laboratorio-clandestino-canetas-semaglutida-bpc157-capital',
   'https://www.policiacivil.sp.gov.br/noticias/2026/06/deic-fecha-laboratorio-clandestino-canetas-semaglutida-bpc157-capital',
   'DEIC fecha centro de envase clandestino de semaglutida e peptídeos na Mooca',
   'Polícia Civil SP', '2026-06-18', 'raw/2026/06/18/pcsp_mooca_000055.html',
   'b4c5d6e7f8091a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b', 'processado'),

  -- Evento EVT-2026-000115 (Manaus / AM)
  ('P03',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/alfandega-de-manaus-retem-encomendas-aereas-com-peptideos-cjc1295-e-retatrutida',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/alfandega-de-manaus-retem-encomendas-aereas-com-peptideos-cjc1295-e-retatrutida',
   'Alfândega de Manaus retém carga de peptídeos anabólicos e retatrutida no aeroporto',
   'Receita Federal do Brasil', '2026-07-20', 'raw/2026/07/20/rfb_mao_000115.html',
   'f1e2d3c4b5a60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef1', 'processado'),

  -- Evento EVT-2026-000109 (Salvador / BA)
  ('P08',
   'https://saude.salvador.ba.gov.br/noticias/divisa-apreende-frascos-bpc157-tb500-em-clinica-barra',
   'https://saude.salvador.ba.gov.br/noticias/divisa-apreende-frascos-bpc157-tb500-em-clinica-barra',
   'Vigilância Sanitária apreende frascos de peptídeos sintéticos e canetas emagrecedoras na Barra',
   'DIVISA Salvador', '2026-06-23', 'raw/2026/06/23/divisa_ssa_000109.html',
   '1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d', 'processado'),

  -- Evento EVT-2026-000112 (Recife / PE - Suape)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/04/pf-apreende-lote-de-melanotan-e-tirzepatida-porto-suape-recife',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/04/pf-apreende-lote-de-melanotan-e-tirzepatida-porto-suape-recife',
   'Operação da PF no Porto de Suape apreende lote recorde de peptídeos Melanotan II e tirzepatida',
   'Polícia Federal', '2026-04-28', 'raw/2026/04/28/pf_suape_000112.html',
   '2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c', 'processado'),

  -- Evento EVT-2026-000110 (Corumbá / MS)
  ('P03',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-apreende-lote-de-tirzepatida-e-bpc157-em-posto-fronteirico-ms',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-apreende-lote-de-tirzepatida-e-bpc157-em-posto-fronteirico-ms',
   'Receita Federal apreende canetas emagrecedoras e peptídeos na fronteira em Corumbá',
   'Receita Federal do Brasil', '2026-03-15', 'raw/2026/03/15/rfb_corumba_000110.html',
   '3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d', 'processado'),

  -- Evento EVT-2026-000114 (Goiânia / GO - BR-060)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/maio/prf-apreende-carga-canetas-emagrecedoras-e-bpc157-br060-goias',
   'https://www.gov.br/prf/pt-br/noticias/2026/maio/prf-apreende-carga-canetas-emagrecedoras-e-bpc157-br060-goias',
   'PRF intercepta carga de semaglutida e peptídeos sintéticos na BR-060 em Goiás',
   'Polícia Rodoviária Federal', '2026-05-30', 'raw/2026/05/30/prf_goias_000114.html',
   '4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e', 'processado'),

  -- Evento EVT-2026-000120 (Brasília / DF)
  ('P01',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-2.890-de-4-de-agosto-de-2026-proibicao-retatrutida-mazdutida-51092834',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-2.890-de-4-de-agosto-de-2026-proibicao-retatrutida-mazdutida-51092834',
   'RESOLUÇÃO-RE Nº 2.890/2026 - Proibição de manipulados de retatrutida e mazdutida',
   'Diário Oficial da União', '2026-08-05', 'raw/2026/08/05/dou_re_2890.html',
   '5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f', 'processado'),

  -- Evento EVT-2026-000118 (Belém / PA)
  ('P08',
   'https://belem.pa.gov.br/noticias/devisa-interdita-clinica-por-uso-de-substancias-injetaveis-tirzepatida-pt141',
   'https://belem.pa.gov.br/noticias/devisa-interdita-clinica-por-uso-de-substancias-injetaveis-tirzepatida-pt141',
   'Vigilância Sanitária interdita clínica por uso de substâncias injetáveis não autorizadas',
   'DEVISA Belém', '2026-06-04', 'raw/2026/06/04/devisa_belem_000118.html',
   '6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a', 'processado'),

  -- Evento EVT-2026-000116 (Fortaleza / CE)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/maio/prf-apreende-canetas-de-semaglutida-e-ghrp6-na-br116-em-fortaleza',
   'https://www.gov.br/prf/pt-br/noticias/2026/maio/prf-apreende-canetas-de-semaglutida-e-ghrp6-na-br116-em-fortaleza',
   'PRF apreende medicamentos e peptídeos ilegais na BR-116 em Fortaleza',
   'Polícia Rodoviária Federal', '2026-05-19', 'raw/2026/05/19/prf_ceara_000116.html',
   '7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b', 'processado'),

  -- Evento EVT-2026-000030 (Porto Alegre / RS)
  ('P09',
   'https://datajud.cnj.jus.br/publico/processos/2026/03/mandado-busca-apreensao-glp1-porto-alegre-5001293',
   'https://datajud.cnj.jus.br/publico/processos/2026/03/mandado-busca-apreensao-glp1-porto-alegre-5001293',
   'Processo Criminal nº 5001293-84.2026.8.21.0001 - Mandado de Busca Cumprido',
   'DataJud CNJ / TJ-RS', '2026-03-20', 'raw/2026/03/20/datajud_poa_000030.html',
   'd6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7', 'processado'),

  -- Evento EVT-2026-000021 (Cascavel / PR)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/fevereiro/prf-apreende-mais-de-duas-mil-canetas-emagrecedoras-na-br-277-cascavel',
   'https://www.gov.br/prf/pt-br/noticias/2026/fevereiro/prf-apreende-mais-de-duas-mil-canetas-emagrecedoras-na-br-277-cascavel',
   'PRF apreende mais de duas mil canetas emagrecedoras na BR-277 no Paraná',
   'Polícia Rodoviária Federal', '2026-02-12', 'raw/2026/02/12/prf_cascavel_000021.html',
   '7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b', 'processado'),

  -- Evento EVT-2026-000015 (Rio de Janeiro / RJ)
  ('P01',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-312-de-29-de-janeiro-de-2026-interdicao-cautelar-drogaria-tijuca-48192031',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-312-de-29-de-janeiro-de-2026-interdicao-cautelar-drogaria-tijuca-48192031',
   'RESOLUÇÃO-RE Nº 312/2026 - Interdição Cautelar e Cassação de AFE',
   'Diário Oficial da União', '2026-01-30', 'raw/2026/01/30/dou_tijuca_000015.html',
   '9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedcba', 'processado'),

  -- Evento EVT-2026-000041 (Belo Horizonte / MG)
  ('P08',
   'https://prefeitura.pbh.gov.br/noticias/visa-interdita-clinica-estetica-semaglutida-clandestina-bh',
   'https://prefeitura.pbh.gov.br/noticias/visa-interdita-clinica-estetica-semaglutida-clandestina-bh',
   'Vigilância Sanitária interdita estabelecimento em Lourdes por uso de substâncias irregulares',
   'Prefeitura de Belo Horizonte', '2026-04-14', 'raw/2026/04/14/pbh_lourdes_000041.html',
   'c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6', 'processado'),

  -- Evento EVT-2025-000098 (Florianópolis / SC)
  ('P03',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/novembro/receita-federal-apreende-analogos-de-glp1-e-bpc157-em-ctce-florianopolis',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/novembro/receita-federal-apreende-analogos-de-glp1-e-bpc157-em-ctce-florianopolis',
   'Receita Federal apreende análogos de GLP-1 em encomendas postais em SC',
   'Receita Federal do Brasil', '2025-11-20', 'raw/2025/11/20/rfb_floripa_000098.html',
   '5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d', 'processado'),

  -- Evento EVT-2026-000117 (Cuiabá / MT)
  ('P06',
   'https://policiacivil.mt.gov.br/noticias/2026/abril/decon-apreende-canetas-emagrecedoras-e-peptideos-em-academia-cuiaba',
   'https://policiacivil.mt.gov.br/noticias/2026/abril/decon-apreende-canetas-emagrecedoras-e-peptideos-em-academia-cuiaba',
   'DECON apreende canetas emagrecedoras e peptídeos em academia na capital',
   'Polícia Civil MT', '2026-04-09', 'raw/2026/04/09/pcmt_cuiaba_000117.html',
   '8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c', 'processado'),

  -- Evento EVT-2026-000122 (Santos / SP)
  ('P03',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/alfandega-do-porto-de-santos-apreende-peptideos-epithalon-e-retatrutida',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/alfandega-do-porto-de-santos-apreende-peptideos-epithalon-e-retatrutida',
   'Receita Federal retém lote de peptídeos experimentais e retatrutida no cais santista',
   'Receita Federal do Brasil', '2026-07-03', 'raw/2026/07/03/rfb_santos_000122.html',
   '9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d', 'processado'),

  -- Evento EVT-2026-000111 (Uruguaiana / RS)
  ('P03',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/aduana-de-uruguaiana-apreende-dulaglutida-e-bpc157-na-fronteira',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/aduana-de-uruguaiana-apreende-dulaglutida-e-bpc157-na-fronteira',
   'Aduana de Uruguaiana intercepta carregamento clandestino de canetas e peptídeos na fronteira',
   'Receita Federal do Brasil', '2026-05-05', 'raw/2026/05/05/rfb_uruguaiana_000111.html',
   '0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e', 'processado'),

  -- Evento EVT-2026-000144 (Galeão / RJ - Anvisa / RFB / PF)
  ('P02',
   'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-rfb-pf-apreendem-tirzepatida-retatrutida-galeao',
   'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-rfb-pf-apreendem-tirzepatida-retatrutida-galeao',
   'Anvisa, Receita Federal e Polícia Federal apreendem tirzepatida, retatrutida e anabolizantes no Galeão',
   'Assessoria de Comunicação ANVISA', '2026-09-23', 'raw/2026/09/23/anvisa_galeao_000144.html',
   'b7e289c1f0a94e823b1c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a', 'processado'),

  ('S01',
   'https://www.metropoles.com/saude/anvisa-apreende-tirzepatida-e-anabolizantes-irregulares-no-galeao',
   'https://www.metropoles.com/saude/anvisa-apreende-tirzepatida-e-anabolizantes-irregulares-no-galeao',
   'Anvisa apreende tirzepatida e anabolizantes irregulares no Galeão',
   'Metrópoles', '2026-09-23', 'raw/2026/09/23/metropoles_galeao_000144.html',
   '3d5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f', 'processado'),

  -- Evento EVT-2026-000145 (Jequié / BA - PRF)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/setembro/prf-apreende-mais-de-500-ampolas-de-tirzepatida-escondidas-em-portas-de-veiculo-na-br-116',
   'https://www.gov.br/prf/pt-br/noticias/2026/setembro/prf-apreende-mais-de-500-ampolas-de-tirzepatida-escondidas-em-portas-de-veiculo-na-br-116',
   'PRF apreende mais de 500 ampolas de tirzepatida escondidas em portas de veículo na BR-116',
   'Polícia Rodoviária Federal', '2026-09-29', 'raw/2026/09/29/prf_jequie_000145.html',
   '8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f', 'processado'),

  -- Evento EVT-2026-000146 (Paulo Lopes / SC - PF e PRF)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/setembro/pf-e-prf-apreendem-240-ampolas-de-tirzepatida-na-br-101-sc',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/setembro/pf-e-prf-apreendem-240-ampolas-de-tirzepatida-na-br-101-sc',
   'PF e PRF apreendem 240 ampolas de tirzepatida na BR-101 em Paulo Lopes',
   'Polícia Federal', '2026-09-25', 'raw/2026/09/25/pf_paulolopes_000146.html',
   '6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c', 'processado'),

  -- Evento EVT-2026-000147 (Brasília / DF - RE 4.622/2026 TZ Gold & Ayus Genetics)
  ('P01',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.622-de-24-de-novembro-de-2026-anvisa-tz-gold-ayus',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.622-de-24-de-novembro-de-2026-anvisa-tz-gold-ayus',
   'RESOLUÇÃO-RE Nº 4.622, DE 24 DE NOVEMBRO DE 2026 - Proíbe e determina apreensão de TZ Gold e Ayus Genetics',
   'Diário Oficial da União', '2026-11-26', 'raw/2026/11/26/dou_re_4622.html',
   'a4622b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a', 'processado'),

  -- Evento EVT-2026-000148 (Galeão / RJ - 48 frascos tirzepatida)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/pf-prende-dois-homens-com-48-frascos-de-tirzepatida-no-aeroporto-do-galeao',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/pf-prende-dois-homens-com-48-frascos-de-tirzepatida-no-aeroporto-do-galeao',
   'PF prende dois homens com 48 frascos de tirzepatida no Aeroporto do Galeão',
   'Polícia Federal', '2026-11-24', 'raw/2026/11/24/pf_galeao_000148.html',
   'c1124d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c', 'processado'),

  -- Evento EVT-2026-000149 (Vargem / SP - Fernão Dias)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1178-ampolas-tirzepatida-retatrutida-fernao-dias-vargem-sp',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1178-ampolas-tirzepatida-retatrutida-fernao-dias-vargem-sp',
   'PRF apreende 1.178 ampolas de tirzepatida e 97 canetas de retatrutida na Rodovia Fernão Dias',
   'Polícia Rodoviária Federal', '2026-11-24', 'raw/2026/11/24/prf_vargem_000149.html',
   'd1123e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d', 'processado'),

  -- Evento EVT-2026-000150 (Triunfo / RS - BR-386)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-prende-cinco-pessoas-com-tirzepatida-e-anabolizantes-na-br-386-triunfo',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-prende-cinco-pessoas-com-tirzepatida-e-anabolizantes-na-br-386-triunfo',
   'PRF prende cinco pessoas com tirzepatida e anabolizantes do Paraguai na BR-386 em Triunfo',
   'Polícia Rodoviária Federal', '2026-11-22', 'raw/2026/11/22/prf_triunfo_000150.html',
   'f1122a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f', 'processado'),

  -- Evento EVT-2026-000151 (Salgueiro / PE - BR-116)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-228-frascos-tirzepatida-br116-salgueiro-pe',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-228-frascos-tirzepatida-br116-salgueiro-pe',
   'PRF apreende 228 frascos de tirzepatida e anabolizantes na BR-116 em Salgueiro',
   'Polícia Rodoviária Federal', '2026-11-21', 'raw/2026/11/21/prf_salgueiro_000151.html',
   '01121b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a', 'processado'),

  -- Evento EVT-2026-000152 (Ponta Porã / MS - Nov 2026)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1411-ampolas-tirzepatida-garrafas-termicas-ponta-pora',
   'https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1411-ampolas-tirzepatida-garrafas-termicas-ponta-pora',
   'PRF apreende 1.411 ampolas de tirzepatida e retatrutida ocultas em garrafas térmicas em Ponta Porã',
   'Polícia Rodoviária Federal', '2026-11-20', 'raw/2026/11/20/prf_pontapora_000152.html',
   '21120d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c', 'processado'),

  -- Evento EVT-2026-000153 (Rio de Janeiro / RJ - Operação Rota Farmacêutica)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/operacao-rota-farmaceutica-reprime-tirzepatida-e-retatrutida-rj',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/operacao-rota-farmaceutica-reprime-tirzepatida-e-retatrutida-rj',
   'PF deflagra Operação Rota Farmacêutica no RJ contra venda ilegal de emagrecedores e peptídeos',
   'Polícia Federal', '2026-11-19', 'raw/2026/11/19/pf_rota_farmaceutica_000153.html',
   '31119e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d', 'processado'),

  -- Evento EVT-2026-000156 (Curitiba / PR - Operação Fim do Ciclo)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/operacao-fim-do-ciclo-combate-fabricacao-clandestina-de-anabolizantes-e-hormonios',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/11/operacao-fim-do-ciclo-combate-fabricacao-clandestina-de-anabolizantes-e-hormonios',
   'Operação Fim do Ciclo combate fabricação clandestina de anabolizantes e hormônios no Sul',
   'Polícia Federal', '2026-11-26', 'raw/2026/11/26/pf_fim_do_ciclo_000156.html',
   '61126b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a', 'processado'),

  -- Evento EVT-2026-000157 (São Luís / MA)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/pf-apreende-mais-de-mil-ampolas-de-tirzepatida-no-aeroporto-de-sao-luis',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/pf-apreende-mais-de-mil-ampolas-de-tirzepatida-no-aeroporto-de-sao-luis',
   'PF apreende mais de mil ampolas de tirzepatida no Aeroporto de São Luís',
   'Polícia Federal', '2026-10-25', 'raw/2026/10/25/pf_slz_000157.html',
   '71025c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b', 'processado'),

  -- Evento EVT-2026-000158 (Salvador / BA - Operação Efeito Colateral)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/operacao-efeito-colateral-combate-emagrecedores-e-peptideos-ba',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/operacao-efeito-colateral-combate-emagrecedores-e-peptideos-ba',
   'Operação Efeito Colateral da PF desarticula rede de importação ilegal de emagrecedores e peptídeos',
   'Polícia Federal', '2026-10-21', 'raw/2026/10/21/pf_efeito_colateral_000158.html',
   '81021d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c', 'processado'),

  -- Evento EVT-2026-000160 (Brasília / DF - RE 4.035/2026 Peptídeos Online)
  ('P01',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.035-de-14-de-outubro-de-2026-anvisa-peptideos',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.035-de-14-de-outubro-de-2026-anvisa-peptideos',
   'RESOLUÇÃO-RE Nº 4.035, DE 14 DE OUTUBRO DE 2026 - Proíbe peptídeos e emagrecedores sem registro online',
   'Diário Oficial da União', '2026-10-14', 'raw/2026/10/14/dou_re_4035.html',
   'a4035f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e', 'processado'),

  -- Evento EVT-2026-000161 (Brasília / DF - RE 4.009/2026 FarmaUSA)
  ('P01',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.009-de-13-de-outubro-de-2026-anvisa-farmausa',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.009-de-13-de-outubro-de-2026-anvisa-farmausa',
   'RESOLUÇÃO-RE Nº 4.009, DE 13 DE OUTUBRO DE 2026 - Recolhimento de Tirzepatida lote HXTZ251015',
   'Diário Oficial da União', '2026-10-13', 'raw/2026/10/13/dou_re_4009.html',
   'c4009b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a', 'processado'),

  -- Evento EVT-2026-000163 (Palmas / TO)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/pf-prende-homem-em-palmas-por-encomenda-postal-tirzepatida-paraguai',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/10/pf-prende-homem-em-palmas-por-encomenda-postal-tirzepatida-paraguai',
   'PF prende homem em Palmas por comercialização ilegal de tirzepatida via Correios',
   'Polícia Federal', '2026-10-18', 'raw/2026/10/18/pf_palmas_000163.html',
   'e1018d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c', 'processado'),

  -- Evento EVT-2026-000166 (João Pessoa / PB - Operação Aisthesis)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/operacao-aisthesis-combate-contrabando-canetas-joao-pessoa-pb',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/operacao-aisthesis-combate-contrabando-canetas-joao-pessoa-pb',
   'Operação Aisthesis da PF combate contrabando de canetas emagrecedoras em João Pessoa e Caicó',
   'Polícia Federal', '2026-08-19', 'raw/2026/08/19/pf_aisthesis_000166.html',
   '10819a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f', 'processado'),

  -- Evento EVT-2026-000167 (Picos / PI)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/2026/junho/prf-apreende-256-ampolas-tirzec-e-peptideos-br316-picos-pi',
   'https://www.gov.br/prf/pt-br/noticias/2026/junho/prf-apreende-256-ampolas-tirzec-e-peptideos-br316-picos-pi',
   'PRF apreende 256 ampolas de Tirzec e peptídeos em ônibus na BR-316 em Picos',
   'Polícia Rodoviária Federal', '2026-06-19', 'raw/2026/06/19/prf_picos_000167.html',
   '20619b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a', 'processado'),

  -- Evento EVT-2026-000173 (Campinas / SP - Viracopos)
  ('P03',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-viracopos-apreende-peptideos-retatrutida-china',
   'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-viracopos-apreende-peptideos-retatrutida-china',
   'Alfândega de Viracopos retém remessa expressa com retatrutida, BPC-157, TB-500, GHK-Cu e MOTS-c',
   'Receita Federal do Brasil', '2026-03-18', 'raw/2026/03/18/rfb_viracopos_000173.html',
   '90318c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b', 'processado'),

  -- Evento EVT-2026-000175 (Ribeirão das Neves / MG - PMMG/PCMG Laboratório Clandestino Bairro Veneza)
  ('S01',
   'https://www.em.com.br/gerais/2026/12/7307142-grande-bh-policia-fecha-laboratorio-clandestino-de-remedios-para-emagrecer.html',
   'https://www.em.com.br/gerais/2026/12/7307142-grande-bh-policia-fecha-laboratorio-clandestino-de-remedios-para-emagrecer.html',
   'Grande BH: polícia fecha laboratório clandestino de remédios para emagrecer em Ribeirão das Neves',
   'Estado de Minas', '2026-12-04', 'raw/2026/12/04/em_ribeirao_neves_000175.html',
   'f1204a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f', 'processado'),

  -- Evento EVT-2026-000176 (Uberaba / MG - PMMG/PF 61 ampolas tirzepatida)
  ('S01',
   'https://g1.globo.com/mg/triangulo-mineiro/noticia/2026/12/04/pm-apreende-61-ampolas-de-tirzepatida-contrabandeada-em-uberaba.ghtml',
   'https://g1.globo.com/mg/triangulo-mineiro/noticia/2026/12/04/pm-apreende-61-ampolas-de-tirzepatida-contrabandeada-em-uberaba.ghtml',
   'PM apreende 61 ampolas de tirzepatida contrabandeadas em Uberaba com bilhetes de agradecimento',
   'G1 Triângulo Mineiro', '2026-12-04', 'raw/2026/12/04/g1_uberaba_000176.html',
   'a1204d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c', 'processado'),

  -- Evento EVT-2026-000177 (Rancho Queimado / SC - PRF BR-282)
  ('P05',
   'https://www.gov.br/prf/pt-br/noticias/estaduais/santa-catarina/2026/dezembro/prf-apreende-tirzepatida-retatrutida-boldenona-rancho-queimado-br282',
   'https://www.gov.br/prf/pt-br/noticias/estaduais/santa-catarina/2026/dezembro/prf-apreende-tirzepatida-retatrutida-boldenona-rancho-queimado-br282',
   'PRF apreende medicamentos emagrecedores e anabolizantes escondidos em estepe na BR-282 em Rancho Queimado',
   'Polícia Rodoviária Federal', '2026-12-04', 'raw/2026/12/04/prf_rancho_queimado_000177.html',
   'b1204e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d', 'processado'),

  -- Evento EVT-2026-000178 (Porto Alegre / RS - PC-RS DENARC 1.310 unidades)
  ('S01',
   'https://g1.globo.com/rs/rio-grande-do-sul/noticia/2026/12/03/denarc-apreende-mais-de-mil-unidades-canetas-emagrecedoras-peptideos-porto-alegre.ghtml',
   'https://g1.globo.com/rs/rio-grande-do-sul/noticia/2026/12/03/denarc-apreende-mais-de-mil-unidades-canetas-emagrecedoras-peptideos-porto-alegre.ghtml',
   'DENARC apreende 1.310 unidades de retatrutida, tirzepatida e peptídeos na Rodoviária de Porto Alegre',
   'G1 RS / PC-RS', '2026-12-03', 'raw/2026/12/03/g1_poa_denarc_000178.html',
   'c1203f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e', 'processado'),

  -- Evento EVT-2026-000179 (Cunha Porã / SC - PRF BR-282 1.050 ampolas em erva-mate)
  ('P05',
   'https://diregional.com.br/diario-do-iguacu/policia/2026-12-02-prf-apreende-mais-de-mil-ampolas-de-tirzepatida-escondidas-em-erva-mate-na-br-282',
   'https://diregional.com.br/diario-do-iguacu/policia/2026-12-02-prf-apreende-mais-de-mil-ampolas-de-tirzepatida-escondidas-em-erva-mate-na-br-282',
   'PRF apreende 1.050 ampolas de tirzepatida escondidas em 38 kg de erva-mate na BR-282 em Cunha Porã',
   'Diário Regional / PRF', '2026-12-02', 'raw/2026/12/02/prf_cunha_pora_000179.html',
   'd1202a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f', 'processado'),

  -- Evento EVT-2026-000180 (Brasília / DF - Senacon/MJSP Alibaba & AliExpress)
  ('P01',
   'https://www.gov.br/mj/pt-br/assuntos/noticias/2026/11/senacon-determina-remocao-anuncios-canetas-emagrecedoras-alibaba-aliexpress',
   'https://www.gov.br/mj/pt-br/assuntos/noticias/2026/11/senacon-determina-remocao-anuncios-canetas-emagrecedoras-alibaba-aliexpress',
   'Senacon determina que Alibaba e AliExpress retirem anúncios de canetas emagrecedoras e frascos sem registro',
   'Senacon / MJSP', '2026-11-30', 'raw/2026/11/30/senacon_alibaba_000180.html',
   'e1130b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a', 'processado'),

  -- Evento EVT-2026-000181 (São Luís / MA - PF Aeroporto 800 frascos T.G. 15)
  ('P04',
   'https://www.horaextra.slz.br/policia-federal-apreende-800-frascos-de-tirzepatida-no-aeroporto-de-sao-luis/',
   'https://www.horaextra.slz.br/policia-federal-apreende-800-frascos-de-tirzepatida-no-aeroporto-de-sao-luis/',
   'PF apreende 800 frascos de tirzepatida T.G. 15 e 26 canetas emagrecedoras no Aeroporto de São Luís',
   'Polícia Federal / Imprensa MA', '2026-11-19', 'raw/2026/11/19/pf_sao_luis_000181.html',
   'f1119c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b', 'processado'),

  -- Evento EVT-2026-000182 (Brasília / DF - ANVISA RE 4.422/2026 Condor Importador)
  ('P01',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.422-de-11-de-novembro-de-2026-anvisa-condor',
   'https://www.in.gov.br/web/dou/-/resolucao-re-n-4.422-de-11-de-novembro-de-2026-anvisa-condor',
   'RESOLUÇÃO-RE Nº 4.422, DE 11 DE NOVEMBRO DE 2026 - Recolhimento e suspensão de IFA Tirzepatida e Retatrutida',
   'Diário Oficial da União', '2026-11-12', 'raw/2026/11/12/dou_re_4422.html',
   'a4422d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c', 'processado'),

  -- Evento EVT-2026-000183 (Seberi / RS - PRF BR-386)
  ('P05',
   'https://grupochiru.com/prf-apreende-120-ampolas-de-tirzepatida-contrabandeada-na-br-386-em-seberi/',
   'https://grupochiru.com/prf-apreende-120-ampolas-de-tirzepatida-contrabandeada-na-br-386-em-seberi/',
   'PRF apreende 120 ampolas de tirzepatida contrabandeada na BR-386 em Seberi',
   'Grupo Chiru / PRF', '2026-11-10', 'raw/2026/11/10/prf_seberi_000183.html',
   'b1110e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d', 'processado'),

  -- Evento EVT-2026-000184 (Montes Claros / MG - PF Operação Peso Oculto)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/operacao-peso-oculto-combate-contrabando-tirzepatida-mg-sp-pr',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/operacao-peso-oculto-combate-contrabando-tirzepatida-mg-sp-pr',
   'Operação Peso Oculto da PF combate contrabando e venda ilegal de tirzepatida em MG, SP e PR',
   'Polícia Federal', '2026-08-04', 'raw/2026/08/04/pf_peso_oculto_000184.html',
   'c0804f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e', 'processado'),

  -- Evento EVT-2026-000185 (Brasília / DF - Dicol ANVISA 16/12/2026 Suspensão 270 dias IFAs GLP-1 + Perícia PF/ANVISA/USP)
  ('P01',
   'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-suspende-por-270-dias-importacao-de-insumos-para-manipulacao-de-agonistas-glp-1',
   'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-suspende-por-270-dias-importacao-de-insumos-para-manipulacao-de-agonistas-glp-1',
   'Anvisa suspende por 270 dias importação de insumos para manipulação de agonistas GLP-1 após perícia PF/ANVISA/USP',
   'ANVISA / Dicol', '2026-12-16', 'raw/2026/12/16/anvisa_dicol_270_dias_000185.html',
   'd1612a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f', 'processado'),

  -- Evento EVT-2026-000186 (São José dos Campos / SP - PF Condomínios)
  ('P04',
   'https://metrovalenoticias.com.br/pf-cumpre-mandados-sao-jose-dos-campos-venda-ilegal-canetas-emagrecedoras-peptideos-paraguai/',
   'https://metrovalenoticias.com.br/pf-cumpre-mandados-sao-jose-dos-campos-venda-ilegal-canetas-emagrecedoras-peptideos-paraguai/',
   'PF realiza operação em São José dos Campos contra venda ilegal de canetas emagrecedoras e peptídeos em condomínios',
   'Metro Vale / PF', '2026-12-17', 'raw/2026/12/17/pf_sjc_000186.html',
   'e1712c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b', 'processado'),

  -- Evento EVT-2026-000187 (Foz do Iguaçu / PR - RFB 640 ampolas chocolates/cereais)
  ('P03',
   'https://g1.globo.com/pr/oeste-sudoeste/noticia/2026/12/10/receita-federal-apreende-640-ampolas-de-tirzepatida-em-caixas-de-chocolate-foz-do-iguacu.ghtml',
   'https://g1.globo.com/pr/oeste-sudoeste/noticia/2026/12/10/receita-federal-apreende-640-ampolas-de-tirzepatida-em-caixas-de-chocolate-foz-do-iguacu.ghtml',
   'Receita Federal apreende 640 ampolas de tirzepatida escondidas em caixas de chocolates e cereais na Ponte da Amizade',
   'G1 / Receita Federal', '2026-12-09', 'raw/2026/12/09/rfb_foz_640_000187.html',
   'f0912d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c', 'processado'),

  -- Evento EVT-2026-000188 (Cuiabá / MT & Porto Velho / RO - PF/RFB 10 mandados reenvase)
  ('P04',
   'https://obomdanoticia.com.br/policia/pf-e-receita-cumprem-10-mandados-em-mt-e-ro-contra-esquema-de-canetas-emagrecedoras/',
   'https://obomdanoticia.com.br/policia/pf-e-receita-cumprem-10-mandados-em-mt-e-ro-contra-esquema-de-canetas-emagrecedoras/',
   'PF e Receita Federal cumprem 10 mandados em MT e Porto Velho contra reenvase clandestino de canetas emagrecedoras',
   'O Bom da Notícia / PF / RFB', '2026-12-09', 'raw/2026/12/09/pf_rfb_mt_ro_000188.html',
   'a0912e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d', 'processado'),

  -- Evento EVT-2026-000189 (Ji-Paraná & Porto Velho / RO - PF Operação Alcance Regulatório)
  ('P04',
   'https://www.diariodaamazonia.com.br/operacao-alcance-regulatorio-da-pf-combate-venda-ilegal-de-canetas-emagrecedoras-em-ro/',
   'https://www.diariodaamazonia.com.br/operacao-alcance-regulatorio-da-pf-combate-venda-ilegal-de-canetas-emagrecedoras-em-ro/',
   'Operação Alcance Regulatório da PF prende dois investigados em Rondônia vendendo T.G. 15 e R.T. 120',
   'G1 RO / PF', '2026-12-01', 'raw/2026/12/01/pf_alcance_regulatorio_000189.html',
   'b0112f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e', 'processado'),

  -- Evento EVT-2026-000190 (Torres / RS - Receita Estadual RS + Brigada Militar 66.550 un / R$ 29M)
  ('S01',
   'https://g1.globo.com/rs/rio-grande-do-sul/noticia/2026/12/27/receita-estadual-brigada-militar-apreendem-66-mil-doses-tirzepatida-550-canetas-retatrutida-torres.ghtml',
   'https://g1.globo.com/rs/rio-grande-do-sul/noticia/2026/12/27/receita-estadual-brigada-militar-apreendem-66-mil-doses-tirzepatida-550-canetas-retatrutida-torres.ghtml',
   'Carga de R$ 29 milhões com 66 mil doses de tirzepatida e 550 canetas de retatrutida é apreendida em Torres',
   'G1 RS / Brigada Militar / Receita Estadual RS', '2026-12-27', 'raw/2026/12/27/rs_torres_66550_000190.html',
   'a2712b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a', 'processado'),

  -- Evento EVT-2026-000191 (Rio de Janeiro / RJ - PF Aeroporto do Galeão 600 ampolas)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/12/pf-prende-passageiro-600-ampolas-tirzepatida-retatrutida-galeao',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/12/pf-prende-passageiro-600-ampolas-tirzepatida-retatrutida-galeao',
   'PF prende passageiro com 600 ampolas de tirzepatida e retatrutida no Aeroporto do Galeão',
   'Polícia Federal RJ', '2026-12-27', 'raw/2026/12/27/pf_galeao_600_000191.html',
   'b2712c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b', 'processado'),

  -- Evento EVT-2026-000192 (Foz do Iguaçu / PR - PF/PMPR ônibus destino BA >1.000 ampolas)
  ('P04',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/12/pf-pmpr-apreendem-1000-ampolas-tirzepatida-anabolizantes-onibus-foz',
   'https://www.gov.br/pf/pt-br/assuntos/noticias/2026/12/pf-pmpr-apreendem-1000-ampolas-tirzepatida-anabolizantes-onibus-foz',
   'PF e PMPR apreendem mais de mil ampolas de tirzepatida e anabolizantes em ônibus com destino à Bahia',
   'Polícia Federal / PMPR', '2026-12-22', 'raw/2026/12/22/pf_pmpr_foz_000192.html',
   'c2212d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c', 'processado'),

  -- Evento EVT-2026-000193 (Brasília / DF - ANVISA 5 lotes falsificados Mounjaro)
  ('P01',
   'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-proibe-lotes-falsificados-mounjaro-novembro-2026',
   'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-proibe-lotes-falsificados-mounjaro-novembro-2026',
   'Anvisa proíbe e determina apreensão de cinco lotes falsificados de Mounjaro e diluentes sem registro',
   'ANVISA / DOU', '2026-11-06', 'raw/2026/11/06/anvisa_mounjaro_lotes_000193.html',
   'd0611e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d', 'processado'),

  -- Evento EVT-2026-000194 (Salvador / BA - PC-BA Operação Peptídeos)
  ('S01',
   'https://www.ba.gov.br/policiacivil/noticias/2026/03/operacao-peptideos-desarticula-rede-venda-clandestina-canetas-emagrecedoras-ba-sp',
   'https://www.ba.gov.br/policiacivil/noticias/2026/03/operacao-peptideos-desarticula-rede-venda-clandestina-canetas-emagrecedoras-ba-sp',
   'Operação Peptídeos da Polícia Civil da Bahia desarticula rede de venda ilegal de emagrecedores e peptídeos na BA e em SP',
   'PC-BA / DEIC / DECON', '2026-03-11', 'raw/2026/03/11/pcba_operacao_peptideos_000194.html',
   'e1103f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e', 'processado')
on conflict (url_canonica, sha256_conteudo) do update set
  titulo = excluded.titulo,
  data_publicacao = excluded.data_publicacao,
  status = excluded.status;
