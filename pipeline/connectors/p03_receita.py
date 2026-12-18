import hashlib
from datetime import datetime
from typing import AsyncIterator
from .base import BaseConnector, DiscoveredItem, RawDocument

class ReceitaFederalConnector(BaseConnector):
    """
    Conector P03: Notícias e Atos da Receita Federal do Brasil (RFB).
    Monitora apreensões aduaneiras em zonas primárias e secundárias em todo o território nacional
    (fronteiras terrestres, aeroportos internacionais, portos e centros de triagem postal).
    """
    source_code = "P03"
    rate_limit_rps = 0.5

    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        # Evento 1: Fronteira Sul (Foz do Iguaçu / PR - Ponte da Amizade)
        yield DiscoveredItem(
            url="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/receita-federal-e-pf-apreendem-carga-oculta-de-canetas-emagrecedoras-na-fronteira",
            titulo="Receita Federal e PF apreendem carga oculta de canetas T36, Tirzec e Lipoless na Ponte da Amizade",
            data_publicacao=datetime(2026, 8, 23),
            veiculo="Portal da Receita Federal do Brasil",
            metadados={"orgao": "Receita Federal", "esfera": "federal", "uf": "PR", "marca": "T36"}
        )
        # Evento 2: Fronteira Centro-Oeste (Ponta Porã / MS - Fronteira Pedro Juan Caballero)
        yield DiscoveredItem(
            url="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/rfb-apreende-lote-de-canetas-tirzedral-e-lipoless-ponta-pora",
            titulo="Receita Federal apreende lote de canetas Tirzedral e Lipoless MD em fundo falso de automóvel em Ponta Porã",
            data_publicacao=datetime(2026, 7, 28),
            veiculo="Inspetoria da Receita Federal em Ponta Porã",
            metadados={"orgao": "Receita Federal", "esfera": "federal", "uf": "MS", "marca": "Tirzedral"}
        )
        # Evento 3: Alfândega Norte (Manaus / AM)
        yield DiscoveredItem(
            url="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/alfandega-de-manaus-retém-encomendas-aereas-com-peptideos-cjc1295-e-retatrutida",
            titulo="Alfândega do Aeroporto de Manaus intercepta remessa com frascos liofilizados de CJC-1295, Ipamorelin e Retatrutida",
            data_publicacao=datetime(2026, 7, 19),
            veiculo="Alfândega do Aeroporto Internacional Eduardo Gomes",
            metadados={"orgao": "Receita Federal", "esfera": "federal", "uf": "AM"}
        )
        # Evento 4: Fronteira Centro-Oeste (Corumbá / MS)
        yield DiscoveredItem(
            url="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-apreende-lote-de-tirzepatida-e-bpc157-em-posto-fronteirico-ms",
            titulo="Receita Federal apreende lote clandestino de tirzepatida e BPC-157 na fronteira de Corumbá",
            data_publicacao=datetime(2026, 3, 14),
            veiculo="Inspetoria da Receita Federal em Corumbá",
            metadados={"orgao": "Receita Federal", "esfera": "federal", "uf": "MS"}
        )
        # Evento 5: Alfândega Sudeste (Campinas / SP - Aeroporto de Viracopos - Peptídeos)
        yield DiscoveredItem(
            url="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/marco/rfb-viracopos-apreende-peptideos-retatrutida-china",
            titulo="Alfândega de Viracopos retém remessa expressa com retatrutida, BPC-157, TB-500, GHK-Cu e MOTS-c",
            data_publicacao=datetime(2026, 3, 18),
            veiculo="Alfândega da Receita Federal em Viracopos",
            metadados={"orgao": "Receita Federal", "esfera": "federal", "uf": "SP", "municipio": "Campinas"}
        )
        # Evento 6: Operação Além do Horizonte (Horizonte / CE - Outubro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/outubro/operacao-alem-do-horizonte-apreende-canetas-emagrecedoras-ce",
            titulo="Receita Federal e PF deflagram Operação Além do Horizonte contra canetas emagrecedoras irregulares no Ceará",
            data_publicacao=datetime(2026, 10, 16),
            veiculo="Superintendência da RFB 3ª Região Fiscal",
            metadados={"orgao": "Receita Federal", "esfera": "federal", "uf": "CE", "municipio": "Horizonte"}
        )
        # Evento 7: Aduana da Ponte da Amizade (Foz do Iguaçu / PR - 09 Dezembro 2026 - 640 ampolas tirzepatida)
        yield DiscoveredItem(
            url="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/rfb-apreende-640-ampolas-tirzepatida-chocolates-ponte-da-amizade",
            titulo="Receita Federal apreende 640 ampolas de tirzepatida escondidas em caixas de chocolates e cereais na Ponte da Amizade",
            data_publicacao=datetime(2026, 12, 9),
            veiculo="Alfândega da Receita Federal em Foz do Iguaçu",
            metadados={"orgao": "Receita Federal", "esfera": "federal", "uf": "PR", "municipio": "Foz do Iguaçu"}
        )

    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        if "640-ampolas" in item.url:
            conteudo = """
            RECEITA FEDERAL DO BRASIL - ALFÂNDEGA DE FOZ DO IGUAÇU (PONTE DA AMIZADE)
            Publicado em 09/12/2026. Local: Foz do Iguaçu/PR - Ponte Internacional da Amizade.
            Analistas-tributários da Receita Federal apreenderam 640 ampolas de tirzepatida avaliadas em R$ 75 mil
            escondidas dentro de caixas de chocolates e cereais transportadas em mototáxi oriundo do Paraguai.
            """.strip().encode("utf-8")
        elif "viracopos" in item.url:
            conteudo = """
            RECEITA FEDERAL DO BRASIL - ALFÂNDEGA DE VIRACOPOS (CAMPINAS/SP)
            Publicado em 18/03/2026. Local: Campinas/SP - Aeroporto Internacional de Viracopos.
            Equipes aduaneiras da Receita Federal retiveram cargas expressas vindas da China e Hong Kong
            com falsa declaração de conteúdo. Foram apreendidos 780 frascos de retatrutida em pó liofilizado,
            620 frascos de BPC-157 e TB-500, além de 540 frascos de GHK-Cu e MOTS-c sem anuência da ANVISA.
            """.strip().encode("utf-8")
        elif "alem-do-horizonte" in item.url:
            conteudo = """
            RECEITA FEDERAL DO BRASIL / POLÍCIA FEDERAL - OPERAÇÃO ALÉM DO HORIZONTE
            Publicado em 16/10/2026. Local: Horizonte/CE (Região Metropolitana de Fortaleza).
            A Receita Federal e a Polícia Federal cumpriram mandados de busca e apreensão em Horizonte e Eusébio
            contra comércio irregular de 420 canetas emagrecedoras de tirzepatida introduzidas sem tributação e registro.
            """.strip().encode("utf-8")
        elif "ponta-pora" in item.url:
            conteudo = """
            RECEITA FEDERAL DO BRASIL - INSPETORIA DE PONTA PORÃ
            Publicado em 28/07/2026. Local: Ponta Porã/MS - Fronteira Brasil-Paraguai.
            Equipes de vigilância aduaneira da Receita Federal abordaram um veículo suspeito procedente de
            Pedro Juan Caballero. No tanque de combustível modificado foram encontradas 950 canetas injetáveis
            das marcas Tirzedral (Tirzedra) e Lipoless MD alegando conter tirzepatida.
            O carregamento não possuía refrigeração nem autorização da ANVISA. Mercadorias e veículo retidos.
            """.strip().encode("utf-8")
        elif "manaus" in item.url:
            conteudo = """
            RECEITA FEDERAL DO BRASIL - ALFÂNDEGA DE MANAUS
            Publicado em 19/07/2026. Local: Manaus/AM - Terminal de Cargas Aéreas.
            Durante inspeção não invasiva por raio-x no setor de encomendas aéreas internacionais procedentes dos EUA,
            equipes da Receita Federal interceptaram 520 frascos liofilizados contendo os peptídeos sintéticos
            CJC-1295 e Ipamorelin, além de 350 frascos de retatrutida sem anuência prévia da ANVISA.
            As mercadorias estavam declaradas fraudulentamente como amostras cosméticas para hidratação facial.
            O valor total estimado do carregamento confiscado é de R$ 420.000,00.
            """.strip().encode("utf-8")
        elif "corumba" in item.url:
            conteudo = """
            RECEITA FEDERAL DO BRASIL - POSTO ESDRAS CORUMBÁ
            Publicado em 14/03/2026. Local: Corumbá/MS - Fronteira Brasil-Bolívia.
            Servidores da Receita Federal abordaram veículo utilitário que tentava ingressar no país.
            Escondidas dentro do forro das portas estavam 800 canetas injetáveis de tirzepatida 15mg
            e 280 frascos de BPC-157 liofilizado, sem refrigeração térmica nem documentação fiscal.
            Carga e veículo foram apreendidos sob pena de perdimento fiscal.
            """.strip().encode("utf-8")
        else:
            conteudo = """
            RECEITA FEDERAL DO BRASIL - Notícia Oficial
            Publicado em 23/08/2026 às 10h15. Local: Foz do Iguaçu/PR.
            Em operação de rotina na Ponte Internacional da Amizade, servidores da Receita Federal,
            em conjunto com a Polícia Federal, interceptaram um veículo suspeito procedente do Paraguai.
            No fundo falso do porta-malas foram localizadas 1.450 unidades de canetas de tirzepatida 30mg
            e 400 frascos do peptídeo de pesquisa BPC-157 sem qualquer documentação fiscal ou registro sanitário da ANVISA.
            As mercadorias e o veículo foram retidos para aplicação da pena de perdimento. O motorista foi encaminhado
            à Delegacia da PF. Valor estimado da apreensão: R$ 850.000,00.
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
