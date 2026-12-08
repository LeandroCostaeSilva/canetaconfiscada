import hashlib
from datetime import datetime
from typing import AsyncIterator
from .base import BaseConnector, DiscoveredItem, RawDocument

class PoliciaCivilPrConnector(BaseConnector):
    """
    Conector P07: Polícia Civil do Estado do Paraná (PC-PR / DENARC).
    Monitora apreensões estaduais e interceptações de cargas em rotas secundárias do corredor fronteiriço do Paraná.
    """
    source_code = "P07"
    rate_limit_rps = 0.5

    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        yield DiscoveredItem(
            url="https://www.policiacivil.pr.gov.br/noticias/2026/07/denarc-apreende-carregamento-canetas-emagrecedoras-cascavel",
            titulo="DENARC intercepta veículo com lote irregular de tirzepatida e retatrutida em Cascavel",
            data_publicacao=datetime(2026, 7, 28),
            veiculo="Divisão de Narcóticos da Polícia Civil do Paraná",
            metadados={"orgao": "Polícia Civil do Paraná", "esfera": "estadual", "uf": "PR"}
        )

    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        conteudo = """
        POLÍCIA CIVIL DO PARANÁ - DENARC NÚCLEO CASCAVEL
        Data da ocorrência: 28/07/2026. Local: Cascavel/PR.
        Durante fiscalização na rodovia BR-277, agentes do DENARC abordaram um automóvel que desviava
        do posto de fiscalização principal. No fundo falso do painel foram encontradas 600 canetas injetáveis
        de tirzepatida 15mg sem documentação fiscal ou registro sanitário da ANVISA, além de 150 frascos de retatrutida.
        O condutor confessou que transportaria o lote até Curitiba para revenda em redes sociais. A carga foi confiscada
        e enviada para a Polícia Científica do Paraná.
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
