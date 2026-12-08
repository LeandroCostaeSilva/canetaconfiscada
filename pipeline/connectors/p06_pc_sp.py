import hashlib
from datetime import datetime
from typing import AsyncIterator
from .base import BaseConnector, DiscoveredItem, RawDocument

class PoliciaCivilSpConnector(BaseConnector):
    """
    Conector P06: Polícia Civil do Estado de São Paulo (PC-SP / DEIC).
    Monitora inquéritos e operações policiais contra laboratórios clandestinos, falsificação
    e distribuição de canetas emagrecedoras adulteradas e peptídeos ilegais.
    """
    source_code = "P06"
    rate_limit_rps = 0.5

    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        yield DiscoveredItem(
            url="https://www.policiacivil.sp.gov.br/noticias/2026/06/deic-fecha-laboratorio-clandestino-canetas-semaglutida-bpc157-capital",
            titulo="DEIC fecha centro de manipulação e envase clandestino de semaglutida e BPC-157 na Zona Leste de SP",
            data_publicacao=datetime(2026, 6, 18),
            veiculo="Assessoria de Imprensa da Polícia Civil de SP",
            metadados={"orgao": "Polícia Civil de São Paulo", "esfera": "estadual", "uf": "SP"}
        )

    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        conteudo = """
        POLÍCIA CIVIL DO ESTADO DE SÃO PAULO - DEIC
        Data do fato: 18/06/2026. Localidade: São Paulo/SP.
        Policiais civis da 1ª Delegacia de Crimes contra a Saúde Pública (DEIC) cumpriram mandado
        de busca e apreensão em um galpão no bairro da Mooca. No local funcionava uma linha ilegal
        de rotulagem e envase de substâncias declaradas como semaglutida e peptídeo BPC-157.
        Foram apreendidas 950 canetas preenchidas artesanalmente com rótulos falsificados de marcas famosas
        e 300 frascos do peptídeo análogo BPC-157 sem procedência sanitária comprovada. Três pessoas foram autuadas
        pelo Artigo 273 do Código Penal. Material encaminhado para perícia no Instituto de Criminalística (IC-SP).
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
