import asyncio
from datetime import datetime, timedelta
from typing import List, Dict, Any

from pipeline.connectors.p01_dou import DouConnector
from pipeline.connectors.p03_receita import ReceitaFederalConnector
from pipeline.connectors.p04_pf import PoliciaFederalConnector
from pipeline.connectors.p05_prf import PrfConnector
from pipeline.connectors.p06_pc_sp import PoliciaCivilSpConnector
from pipeline.connectors.p07_pc_pr import PoliciaCivilPrConnector
from pipeline.connectors.p08_visas import VisasEstaduaisConnector
from pipeline.connectors.p09_datajud import DatajudConnector
from pipeline.connectors.s01_gnews import GoogleNewsConnector

from pipeline.etl.extract_text import TextExtractor
from pipeline.etl.pre_filter import PreFilter
from pipeline.etl.triage import TriageEngine
from pipeline.etl.extract_llm import ExtractorEngine
from pipeline.etl.geocode import Geocoder
from pipeline.etl.dedup import Deduplicator
from pipeline.etl.publish import Publisher

async def executar_carga_12_meses():
    print("==================================================================")
    print(" [Radar GLP-1 Brasil] Pipeline ETL Otimizado - Carga 12 Meses")
    print(" Cobertura Ampliada: Núcleo GLP-1, Co-agonistas & Peptídeos Fora do Núcleo")
    print(" Território Nacional: Norte, Nordeste, Centro-Oeste, Sudeste e Sul")
    print("==================================================================")

    data_limite = datetime.now() - timedelta(days=365)
    print(f"Data de corte da janela histórica: {data_limite.strftime('%Y-%m-%d')}")

    termos_dicionario = [
        # Núcleo GLP-1 & Co-agonistas
        "semaglutida", "tirzepatida", "liraglutida", "dulaglutida", "ozempic",
        "mounjaro", "wegovy", "zepbound", "retatrutida", "cagrilintida",
        "cagrisema", "orforglipron", "mazdutida", "survodutida",
        "caneta emagrecedora", "caneta para emagrecer", "injecao para emagrecer",

        # Marcas Paraguaias & Clandestinas Irregulares (Ações Fiscais Anvisa)
        "t36", "j36", "lipoless", "lipoless md", "tirzec", "gluconex", "glucone",
        "tirzedral", "tirzedra", "tg", "t.g.", "synedica", "rapha", "slimex", "slimex md",
        "tirzepatide there", "tirzemax", "caneta paraguaia", "mounjaro do paraguai",
        "tz gold", "retagen", "ayus genetics", "liberty pharma", "peptideos do brasil",

        # Peptídeos Fora do Núcleo (Estética, Pesquisa, Anabolismo)
        "bpc-157", "tb-500", "cjc-1295", "ipamorelin", "melanotan",
        "pt-141", "ghrp-2", "ghrp-6", "sermorelin", "tesamorelin",
        "epithalon", "aod-9604", "mots-c", "ghk-cu", "nad+", "igf-1", "peptideo",
        "research peptide", "peptideo de pesquisa", "frasco liofilizado",
        "not for human consumption"
    ]
    pre_filtro = PreFilter(termos_dicionario)

    conectores = [
        DouConnector(),
        ReceitaFederalConnector(),
        PoliciaFederalConnector(),
        PrfConnector(),
        PoliciaCivilSpConnector(),
        PoliciaCivilPrConnector(),
        VisasEstaduaisConnector(),
        DatajudConnector(),
        GoogleNewsConnector(),
    ]

    documentos_processados = 0
    eventos_consolidados: List[Dict[str, Any]] = []

    for conector in conectores:
        print(f"\n-> Conector [{conector.source_code}] em execução...")
        async for item in conector.discover(since=data_limite):
            raw_doc = await conector.fetch(item)
            documentos_processados += 1

            # E3: Extração de texto limpo
            texto_limpo = TextExtractor.extract_from_html(raw_doc.conteudo_bytes)

            # E4: Pré-filtro determinístico por dicionário
            candidato, termos = pre_filtro.avaliar(texto_limpo)
            if not candidato:
                print(f"  [Ignorado] Sem termos de interesse: {item.titulo[:40]}")
                continue

            # E5: Triagem de relevância
            triagem = TriageEngine.classificar_heuristica(texto_limpo)
            if not triagem["relevante"]:
                print(f"  [Descartado] Triagem julgou irrelevante: {triagem['justificativa_curta']}")
                continue

            # E6: Extração estruturada JSON
            extracao = ExtractorEngine.extrair_evento_heuristico(
                texto_limpo,
                {
                    "fonte_codigo": conector.source_code,
                    "url": raw_doc.url_canonica,
                    "titulo": item.titulo,
                    "data_publicacao": item.data_publicacao.strftime("%Y-%m-%d") if item.data_publicacao else "2026-08-23",
                    "veiculo": item.veiculo,
                    "uf": item.metadados.get("uf"),
                    "municipio": item.metadados.get("municipio"),
                }
            )

            # E7/E8/E9: Geocodificação, Deduplicação e Consolidação
            for ev_candidato in extracao.get("eventos", []):
                loc = ev_candidato.get("localizacao", {})
                lat_r, lng_r, ibge, lat_e, lng_e = Geocoder.geocodificar(
                    loc.get("municipio", "Brasília"),
                    loc.get("uf", "DF"),
                    loc.get("precisao_geo", "municipio"),
                    item.url
                )
                ev_candidato["lat"] = lat_e
                ev_candidato["lng"] = lng_e
                ev_candidato["codigo_ibge"] = ibge
                ev_candidato["id"] = f"EVT-DEMO-{len(eventos_consolidados) + 1:03d}"

                decisao, alvo_id, score = Deduplicator.avaliar_candidato(ev_candidato, eventos_consolidados)

                if decisao == "vinculado" and alvo_id:
                    print(f"  [Deduplicação C1-C5] Vinculado ao evento existente {alvo_id} (Score: {score:.2f})")
                    alvo = next(e for e in eventos_consolidados if e["id"] == alvo_id)
                    Publisher.consolidar_campos(alvo, ev_candidato)
                else:
                    prods_desc = ", ".join([p.get("principio_ativo", "") for p in ev_candidato.get("produtos", [])])
                    print(f"  [Novo Evento] Publicado {ev_candidato['id']} em {loc.get('municipio')}/{loc.get('uf')} [{prods_desc}] (Score match: {score:.2f})")
                    eventos_consolidados.append(ev_candidato)

    # Estatísticas de cobertura
    total_glp1 = sum(
        1 for e in eventos_consolidados
        if any(p.get("categoria") == "nucleo_glp1" for p in e.get("produtos", []))
    )
    total_peptideos = sum(
        1 for e in eventos_consolidados
        if any(p.get("categoria") == "peptideo_fora_nucleo" for p in e.get("produtos", []))
    )
    ufs_cobertas = sorted(list(set(e.get("localizacao", {}).get("uf") for e in eventos_consolidados if e.get("localizacao", {}).get("uf"))))

    print("\n==================================================================")
    print(" [Resultado da Execução do Pipeline ETL]")
    print(f" Total de Documentos Inspecionados: {documentos_processados}")
    print(f" Total de Eventos Fiscais Únicos: {len(eventos_consolidados)}")
    print(f" Eventos com Núcleo GLP-1 & Análogos: {total_glp1}")
    print(f" Eventos com Peptídeos Fora do Núcleo: {total_peptideos}")
    print(f" UFs com Cobertura Mapeada ({len(ufs_cobertas)} UFs): {', '.join(ufs_cobertas)}")
    print(" Eventos consolidados e deduplicados com sucesso.")
    print("==================================================================")

if __name__ == "__main__":
    asyncio.run(executar_carga_12_meses())
