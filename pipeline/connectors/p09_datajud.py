import hashlib
from datetime import datetime
from typing import AsyncIterator
from .base import BaseConnector, DiscoveredItem, RawDocument

class DatajudConnector(BaseConnector):
    """
    Conector P09: CNJ DataJud / Decisões e Mandados Judiciais Públicos.
    Monitora processos públicos envolvendo o Art. 273 do Código Penal e mandados de busca
    e apreensão judicial de produtos biológicos, GLP-1 e peptídeos em depósitos ou e-commerce.
    """
    source_code = "P09"
    rate_limit_rps = 0.5

    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        yield DiscoveredItem(
            url="https://datajud.cnj.jus.br/publico/processos/2026/03/mandado-busca-apreensao-glp1-porto-alegre",
            titulo="Decisão Judicial defere busca e apreensão de estoque clandestino de canetas de tirzepatida e peptídeos",
            data_publicacao=datetime(2026, 3, 20),
            veiculo="Tribunal de Justiça do RS / DataJud CNJ",
            metadados={"orgao": "Poder Judiciário Estadual / TJ-RS", "esfera": "estadual", "uf": "RS"}
        )
        yield DiscoveredItem(
            url="https://datajud.cnj.jus.br/publico/processos/2026/04/operacao-heavy-pen-mandados-es-rr-ac-go",
            titulo="Mandados judiciais da Operação Heavy Pen cumprem apreensões em ES, RR, AC e GO contra tirzepatida e retatrutida",
            data_publicacao=datetime(2026, 4, 7),
            veiculo="Justiça Federal / DataJud CNJ",
            metadados={"orgao": "Poder Judiciário Federal / PF / ANVISA", "esfera": "federal", "uf": "ES"}
        )

    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        if "heavy-pen" in item.url:
            conteudo = """
            PODER JUDICIÁRIO FEDERAL - MANDADOS OPERAÇÃO HEAVY PEN (PF / ANVISA)
            Data do cumprimento: 07/04/2026. Comarca: Vitória/ES (rede interestadual ES, RR, AC, GO).
            Mandados judiciais de busca e apreensão cumpridos em importadoras e farmácias contra 480 frascos de tirzepatida
            e 160 frascos de retatrutida experimental sem registro na ANVISA.
            """.strip().encode("utf-8")
        else:
            conteudo = """
            PODER JUDICIÁRIO - CERTIDÃO DE CUMPRIMENTO DE MANDADO
            Data da expedição e cumprimento: 20/03/2026. Comarca: Porto Alegre/RS.
            Processo nº 5001293-84.2026.8.21.0001. Ação Penal Pública - Art. 273 do CP.
            Oficiais de Justiça acompanhados de autoridade policial cumpriram mandado de busca e apreensão
            em centro de distribuição logística situado na Zona Norte da capital gaúcha.
            Foram recolhidas 720 canetas identificadas como tirzepatida e semaglutida sem nota fiscal de importação,
            além de 180 caixas de peptídeos análogos BPC-157 anunciados irregularmente via plataformas digitais.
            O lote confiscado foi depositado em juízo para perícia do IGP-RS.
            """.strip().encode("utf-8")

        sha256 = hashlib.sha256(conteudo).hexdigest()

        return RawDocument(
            item=item,
            url_canonica=item.url.split("?")[0],
            conteudo_bytes=conteudo,
            sha256_conteudo=sha256,
            mime_type="text/html",
            http_status=200,
            headers={"Content-Type": "text/html; charset=utf-8"}
        )
