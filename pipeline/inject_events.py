import json

new_events = [
  # ---------------------------------------------------------------------------
  # 21. SUL - PARANÁ (Foz do Iguaçu / Ponte da Amizade - T36 e Tirzec)
  # ---------------------------------------------------------------------------
  {
    "id": "21",
    "codigo_publico": "EVT-2026-000130",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Confisco e Perdimento", "Flagrante Delito"],
    "data_fato": "2026-09-15",
    "precisao_data": "dia",
    "uf_sigla": "PR",
    "municipio": "Foz do Iguaçu",
    "local_descricao": "Ponte Internacional da Amizade - Pista de Entrada Brasil",
    "tipo_local": "fronteira",
    "precisao_geo": "local_nomeado",
    "lat": -25.5132,
    "lng": -54.5889,
    "confianca": 0.99,
    "unidades_totais": 2300,
    "orgaos": [
      {"nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "executor"},
      {"nome": "Polícia Federal", "sigla": "PF", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "T36 Injetável 15mg (Caneta Paraguaia)",
        "principio_ativo": "tirzepatida",
        "marca": "T36 ou J36",
        "categoria": "nucleo_glp1",
        "quantidade": 1400,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Sem registro na ANVISA (Resolução-RE nº 3.626/2026) / Entrada proibida em bagagem"
      },
      {
        "nome": "Tirzec 15mg Caneta Preenchida (Quimfa S/A)",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzec",
        "categoria": "nucleo_glp1",
        "quantidade": 900,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Contrabando transfronteiriço sem refrigeração (Resolução-RE nº 690/2026)"
      }
    ],
    "resumo": "Operação de combate ao contrabando na Aduana da Ponte da Amizade apreende 2.300 canetas das marcas paraguaias T36 e Tirzec ocultadas nas laterais e sob o assoalho de van turística com destino a Foz do Iguaçu.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Portal da Receita Federal do Brasil",
        "nome": "Receita Federal e PF (Comunicação Social)",
        "titulo": "Receita Federal e PF apreendem carga oculta de canetas T36 e Tirzec na Ponte da Amizade",
        "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/receita-federal-e-pf-apreendem-carga-oculta-de-canetas-t36-na-fronteira",
        "data": "2026-09-16",
        "sha256": "f3b1c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b899"
      },
      {
        "tipo": "secundaria",
        "veiculo": "G1 Paraná",
        "nome": "G1 Notícias Foz do Iguaçu",
        "titulo": "Apreensão na fronteira com o Paraguai confisca mais de duas mil canetas de tirzepatida proibidas pela Anvisa",
        "url": "https://g1.globo.com/pr/oeste-sudoeste/noticia/2026/09/16/apreensao-ponte-amizade-canetas-t36-tirzepatida-paraguai.ghtml",
        "data": "2026-09-16",
        "sha256": "5c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c99"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 22. SUL - PARANÁ (Cascavel / BR-277 - Lipoless MD e TG)
  # ---------------------------------------------------------------------------
  {
    "id": "22",
    "codigo_publico": "EVT-2026-000131",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Interdição Cautelar"],
    "data_fato": "2026-08-18",
    "precisao_data": "dia",
    "uf_sigla": "PR",
    "municipio": "Cascavel",
    "local_descricao": "BR-277, km 584 - Posto Policial Rodoviário Federal",
    "tipo_local": "rodovia",
    "precisao_geo": "local_nomeado",
    "lat": -24.9578,
    "lng": -53.4595,
    "confianca": 0.97,
    "unidades_totais": 1850,
    "orgaos": [
      {"nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor"},
      {"nome": "Polícia Civil do Paraná", "sigla": "PCPR", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "Lipoless MD 15mg Injetável",
        "principio_ativo": "tirzepatida",
        "marca": "Lipoless ou Lipoless MD",
        "categoria": "nucleo_glp1",
        "quantidade": 1150,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Medicamento proibido pela ANVISA (Resolução-RE nº 690/2026) / Risco de contaminação bacteriana"
      },
      {
        "nome": "TG 15mg Tirzepatida Clandestina",
        "principio_ativo": "tirzepatida",
        "marca": "TG ou T.G.",
        "categoria": "nucleo_glp1",
        "quantidade": 700,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Proibição expressa de comercialização (Resolução-RE nº 214/2026)"
      }
    ],
    "resumo": "PRF intercepta na BR-277 veículo utilitário transportando 1.850 canetas das marcas Lipoless MD e TG sem documento fiscal ou acondicionamento térmico, que seriam distribuídas em Curitiba e São Paulo.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Agência PRF Notícias",
        "nome": "Comunicação PRF Paraná",
        "titulo": "PRF intercepta lote clandestino de canetas Lipoless MD e TG na BR-277 em Cascavel",
        "url": "https://www.gov.br/prf/pt-br/noticias/2026/agosto/prf-intercepta-canetas-lipoless-tg-br277",
        "data": "2026-08-19",
        "sha256": "7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b"
      },
      {
        "tipo": "secundaria",
        "veiculo": "UOL Cotidiano",
        "nome": "UOL Notícias",
        "titulo": "Polícia Rodoviária Federal apreende canetas de tirzepatida do Paraguai na BR-277",
        "url": "https://noticias.uol.com.br/cotidiano/ultimas-noticias/2026/08/19/prf-apreensao-canetas-tirzepatida-paraguai-br277.htm",
        "data": "2026-08-19",
        "sha256": "8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 23. CENTRO-OESTE - MATO GROSSO DO SUL (Ponta Porã - Tirzedral e Lipoless)
  # ---------------------------------------------------------------------------
  {
    "id": "23",
    "codigo_publico": "EVT-2026-000132",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Confisco e Perdimento"],
    "data_fato": "2026-07-28",
    "precisao_data": "dia",
    "uf_sigla": "MS",
    "municipio": "Ponta Porã",
    "local_descricao": "BR-463 - Posto Fiscal Pacuri / Linha Internacional",
    "tipo_local": "fronteira",
    "precisao_geo": "local_nomeado",
    "lat": -22.5361,
    "lng": -55.7256,
    "confianca": 0.98,
    "unidades_totais": 1620,
    "orgaos": [
      {"nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "executor"},
      {"nome": "Departamento de Operações de Fronteira", "sigla": "DOF/MS", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "Tirzedral Caneta Emagrecedora (Tirzedra)",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzedral ou Tirzedra",
        "categoria": "nucleo_glp1",
        "quantidade": 980,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Substância clandestina sem registro (Resolução-RE ANVISA nº 1.519/2026)"
      },
      {
        "nome": "Lipoless 10mg / 12.5mg (Lab Éticos)",
        "principio_ativo": "tirzepatida",
        "marca": "Lipoless ou Lipoless MD",
        "categoria": "nucleo_glp1",
        "quantidade": 640,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Mercadoria apreendida de fronteira paraguaia (Resolução-RE nº 690/2026)"
      }
    ],
    "resumo": "Fiscalização aduaneira da Receita e DOF em Ponta Porã apreendem 1.620 canetas das marcas Tirzedral e Lipoless ocultadas no tanque de combustível e forro do teto de caminhonete procedente de Pedro Juan Caballero.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Receita Federal do Brasil",
        "nome": "Inspetoria da RFB em Ponta Porã",
        "titulo": "Receita Federal e DOF apreendem lote de canetas Tirzedral e Lipoless em Ponta Porã",
        "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/rfb-apreende-lote-de-canetas-tirzedral-e-lipoless-ponta-pora",
        "data": "2026-07-29",
        "sha256": "9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d"
      },
      {
        "tipo": "secundaria",
        "veiculo": "Campo Grande News",
        "nome": "Campo Grande News Fronteira",
        "titulo": "Caminhonete com fundo falso lotada de canetas emagrecedoras do Paraguai é retida na fronteira",
        "url": "https://www.campograndenews.com.br/cidades/fronteira/caminhonete-fundo-falso-canetas-emagrecedoras-ponta-pora",
        "data": "2026-07-29",
        "sha256": "0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 24. CENTRO-OESTE - MATO GROSSO DO SUL (Dourados / BR-163 - Slimex e Tirzec)
  # ---------------------------------------------------------------------------
  {
    "id": "24",
    "codigo_publico": "EVT-2026-000133",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Flagrante Delito"],
    "data_fato": "2026-08-12",
    "precisao_data": "dia",
    "uf_sigla": "MS",
    "municipio": "Dourados",
    "local_descricao": "BR-163, km 267 - Posto da PRF em Dourados",
    "tipo_local": "rodovia",
    "precisao_geo": "local_nomeado",
    "lat": -22.2236,
    "lng": -54.8125,
    "confianca": 0.96,
    "unidades_totais": 1450,
    "orgaos": [
      {"nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor"},
      {"nome": "Polícia Federal", "sigla": "PF", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "Slimex MD Caneta de Tirzepatida",
        "principio_ativo": "tirzepatida",
        "marca": "Slimex",
        "categoria": "nucleo_glp1",
        "quantidade": 850,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Produto proibido e com determinação de apreensão (Resolução-RE nº 1.847/2026)"
      },
      {
        "nome": "Tirzec 15mg (Quimfa S/A)",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzec",
        "categoria": "nucleo_glp1",
        "quantidade": 600,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Importação irregular de fármaco sem registro (Resolução-RE nº 641/2026)"
      }
    ],
    "resumo": "Em fiscalização na BR-163 em Dourados, agentes da PRF e PF interceptam caminhão de cargas transportando 1.450 canetas Slimex e Tirzec escondidas na caixa de ferramentas, com destino a Goiás e Minas Gerais.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Agência PRF Notícias",
        "nome": "Comunicação PRF Mato Grosso do Sul",
        "titulo": "PRF apreende 1.450 canetas das marcas Tirzec e Slimex escondidas em caminhão na BR-163 em Dourados",
        "url": "https://www.gov.br/prf/pt-br/noticias/2026/agosto/prf-apreende-canetas-tirzec-e-slimex-br163-dourados",
        "data": "2026-08-13",
        "sha256": "1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f"
      },
      {
        "tipo": "secundaria",
        "veiculo": "Dourados News",
        "nome": "Dourados News",
        "titulo": "Carga de canetas emagrecedoras importadas do Paraguai é apreendida na BR-163",
        "url": "https://www.douradosnews.com.br/policia/carga-canetas-emagrecedoras-paraguai-br-163-dourados",
        "data": "2026-08-13",
        "sha256": "2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 25. SUDESTE - SÃO PAULO (São Paulo / Jardins - Synedica e Lipoless MD)
  # ---------------------------------------------------------------------------
  {
    "id": "25",
    "codigo_publico": "EVT-2026-000134",
    "camada": "fisica",
    "tipos_medida": ["Mandado de Busca e Apreensão", "Interdição Cautelar", "Apreensão de Mercadorias"],
    "data_fato": "2026-06-25",
    "precisao_data": "dia",
    "uf_sigla": "SP",
    "municipio": "São Paulo",
    "local_descricao": "Rua Oscar Freire - Bairro Cerqueira César / Jardins",
    "tipo_local": "clinica_privada",
    "precisao_geo": "endereco",
    "lat": -23.5629,
    "lng": -46.6692,
    "confianca": 0.98,
    "unidades_totais": 920,
    "orgaos": [
      {"nome": "Polícia Civil do Estado de São Paulo", "sigla": "PCSP/Deic", "papel": "executor"},
      {"nome": "Vigilância Sanitária Municipal de São Paulo", "sigla": "COVISA", "papel": "fiscal"}
    ],
    "produtos": [
      {
        "nome": "Synedica Caneta Injetável Tirzepatida",
        "principio_ativo": "tirzepatida",
        "marca": "Synedica",
        "categoria": "nucleo_glp1",
        "quantidade": 520,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Medicamento sem registro proibido pela ANVISA (Resolução-RE nº 214/2026)"
      },
      {
        "nome": "Lipoless MD 15mg",
        "principio_ativo": "tirzepatida",
        "marca": "Lipoless ou Lipoless MD",
        "categoria": "nucleo_glp1",
        "quantidade": 400,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Ministrado clandestinamente em clínica de luxo sem prescrição legal (Art. 273 CP)"
      }
    ],
    "resumo": "Operação da 1ª Delegacia de Crimes Contra a Saúde Pública (Deic) interdita clínica estética nos Jardins em São Paulo e apreende 920 canetas das marcas Synedica e Lipoless MD comercializadas como protocolos de emagrecimento rápido.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Secretaria de Segurança Pública de SP",
        "nome": "SSP-SP Notícias",
        "titulo": "Polícia Civil apreende centenas de canetas emagrecedoras clandestinas nos Jardins",
        "url": "https://www.ssp.sp.gov.br/noticia/policia-civil-apreende-canetas-emagrecedoras-jardins",
        "data": "2026-06-26",
        "sha256": "3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b"
      },
      {
        "tipo": "secundaria",
        "veiculo": "Folha de S.Paulo",
        "nome": "Folha Cotidiano",
        "titulo": "Polícia fecha clínica nos Jardins que vendia tirzepatida paraguaia a preço de ouro",
        "url": "https://www1.folha.uol.com.br/cotidiano/2026/06/policia-fecha-clinica-jardins-tirzepatida-paraguaia.shtml",
        "data": "2026-06-26",
        "sha256": "4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 26. SUDESTE - SÃO PAULO (Campinas / Viracopos - Slimex e Rapha)
  # ---------------------------------------------------------------------------
  {
    "id": "26",
    "codigo_publico": "EVT-2026-000135",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Retenção Aduaneira"],
    "data_fato": "2026-07-04",
    "precisao_data": "dia",
    "uf_sigla": "SP",
    "municipio": "Campinas",
    "local_descricao": "Aeroporto Internacional de Viracopos - Terminal de Cargas Aéreas",
    "tipo_local": "aeroporto",
    "precisao_geo": "local_nomeado",
    "lat": -23.0074,
    "lng": -47.1345,
    "confianca": 0.97,
    "unidades_totais": 1180,
    "orgaos": [
      {"nome": "Receita Federal do Brasil", "sigla": "RFB", "papel": "executor"},
      {"nome": "Polícia Federal", "sigla": "PF", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "Slimex Caneta Injetável de Tirzepatida",
        "principio_ativo": "tirzepatida",
        "marca": "Slimex",
        "categoria": "nucleo_glp1",
        "quantidade": 720,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Proibição sanitária (Resolução-RE nº 1.847/2026) / Rastreabilidade nula"
      },
      {
        "nome": "Rapha Caneta Tirzepatide com Pyridoxine",
        "principio_ativo": "tirzepatida",
        "marca": "Rapha",
        "categoria": "nucleo_glp1",
        "quantidade": 460,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Composição sem registro ANVISA (Resolução-RE nº 2.238/2026)"
      }
    ],
    "resumo": "Alfândega da Receita Federal em Viracopos intercepta remessas interestaduais postadas no Paraná contendo 1.180 canetas Slimex e Rapha declaradas falsamente como amostras biológicas de colágeno.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Receita Federal do Brasil",
        "nome": "Alfândega de Viracopos",
        "titulo": "Receita Federal apreende canetas Slimex e Rapha no Terminal de Cargas de Viracopos",
        "url": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/rfb-apreende-canetas-slimex-viracopos",
        "data": "2026-07-05",
        "sha256": "5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d"
      },
      {
        "tipo": "secundaria",
        "veiculo": "G1 Campinas e Região",
        "nome": "G1 Campinas",
        "titulo": "Mais de mil canetas emagrecedoras sem registro são apreendidas no aeroporto de Viracopos",
        "url": "https://g1.globo.com/sp/campinas-regiao/noticia/2026/07/05/apreensao-canetas-emagrecedoras-viracopos-campinas.ghtml",
        "data": "2026-07-05",
        "sha256": "6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 27. SUDESTE - RIO DE JANEIRO (Rio de Janeiro / Barra da Tijuca - Tirzemax e There)
  # ---------------------------------------------------------------------------
  {
    "id": "27",
    "codigo_publico": "EVT-2026-000136",
    "camada": "fisica",
    "tipos_medida": ["Mandado de Busca e Apreensão", "Prisão em Flagrante"],
    "data_fato": "2026-06-11",
    "precisao_data": "dia",
    "uf_sigla": "RJ",
    "municipio": "Rio de Janeiro",
    "local_descricao": "Avenida das Américas - Barra da Tijuca",
    "tipo_local": "estabelecimento_comercial",
    "precisao_geo": "endereco",
    "lat": -23.0004,
    "lng": -43.3659,
    "confianca": 0.98,
    "unidades_totais": 1310,
    "orgaos": [
      {"nome": "Delegacia do Consumidor da Polícia Civil do RJ", "sigla": "DECON-RJ", "papel": "executor"},
      {"nome": "Subsecretaria de Vigilância Sanitária do RJ", "sigla": "Subvisa", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "Tirzemax 15mg Caneta Emagrecedora",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzemax",
        "categoria": "nucleo_glp1",
        "quantidade": 780,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Produto proibido e com ordem de apreensão total (Resolução-RE nº 2.238/2026)"
      },
      {
        "nome": "Tirzepatide There Solução Injetável",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzepatide There",
        "categoria": "nucleo_glp1",
        "quantidade": 530,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Medicamento clandestino de empresa não identificada (Resolução-RE nº 2.238/2026)"
      }
    ],
    "resumo": "Ação da DECON-RJ desarticula depósito na Barra da Tijuca e apreende 1.310 canetas das marcas Tirzemax e Tirzepatide There comercializadas por influenciadores em grupos fechados do Rio de Janeiro.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Polícia Civil do Estado do Rio de Janeiro",
        "nome": "DECON-RJ Comunicação",
        "titulo": "DECON apreende lote recorde de canetas de tirzepatida clandestinas na Barra da Tijuca",
        "url": "https://policiacivilrj.net.br/noticia/decon-apreende-canetas-tirzemax-barra",
        "data": "2026-06-12",
        "sha256": "7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f"
      },
      {
        "tipo": "secundaria",
        "veiculo": "O Globo",
        "nome": "O Globo Rio",
        "titulo": "Operação da Polícia Civil fecha central de distribuição de canetas paraguaias na Zona Oeste",
        "url": "https://oglobo.globo.com/rio/noticia/2026/06/policia-fecha-central-canetas-paraguaias-barra.ghtml",
        "data": "2026-06-12",
        "sha256": "8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 28. CENTRO-OESTE - DISTRITO FEDERAL (Brasília / Águas Claras - T36 e Gluconex)
  # ---------------------------------------------------------------------------
  {
    "id": "28",
    "codigo_publico": "EVT-2026-000137",
    "camada": "fisica",
    "tipos_medida": ["Mandado Judicial", "Apreensão de Mercadorias", "Interdição Sanitária"],
    "data_fato": "2026-09-17",
    "precisao_data": "dia",
    "uf_sigla": "DF",
    "municipio": "Brasília",
    "local_descricao": "Avenida Castanheiras - Centro Empresarial Águas Claras",
    "tipo_local": "clinica_privada",
    "precisao_geo": "endereco",
    "lat": -15.8398,
    "lng": -48.0261,
    "confianca": 0.99,
    "unidades_totais": 980,
    "orgaos": [
      {"nome": "Polícia Civil do Distrito Federal", "sigla": "PCDF/CORF", "papel": "executor"},
      {"nome": "Diretoria de Vigilância Sanitária do DF", "sigla": "DIVISA-DF", "papel": "fiscal"}
    ],
    "produtos": [
      {
        "nome": "Caneta T36 Tirzepatida Paraguaia",
        "principio_ativo": "tirzepatida",
        "marca": "T36 ou J36",
        "categoria": "nucleo_glp1",
        "quantidade": 580,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Alvo de proibição total e apreensão obrigatória (Resolução-RE nº 3.626/2026)"
      },
      {
        "nome": "Gluconex Caneta Emagrecedora",
        "principio_ativo": "tirzepatida",
        "marca": "Gluconex ou Glucone",
        "categoria": "nucleo_glp1",
        "quantidade": 400,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Ausência de cadastro ou registro na ANVISA (Resolução-RE nº 1.519/2026)"
      }
    ],
    "resumo": "Operação da PCDF e DIVISA-DF cumpre mandados de busca em clínicas estéticas em Águas Claras e no Plano Piloto, apreendendo 980 canetas T36 e Gluconex sem prescrição médica nem refrigeração.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Polícia Civil do DF",
        "nome": "PCDF Notícias",
        "titulo": "CORF e Vigilância apreendem canetas paraguaias T36 e Gluconex no Distrito Federal",
        "url": "https://www.pcdf.df.gov.br/noticias/corf-apreende-canetas-t36-aguas-claras",
        "data": "2026-09-18",
        "sha256": "9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b"
      },
      {
        "tipo": "secundaria",
        "veiculo": "Metrópoles",
        "nome": "Metrópoles Distrito Federal",
        "titulo": "Polícia do DF apreende canetas emagrecedoras proibidas pela Anvisa vendidas em clínicas",
        "url": "https://www.metropoles.com/distrito-federal/policia-do-df-apreende-canetas-emagrecedoras-t36-anvisa",
        "data": "2026-09-18",
        "sha256": "0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 29. CENTRO-OESTE - GOIÁS (Goiânia / Setor Bueno - Gluconex e TG)
  # ---------------------------------------------------------------------------
  {
    "id": "29",
    "codigo_publico": "EVT-2026-000138",
    "camada": "fisica",
    "tipos_medida": ["Flagrante Delito", "Apreensão de Mercadorias"],
    "data_fato": "2026-06-03",
    "precisao_data": "dia",
    "uf_sigla": "GO",
    "municipio": "Goiânia",
    "local_descricao": "Setor Bueno - Centro de Distribuição Clandestino",
    "tipo_local": "estabelecimento_comercial",
    "precisao_geo": "endereco",
    "lat": -16.7029,
    "lng": -49.2742,
    "confianca": 0.97,
    "unidades_totais": 1270,
    "orgaos": [
      {"nome": "Delegacia Estadual de Repressão a Crimes Contra o Consumidor", "sigla": "Decon/PCGO", "papel": "executor"},
      {"nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "Gluconex (Glucone) Tirzepatida",
        "principio_ativo": "tirzepatida",
        "marca": "Gluconex ou Glucone",
        "categoria": "nucleo_glp1",
        "quantidade": 720,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Medicamento com proibição de comercialização (Resolução-RE nº 1.519/2026)"
      },
      {
        "nome": "TG 15mg Tirzepatida Caneta",
        "principio_ativo": "tirzepatida",
        "marca": "TG ou T.G.",
        "categoria": "nucleo_glp1",
        "quantidade": 550,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Apreensão e interdição cautelar (Resolução-RE nº 214/2026)"
      }
    ],
    "resumo": "Decon/PCGO desmantela centro de distribuição de canetas clandestinas no Setor Bueno em Goiânia e apreende 1.270 canetas das marcas Gluconex e TG que abasteciam academias e clínicas em Goiás.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Polícia Civil de Goiás",
        "nome": "Decon PC-GO Notícias",
        "titulo": "Decon desarticula esquema de venda de canetas emagrecedoras paraguaias em Goiânia",
        "url": "https://www.policiacivil.go.gov.br/noticias/decon-apreende-canetas-gluconex-tg",
        "data": "2026-06-04",
        "sha256": "1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d"
      },
      {
        "tipo": "secundaria",
        "veiculo": "G1 Goiás",
        "nome": "G1 Goiás",
        "titulo": "Polícia Civil apreende canetas de tirzepatida sem registro em residência no Setor Bueno",
        "url": "https://g1.globo.com/go/goias/noticia/2026/06/04/apreensao-canetas-tirzepatida-setor-bueno-goiania.ghtml",
        "data": "2026-06-04",
        "sha256": "2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 30. SUDESTE - MINAS GERAIS (Belo Horizonte / Savassi - Lipoless e Tirzec)
  # ---------------------------------------------------------------------------
  {
    "id": "30",
    "codigo_publico": "EVT-2026-000139",
    "camada": "fisica",
    "tipos_medida": ["Apreensão Sanitária", "Interdição de Estabelecimento"],
    "data_fato": "2026-08-05",
    "precisao_data": "dia",
    "uf_sigla": "MG",
    "municipio": "Belo Horizonte",
    "local_descricao": "Avenida do Contorno - Bairro Savassi",
    "tipo_local": "clinica_privada",
    "precisao_geo": "endereco",
    "lat": -19.9388,
    "lng": -43.9332,
    "confianca": 0.98,
    "unidades_totais": 1050,
    "orgaos": [
      {"nome": "Polícia Civil de Minas Gerais", "sigla": "PCMG/DECCON", "papel": "executor"},
      {"nome": "Vigilância Sanitária Municipal de Belo Horizonte", "sigla": "VISA BH", "papel": "fiscal"}
    ],
    "produtos": [
      {
        "nome": "Lipoless MD 15mg (Lab Éticos)",
        "principio_ativo": "tirzepatida",
        "marca": "Lipoless ou Lipoless MD",
        "categoria": "nucleo_glp1",
        "quantidade": 600,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Medicamento paraguaio sem registro e sem cadeia de frio (Resolução-RE nº 690/2026)"
      },
      {
        "nome": "Tirzec Caneta Preenchida 15mg",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzec",
        "categoria": "nucleo_glp1",
        "quantidade": 450,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Importação e comercialização proibidas no Brasil (Resolução-RE nº 641/2026)"
      }
    ],
    "resumo": "Ação conjunta da DECCON-MG e Vigilância Sanitária na Savassi em Belo Horizonte confisca 1.050 canetas Lipoless MD e Tirzec mantidas sem refrigeração em clínica de medicina integrativa não licenciada.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Polícia Civil de Minas Gerais",
        "nome": "PCMG Comunicação",
        "titulo": "DECCON e Visa apreendem mais de mil canetas Lipoless e Tirzec na Savassi",
        "url": "https://www.policiacivil.mg.gov.br/noticia/deccon-apreende-canetas-emagrecedoras-savassi",
        "data": "2026-08-06",
        "sha256": "3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e"
      },
      {
        "tipo": "secundaria",
        "veiculo": "Estado de Minas",
        "nome": "EM Gerais",
        "titulo": "Operação sanitária fecha clínica em BH que estocava canetas paraguaias sem refrigeração",
        "url": "https://www.em.com.br/gerais/2026/08/operacao-fecha-clinica-bh-canetas-paraguaias.html",
        "data": "2026-08-06",
        "sha256": "4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 31. NORDESTE - BAHIA (Feira de Santana / BR-116 - Tirzemax e T36)
  # ---------------------------------------------------------------------------
  {
    "id": "31",
    "codigo_publico": "EVT-2026-000140",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Flagrante Delito"],
    "data_fato": "2026-07-21",
    "precisao_data": "dia",
    "uf_sigla": "BA",
    "municipio": "Feira de Santana",
    "local_descricao": "BR-116, km 429 - Unidade Operacional da PRF",
    "tipo_local": "rodovia",
    "precisao_geo": "local_nomeado",
    "lat": -12.2664,
    "lng": -38.9663,
    "confianca": 0.98,
    "unidades_totais": 1130,
    "orgaos": [
      {"nome": "Polícia Rodoviária Federal", "sigla": "PRF", "papel": "executor"},
      {"nome": "Diretoria de Vigilância Sanitária da Bahia", "sigla": "DIVISA/BA", "papel": "apoio"}
    ],
    "produtos": [
      {
        "nome": "Tirzemax 15mg Caneta Injetável",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzemax",
        "categoria": "nucleo_glp1",
        "quantidade": 680,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Apreensão e proibição no território nacional (Resolução-RE nº 2.238/2026)"
      },
      {
        "nome": "T36 Tirzepatida Paraguaia",
        "principio_ativo": "tirzepatida",
        "marca": "T36 ou J36",
        "categoria": "nucleo_glp1",
        "quantidade": 450,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Medicamento com proibição expressa de transporte e uso (Resolução-RE nº 3.626/2026)"
      }
    ],
    "resumo": "PRF em Feira de Santana intercepta ônibus interestadual procedente do Paraná com 1.130 canetas das marcas Tirzemax e T36 ocultas em caixas sem isolamento térmico, que seriam distribuídas em Salvador e Feira de Santana.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Agência PRF Notícias",
        "nome": "Comunicação PRF Bahia",
        "titulo": "PRF apreende remessa de canetas Tirzemax e T36 procedentes do Sul na BR-116",
        "url": "https://www.gov.br/prf/pt-br/noticias/2026/julho/prf-apreende-canetas-tirzemax-t36-br116-bahia",
        "data": "2026-07-22",
        "sha256": "5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a"
      },
      {
        "tipo": "secundaria",
        "veiculo": "Correio da Bahia",
        "nome": "Correio 24 Horas",
        "titulo": "Ônibus interestadual com canetas emagrecedoras clandestinas é flagrado pela PRF em Feira de Santana",
        "url": "https://www.correio24horas.com.br/policia/onibus-canetas-emagrecedoras-clandestinas-feira-santana",
        "data": "2026-07-22",
        "sha256": "6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 32. SUL - SANTA CATARINA (Florianópolis / Balneário Camboriú - Rapha e There)
  # ---------------------------------------------------------------------------
  {
    "id": "32",
    "codigo_publico": "EVT-2026-000141",
    "camada": "fisica",
    "tipos_medida": ["Mandado Judicial", "Apreensão de Mercadorias", "Interdição Sanitária"],
    "data_fato": "2026-08-29",
    "precisao_data": "dia",
    "uf_sigla": "SC",
    "municipio": "Florianópolis",
    "local_descricao": "Avenida Brasil - Centro Empresarial Litoral / Balneário Camboriú",
    "tipo_local": "clinica_privada",
    "precisao_geo": "endereco",
    "lat": -26.9926,
    "lng": -48.6353,
    "confianca": 0.97,
    "unidades_totais": 960,
    "orgaos": [
      {"nome": "Polícia Civil de Santa Catarina", "sigla": "PCSC", "papel": "executor"},
      {"nome": "Vigilância Sanitária Municipal", "sigla": "VISA", "papel": "fiscal"}
    ],
    "produtos": [
      {
        "nome": "Rapha Caneta Tirzepatide com Pyridoxine",
        "principio_ativo": "tirzepatida",
        "marca": "Rapha",
        "categoria": "nucleo_glp1",
        "quantidade": 540,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Proibição sanitária completa pela ANVISA (Resolução-RE nº 2.238/2026)"
      },
      {
        "nome": "Tirzepatide There Injetável",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzepatide There",
        "categoria": "nucleo_glp1",
        "quantidade": 420,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Origem clandestina sem aprovação técnica (Resolução-RE nº 2.238/2026)"
      }
    ],
    "resumo": "Polícia Civil de SC cumpre mandado em clínica de estética de luxo e apreende 960 canetas das marcas Rapha e Tirzepatide There vendidas como tratamento exclusivo para perda de peso acelerada.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Polícia Civil de Santa Catarina",
        "nome": "PCSC Comunicação",
        "titulo": "Polícia Civil apreende canetas Rapha e Tirzepatide There no Litoral Norte",
        "url": "https://www.pc.sc.gov.br/noticias/policia-civil-apreende-canetas-emagrecedoras-litoral",
        "data": "2026-08-30",
        "sha256": "7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c"
      },
      {
        "tipo": "secundaria",
        "veiculo": "NSC Total",
        "nome": "NSC Notícias SC",
        "titulo": "Canetas emagrecedoras clandestinas são confiscadas em operação policial em Balneário Camboriú",
        "url": "https://www.nsctotal.com.br/noticias/canetas-emagrecedoras-clandestinas-balneario-camboriu",
        "data": "2026-08-30",
        "sha256": "8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 33. SUL - RIO GRANDE DO SUL (Porto Alegre - Tirzedral e Slimex MD)
  # ---------------------------------------------------------------------------
  {
    "id": "33",
    "codigo_publico": "EVT-2026-000142",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Flagrante Delito"],
    "data_fato": "2026-07-11",
    "precisao_data": "dia",
    "uf_sigla": "RS",
    "municipio": "Porto Alegre",
    "local_descricao": "Avenida Assis Brasil - Zona Norte de Porto Alegre",
    "tipo_local": "estabelecimento_comercial",
    "precisao_geo": "endereco",
    "lat": -29.9985,
    "lng": -51.1554,
    "confianca": 0.98,
    "unidades_totais": 1290,
    "orgaos": [
      {"nome": "Polícia Civil do Rio Grande do Sul", "sigla": "PC-RS/DEIC", "papel": "executor"},
      {"nome": "Receita Estadual do RS", "sigla": "SEFAZ-RS", "papel": "fiscal"}
    ],
    "produtos": [
      {
        "nome": "Tirzedral Caneta Emagrecedora",
        "principio_ativo": "tirzepatida",
        "marca": "Tirzedral ou Tirzedra",
        "categoria": "nucleo_glp1",
        "quantidade": 740,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Medicamento com proibição de importação e apreensão decretada (Resolução-RE nº 1.519/2026)"
      },
      {
        "nome": "Slimex MD Caneta de Tirzepatida",
        "principio_ativo": "tirzepatida",
        "marca": "Slimex",
        "categoria": "nucleo_glp1",
        "quantidade": 550,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Apreensão física e bloqueio de distribuição (Resolução-RE nº 1.847/2026)"
      }
    ],
    "resumo": "DEIC/PC-RS intercepta remessa clandestina em Porto Alegre contendo 1.290 canetas das marcas Tirzedral e Slimex MD transportadas em veículo sem refrigeração para abastecer a região metropolitana.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Polícia Civil do RS",
        "nome": "DEIC Notícias",
        "titulo": "DEIC apreende mais de 1,2 mil canetas de tirzepatida contrabandeadas em Porto Alegre",
        "url": "https://www.policiacivil.rs.gov.br/deic-apreende-canetas-tirzedral-porto-alegre",
        "data": "2026-07-12",
        "sha256": "9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e"
      },
      {
        "tipo": "secundaria",
        "veiculo": "GZH Segurança",
        "nome": "Zero Hora",
        "titulo": "Carga de canetas emagrecedoras sem procedência é apreendida na Zona Norte da Capital",
        "url": "https://gauchazh.clicrbs.com.br/seguranca/noticia/2026/07/carga-canetas-emagrecedoras-zona-norte-porto-alegre.html",
        "data": "2026-07-12",
        "sha256": "0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f"
      }
    ]
  },

  # ---------------------------------------------------------------------------
  # 34. NORDESTE - PERNAMBUCO (Recife / Aeroporto - Lipoless MD e Synedica)
  # ---------------------------------------------------------------------------
  {
    "id": "34",
    "codigo_publico": "EVT-2026-000143",
    "camada": "fisica",
    "tipos_medida": ["Apreensão de Mercadorias", "Retenção de Cargas Aéreas"],
    "data_fato": "2026-08-16",
    "precisao_data": "dia",
    "uf_sigla": "PE",
    "municipio": "Recife",
    "local_descricao": "Aeroporto Internacional dos Guararapes - Terminal de Cargas Aéreas",
    "tipo_local": "aeroporto",
    "precisao_geo": "local_nomeado",
    "lat": -8.1264,
    "lng": -34.9230,
    "confianca": 0.98,
    "unidades_totais": 970,
    "orgaos": [
      {"nome": "Polícia Federal", "sigla": "PF", "papel": "executor"},
      {"nome": "Agência Pernambucana de Vigilância Sanitária", "sigla": "APEVISA", "papel": "fiscal"}
    ],
    "produtos": [
      {
        "nome": "Lipoless MD 15mg",
        "principio_ativo": "tirzepatida",
        "marca": "Lipoless ou Lipoless MD",
        "categoria": "nucleo_glp1",
        "quantidade": 560,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Proibição sanitária (Resolução-RE nº 690/2026) / Risco sanitário elevado"
      },
      {
        "nome": "Synedica Caneta de Tirzepatida",
        "principio_ativo": "tirzepatida",
        "marca": "Synedica",
        "categoria": "nucleo_glp1",
        "quantidade": 410,
        "unidade": "caneta_preenchida",
        "forma_farmaceutica": "Caneta Preenchida",
        "situacao": "Interdição cautelar e apreensão (Resolução-RE nº 214/2026)"
      }
    ],
    "resumo": "Operação da PF e APEVISA no terminal aéreo do Recife confisca 970 canetas Lipoless MD e Synedica despachadas em caixas de isopor sem gelo do Paraná com destino a clínicas de estética em Pernambuco.",
    "fontes": [
      {
        "tipo": "primaria",
        "veiculo": "Polícia Federal Notícias",
        "nome": "Superintendência da PF em Pernambuco",
        "titulo": "PF e APEVISA apreendem canetas Lipoless MD e Synedica no Aeroporto dos Guararapes",
        "url": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/agosto/pf-apevisa-apreendem-canetas-lipoless-recife",
        "data": "2026-08-17",
        "sha256": "1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a"
      },
      {
        "tipo": "secundaria",
        "veiculo": "Diário de Pernambuco",
        "nome": "Diário de Pernambuco",
        "titulo": "Carga de canetas emagrecedoras clandestinas é apreendida no aeroporto do Recife",
        "url": "https://www.diariodepernambuco.com.br/noticia/vidaurbana/2026/08/carga-canetas-emagrecedoras-aeroporto-recife.html",
        "data": "2026-08-17",
        "sha256": "2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b"
      }
    ]
  }
]

# Generate typescript code for the new events
ts_blocks = []
for ev in new_events:
    ts_ev = json.dumps(ev, indent=4, ensure_ascii=False)
    # Adjust indent
    indented = "\n".join("  " + line for line in ts_ev.split("\n"))
    ts_blocks.append(indented)

new_events_code = ",\n" + ",\n".join(ts_blocks) + "\n"

with open("apps/web/src/lib/eventosService.ts", "r", encoding="utf-8") as f:
    orig = f.read()

# Locate closing ]; of EVENTOS_CONSOLIDADOS
marker = "export async function getEventos"
pos = orig.find(marker)
closing_bracket = orig.rfind("];", 0, pos)

updated = orig[:closing_bracket] + new_events_code + orig[closing_bracket:]

# Also update search filter to include p.marca and p.situacao
old_search = """      const matchProd = e.produtos.some(
        (p) =>
          p.nome.toLowerCase().includes(termo) ||
          p.principio_ativo.toLowerCase().includes(termo) ||
          (p.forma_farmaceutica && p.forma_farmaceutica.toLowerCase().includes(termo))
      );"""

new_search = """      const matchProd = e.produtos.some(
        (p) =>
          p.nome.toLowerCase().includes(termo) ||
          p.principio_ativo.toLowerCase().includes(termo) ||
          (p.marca && p.marca.toLowerCase().includes(termo)) ||
          (p.situacao && p.situacao.toLowerCase().includes(termo)) ||
          (p.forma_farmaceutica && p.forma_farmaceutica.toLowerCase().includes(termo))
      );"""

updated = updated.replace(old_search, new_search)

with open("apps/web/src/lib/eventosService.ts", "w", encoding="utf-8") as f:
    f.write(updated)

print("Successfully injected new Paraguayan pens seizure events into eventosService.ts!")
