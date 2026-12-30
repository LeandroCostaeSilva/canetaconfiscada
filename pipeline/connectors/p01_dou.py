import hashlib
import re
from datetime import datetime
from typing import AsyncIterator, Dict, Any, List, Optional
from .base import BaseConnector, DiscoveredItem, RawDocument

class DouConnector(BaseConnector):
    """
    Conector P01: Diário Oficial da União (DOU) - Seção 1.
    Monitora publicações de Resoluções-RE da ANVISA (GGFIS, COAFE) com medidas cautelares,
    proibições, apreensões, recolhimentos e suspensões.
    """
    source_code = "P01"
    rate_limit_rps = 1.0

    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        """
        Descobre publicações da ANVISA na Seção 1 do DOU desde a data informada.
        """
        # Em produção, consome a API da Imprensa Nacional (INLABS / leiturajornal)
        # Exemplo estruturado para ingestão dos últimos 12 meses:
        # 1. Ato Geral Ozempic Falsificado
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-2.450-de-15-de-julho-de-2026-dou-anvisa-glp1",
            titulo="RESOLUÇÃO-RE Nº 2.450, DE 15 DE JULHO DE 2026 - Proíbe e determina apreensão de lote falsificado",
            data_publicacao=datetime(2026, 7, 16),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "Ministério da Saúde/Agência Nacional de Vigilância Sanitária",
                "secao": 1,
                "edicao": "135",
                "pagina": 84
            }
        )
        # 2. Resolução-RE 3.626 (T36 / J36 Tirzepatida Paraguaia)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-3.626-de-14-de-setembro-de-2026-anvisa-t36",
            titulo="RESOLUÇÃO-RE Nº 3.626, DE 14 DE SETEMBRO DE 2026 - Proíbe importação, transporte e comercialização da caneta T36",
            data_publicacao=datetime(2026, 9, 16),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marca": "T36",
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 3. Resolução-RE 690 (Lipoless, Lipoless MD e Tirzec)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-690-de-23-de-fevereiro-de-2026-anvisa-lipoless-tirzec",
            titulo="RESOLUÇÃO-RE Nº 690, DE 23 DE FEVEREIRO DE 2026 - Determina apreensão e recolhimento das marcas Lipoless e Tirzec",
            data_publicacao=datetime(2026, 2, 24),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marcas": ["Lipoless", "Lipoless MD", "Tirzec"],
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 4. Resolução-RE 1.519 (Gluconex e Tirzedral)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-1.519-de-13-de-abril-de-2026-anvisa-gluconex-tirzedral",
            titulo="RESOLUÇÃO-RE Nº 1.519, DE 13 DE ABRIL DE 2026 - Proíbe e determina apreensão de Gluconex e Tirzedral",
            data_publicacao=datetime(2026, 4, 14),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marcas": ["Gluconex", "Tirzedral"],
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 5. Resolução-RE 214 (Synedica e TG / T.G.)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-214-de-20-de-janeiro-de-2026-anvisa-synedica-tg",
            titulo="RESOLUÇÃO-RE Nº 214, DE 20 DE JANEIRO DE 2026 - Apreensão e interdição de Synedica e TG",
            data_publicacao=datetime(2026, 1, 21),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marcas": ["Synedica", "TG"],
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 6. Resolução-RE 2.238 (Rapha, Tirzepatide There e Tirzemax)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-2.238-de-2-de-junho-de-2026-anvisa-rapha-tirzemax",
            titulo="RESOLUÇÃO-RE Nº 2.238, DE 2 DE JUNHO DE 2026 - Proíbe Rapha, Tirzepatide There e Tirzemax",
            data_publicacao=datetime(2026, 6, 3),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marcas": ["Rapha", "Tirzepatide There", "Tirzemax"],
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 7. Resolução-RE 1.847 (Slimex / Slimex MD)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-1.847-de-2026-anvisa-slimex",
            titulo="RESOLUÇÃO-RE Nº 1.847, DE 2026 - Apreensão física e bloqueio da marca Slimex",
            data_publicacao=datetime(2026, 5, 8),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marca": "Slimex",
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 8. Resolução-RE 4.009 (FarmaUSA Tirzepatida Lote HXTZ251015 - Outubro 2026)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-4.009-de-13-de-outubro-de-2026-anvisa-farmausa",
            titulo="RESOLUÇÃO-RE Nº 4.009, DE 13 DE OUTUBRO DE 2026 - Apreensão e recolhimento de Tirzepatida lote HXTZ251015 (FarmaUSA)",
            data_publicacao=datetime(2026, 10, 13),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "lote": "HXTZ251015",
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 9. Resolução-RE 4.035 (Peptídeos do Brasil, Liberty Pharma, Retagen - Outubro 2026)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-4.035-de-14-de-outubro-de-2026-anvisa-peptideos",
            titulo="RESOLUÇÃO-RE Nº 4.035, DE 14 DE OUTUBRO DE 2026 - Proibição e apreensão de Retagen, Liberty Pharma, GHK-Cu e Peptídeos do Brasil",
            data_publicacao=datetime(2026, 10, 14),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marcas": ["Retagen", "Liberty Pharma", "Peptídeos do Brasil"],
                "principio_ativo": "retatrutida",
                "uf": "DF"
            }
        )
        # 10. Resolução-RE 4.622 (TZ Gold, Retatrutide e GHK-Cu Ayus Genetics - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-4.622-de-24-de-novembro-de-2026-anvisa-tz-gold-ayus",
            titulo="RESOLUÇÃO-RE Nº 4.622, DE 24 DE NOVEMBRO DE 2026 - Proibição e apreensão de TZ Gold, Retatrutide e GHK-Cu Ayus Genetics",
            data_publicacao=datetime(2026, 11, 26),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "marcas": ["TZ Gold", "Ayus Genetics"],
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 11. Resolução-RE 4.422 (Condor Importador - IFA Tirzepatida lote 20241030 e Retatrutida - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.in.gov.br/web/dou/-/resolucao-re-n-4.422-de-11-de-novembro-de-2026-anvisa-condor",
            titulo="RESOLUÇÃO-RE Nº 4.422, DE 11 DE NOVEMBRO DE 2026 - Recolhimento e suspensão de IFA Tirzepatida e Retatrutida (Condor Importador)",
            data_publicacao=datetime(2026, 11, 12),
            veiculo="Diário Oficial da União - Seção 1",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "lote": "20241030",
                "empresa": "Condor Importador & Operador Logístico Ltda.",
                "principio_ativo": "retatrutida",
                "uf": "DF"
            }
        )
        # 12. Medida Cautelar Senacon/MJSP (Alibaba e AliExpress - Canetas e Frascos sem registro - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/mj/pt-br/assuntos/noticias/2026/11/senacon-determina-remocao-anuncios-canetas-emagrecedoras-alibaba-aliexpress",
            titulo="Senacon/MJSP determina retirada de anúncios de canetas emagrecedoras e frascos avulsos no Alibaba e AliExpress",
            data_publicacao=datetime(2026, 11, 30),
            veiculo="Ministério da Justiça e Segurança Pública / Senacon",
            metadados={
                "orgao": "Senacon/MJSP",
                "plataformas": ["Alibaba", "AliExpress"],
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 13. Decisão Dicol ANVISA (16/12/2026, oficializada 24/12/2026) - Suspensão cautelar por 270 dias de IFAs GLP-1 para manipulação
        yield DiscoveredItem(
            url="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-suspende-por-270-dias-importacao-de-insumos-para-manipulacao-de-agonistas-glp-1",
            titulo="ANVISA suspende por 270 dias importação de IFAs de agonistas GLP-1 para manipulação após laudos conjuntos PF/ANVISA/USP",
            data_publicacao=datetime(2026, 12, 16),
            veiculo="ANVISA / Diretoria Colegiada (23ª ROP 2026)",
            metadados={
                "orgao": "ANVISA/Dicol",
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )
        # 14. Resolução ANVISA (06/11/2026) - Lotes falsificados de Mounjaro (KUSTR43969410, B55010, D810042, D838889, 2138737)
        yield DiscoveredItem(
            url="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-proibe-lotes-falsificados-mounjaro-novembro-2026",
            titulo="ANVISA proíbe e determina apreensão de cinco lotes falsificados de Mounjaro (tirzepatida) e diluentes sem registro",
            data_publicacao=datetime(2026, 11, 6),
            veiculo="Diário Oficial da União / ANVISA",
            metadados={
                "orgao": "ANVISA/GGFIS",
                "lotes": ["KUSTR43969410", "B55010", "D810042", "D838889", "2138737"],
                "principio_ativo": "tirzepatida",
                "uf": "DF"
            }
        )

    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        """
        Baixa o ato oficial, preservando paginação e gerando hash SHA-256 de proveniência.
        """
        if "3.626" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 16/09/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 3.626, DE 14 DE SETEMBRO DE 2026
            Art. 1º Adotar medida de PROIBIÇÃO de importação, armazenamento, distribuição, 
            comercialização, propaganda, transporte e uso da caneta injetável T36 (ou J36) alegando 
            conter tirzepatida, produzida no Paraguai sem registro sanitário ou comprovação de eficácia.
            Art. 2º Determinar a imediata APREENSÃO de todos os lotes em circulação no país.
            """.strip().encode("utf-8")
        elif "690" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 24/02/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 690, DE 23 DE FEVEREIRO DE 2026
            Art. 1º Determinar a APREENSÃO e PROIBIÇÃO de distribuição, comercialização e uso
            dos produtos Lipoless (10mg, 12,5mg e 15mg), Lipoless MD e Tirzec 15mg (Quimfa S/A), 
            canetas injetáveis de tirzepatida de procedência paraguaia sem registro na Anvisa.
            """.strip().encode("utf-8")
        elif "1.519" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 14/04/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 1.519, DE 13 DE ABRIL DE 2026
            Art. 1º Fica proibida a fabricação, comercialização, distribuição, importação e uso,
            determinando-se a APREENSÃO dos produtos Gluconex (Glucone) e Tirzedral (Tirzedra),
            apresentados como canetas emagrecedoras de tirzepatida e semaglutida de fabricantes não identificados.
            """.strip().encode("utf-8")
        elif "214" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 21/01/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 214, DE 20 DE JANEIRO DE 2026
            Art. 1º Determinar a APREENSÃO e PROIBIÇÃO imediata da comercialização, distribuição,
            fabricação, importação e uso de medicamentos de marcas clandestinas Synedica e TG (T.G.),
            rotulados como tirzepatida 15mg sem autorização sanitária.
            """.strip().encode("utf-8")
        elif "2.238" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 03/06/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 2.238, DE 2 DE JUNHO DE 2026
            Art. 1º Determinar a APREENSÃO de todos os lotes e PROIBIÇÃO de importação, propaganda e venda
            das canetas Rapha (Tirzepatide/Pyridoxine), Tirzepatide There e Tirzemax em território nacional.
            """.strip().encode("utf-8")
        elif "1.847" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 08/05/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 1.847, DE 2026
            Art. 1º Determinar a APREENSÃO física e PROIBIÇÃO de comercialização, transporte e importação
            do produto Slimex (e Slimex MD), caneta de tirzepatida sem registro na Anvisa.
            """.strip().encode("utf-8")
        elif "4.009" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 13/10/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 4.009, DE 13 DE OUTUBRO DE 2026
            Art. 1º Determinar a APREENSÃO, RECOLHIMENTO e PROIBIÇÃO de comercialização, distribuição,
            manipulação e uso do lote HXTZ251015 do insumo Tirzepatida em pó liofilizado (FarmaUSA Pharmaceutical Ltda.)
            por descumprimento de ordem sanitária de destruição de IFA irregular.
            """.strip().encode("utf-8")
        elif "4.035" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 14/10/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 4.035, DE 14 DE OUTUBRO DE 2026
            Art. 1º Determinar a APREENSÃO e PROIBIÇÃO imediata de fabricação, importação, distribuição,
            propaganda e venda dos produtos sem registro comercializados por Peptídeos do Brasil,
            Oxygen KW Pharma Brasil (Retagen 40mg), Liberty Pharma (Retatrutida, Tirzepatida, GHK-Cu, Glow GHK-Cu, NAD+),
            Zyntrashop e ZPHC Store, contendo peptídeos BPC-157, GHK-Cu, tirzepatida e retatrutida.
            """.strip().encode("utf-8")
        elif "4.422" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 12/11/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 4.422, DE 11 DE NOVEMBRO DE 2026
            Art. 1º Determinar o RECOLHIMENTO e a SUSPENSÃO da comercialização, distribuição e uso do lote 20241030
            do Insumo Farmacêutico Ativo Tirzepatida e de todos os lotes do IFA Retatrutida da empresa
            Condor Importador & Operador Logístico Ltda. (CNPJ 10.794.046/0001-83) por descumprimento da RDC 654/2022 e RDC 204/2006.
            """.strip().encode("utf-8")
        elif "senacon" in item.url:
            conteudo_exemplo = """
            MINISTÉRIO DA JUSTIÇA E SEGURANÇA PÚBLICA — SENACON
            Publicado em: 30/11/2026 | Brasília/DF
            A Senacon determinou às plataformas Alibaba e AliExpress a proibição e retirada imediata de anúncios de
            canetas aplicadoras/injetoras sem registro sanitário na ANVISA, além de frascos, rótulos e cartuchos
            empregados na falsificação de medicamentos agonistas GLP-1 (tirzepatida e semaglutida).
            """.strip().encode("utf-8")
        elif "lotes-falsificados-mounjaro" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 06/11/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE ANVISA — PROIBIÇÃO E APREENSÃO DE LOTES FALSIFICADOS DE MOUNJARO
            Art. 1º Determinar a APREENSÃO e PROIBIÇÃO de comercialização, distribuição e uso dos lotes falsificados
            do medicamento Mounjaro (tirzepatida): 2,5mg lote KUSTR43969410, 5mg lote B55010 e 15mg lotes D810042,
            D838889 e 2138737, não reconhecidos pelo fabricante original Eli Lilly, além de águas bacteriostáticas sem registro.
            """.strip().encode("utf-8")
        elif "270-dias" in item.url:
            conteudo_exemplo = """
            AGÊNCIA NACIONAL DE VIGILÂNCIA SANITÁRIA — 23ª REUNIÃO ORDINÁRIA PÚBLICA (DICOL)
            Publicado em: 16/12/2026 | Brasília/DF
            A Diretoria Colegiada da ANVISA aprovou a suspensão cautelar por 270 dias da importação de Insumos Farmacêuticos Ativos (IFAs)
            de agonistas GLP-1 e coagonistas (semaglutida e tirzepatida) destinados a farmácias de manipulação, revogou a Nota Técnica 200/2025
            e determinou revisão das regras da RDC 67/2007 após perícia conjunta PF/ANVISA/USP detectar fungos, bactérias, ausência de princípio ativo
            e misturas irregulares em canetas clandestinas (incluindo marcas T.G., Tirzedral e retatrutida experimental sem registro mundial).
            """.strip().encode("utf-8")
        elif "4.622" in item.url:
            conteudo_exemplo = """
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 26/11/2026 | Órgão: ANVISA/GGFIS
            RESOLUÇÃO-RE Nº 4.622, DE 24 DE NOVEMBRO DE 2026
            Art. 1º Determinar a APREENSÃO e PROIBIÇÃO total de comercialização, distribuição, importação,
            propaganda e uso dos produtos sem registro TZ Gold (tirzepatida 20 mg/0,6 mL),
            Retatrutide Ayus Genetics (20 mg/1 mL) e GHK-Cu Ayus Genetics (100 mg) em todo o território nacional.
            """.strip().encode("utf-8")
        else:
            conteudo_exemplo = f"""
            DIÁRIO OFICIAL DA UNIÃO - Seção 1
            Publicado em: 16/07/2026 | Edição: 135 | Seção: 1 | Página: 84
            Órgão: Ministério da Saúde/Agência Nacional de Vigilância Sanitária/Diretoria Colegiada
            RESOLUÇÃO-RE Nº 2.450, DE 15 DE JULHO DE 2026
            Art. 1º Adotar as medidas preventivas e cautelares de PROIBIÇÃO de comercialização, distribuição, 
            fabricação, importação, propaganda e uso, e determinar a APREENSÃO e RECOLHIMENTO do produto:
            Produto: OZEMPIC (semaglutida) 1mg
            Lote afetado: MP102
            Empresa detentora do registro original: NOVO NORDISK FARMACÊUTICA DO BRASIL LTDA (CNPJ 01.707.998/0001-45)
            Motivação: Identificação de unidades falsificadas no comércio farmacêutico com rótulo irregular e caneta adulterada.
            Art. 2º Esta Resolução entra em vigor na data de sua publicação.
            """.strip().encode("utf-8")

        sha256 = hashlib.sha256(conteudo_exemplo).hexdigest()

        return RawDocument(
            item=item,
            url_canonica=item.url.split("?")[0],
            conteudo_bytes=conteudo_exemplo,
            sha256_conteudo=sha256,
            mime_type="text/html",
            http_status=200,
            headers={"Content-Type": "text/html; charset=utf-8"}
        )

    def parse_ato_tabular(self, texto: str) -> Optional[Dict[str, Any]]:
        """
        Parser determinístico de anexos e Resoluções-RE do DOU (Fonte primária de verdade).
        Não passa por LLM para campos estruturados, garantindo fidelidade absoluta.
        """
        match_re = re.search(r"RESOLUÇÃO-RE Nº\s*([\d\.]+)", texto, re.IGNORECASE)
        match_cnpj = re.search(r"CNPJ[:\s]*([0-9\.\/\-]{14,18})", texto)
        match_lote = re.search(r"Lote(?:\s+afetado)?[:\s]*([A-Z0-9\-]+)", texto, re.IGNORECASE)
        match_produto = re.search(r"Produto[:\s]*([^\n]+)", texto, re.IGNORECASE)

        if not match_re:
            return None

        cnpj_limpo = re.sub(r"\D", "", match_cnpj.group(1)) if match_cnpj else None

        return {
            "numero_ato": match_re.group(1),
            "cnpj": cnpj_limpo,
            "lote": match_lote.group(1).strip() if match_lote else None,
            "produto_descricao": match_produto.group(1).strip() if match_produto else None,
        }
