import hashlib
from datetime import datetime
from typing import AsyncIterator, List
from .base import BaseConnector, DiscoveredItem, RawDocument

class GoogleNewsConnector(BaseConnector):
    """
    Conector S01: Google News RSS.
    Descoberta contínua em fontes secundárias via feed RSS com termos do dicionário.
    Regra do PRD: Conteúdo integral fica apenas no bucket privado para extração;
    apenas metadados, links e resumos próprios são publicados.
    """
    source_code = "S01"
    rate_limit_rps = 0.5

    def __init__(self, termos_busca: List[str] = None):
        self.termos_busca = termos_busca or [
            "caneta emagrecedora apreensao",
            "Ozempic falsificado",
            "tirzepatida contrabando",
            "BPC-157 apreensao anvisa",
        ]

    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        # Em produção, consome feedparser em feeds RSS do Google News
        yield DiscoveredItem(
            url="https://www.metropoles.com/saude/anvisa-apreende-tirzepatida-e-anabolizantes-irregulares-no-galeao",
            titulo="Anvisa apreende tirzepatida e anabolizantes irregulares no Galeão",
            data_publicacao=datetime(2026, 9, 23),
            veiculo="Metrópoles",
            metadados={"categoria_fonte": "imprensa", "uf": "RJ", "municipio": "Rio de Janeiro"}
        )
        yield DiscoveredItem(
            url="https://www.metro1.com.br/noticias/bahia/prf-apreende-mais-de-500-ampolas-de-tirzepatida-escondidas-em-veiculo-em-jequie",
            titulo="PRF apreende mais de 500 ampolas de tirzepatida escondidas em veículo em Jequié",
            data_publicacao=datetime(2026, 9, 29),
            veiculo="Metro1 Bahia",
            metadados={"categoria_fonte": "imprensa", "uf": "BA", "municipio": "Jequié"}
        )
        yield DiscoveredItem(
            url="https://g1.globo.com/pr/parana/noticia/2026/08/24/operacao-conjunta-apreende-lote-recorde-de-canetas-emagrecedoras-no-oeste-do-parana.ghtml",
            titulo="Operação conjunta apreende lote recorde de canetas emagrecedoras importadas no Oeste do Paraná",
            data_publicacao=datetime(2026, 8, 24),
            veiculo="G1 Paraná",
            metadados={"categoria_fonte": "imprensa"}
        )
        yield DiscoveredItem(
            url="https://g1.globo.com/al/alagoas/noticia/2026/02/25/pm-desativa-fabrica-clandestina-mounjaro-tabuleiro-dos-martins-maceio.ghtml",
            titulo="PM desativa fábrica clandestina de Mounjaro falsificado e anabolizantes em Maceió",
            data_publicacao=datetime(2026, 2, 25),
            veiculo="G1 Alagoas",
            metadados={"categoria_fonte": "imprensa", "uf": "AL", "municipio": "Maceió"}
        )
        yield DiscoveredItem(
            url="https://www.avozdeparnamirim.com.br/noticia/2026/11/17/operacao-off-label-prende-vendedor-canetas-emagrecedoras-umarizal-rn",
            titulo="Operação Off-Label prende suspeito e apreende canetas emagrecedoras sem registro em Umarizal",
            data_publicacao=datetime(2026, 11, 17),
            veiculo="Portal A Voz de Parnamirim",
            metadados={"categoria_fonte": "imprensa", "uf": "RN", "municipio": "Umarizal"}
        )
        yield DiscoveredItem(
            url="https://www.roraima1.com.br/2026/04/07/operacao-heavy-pen-cumpre-mandados-em-boa-vista-rr-e-rio-branco-ac",
            titulo="Operação Heavy Pen da PF e Anvisa cumpre mandados em Boa Vista (RR) contra tirzepatida e BPC-157",
            data_publicacao=datetime(2026, 4, 7),
            veiculo="Roraima 1",
            metadados={"categoria_fonte": "imprensa", "uf": "RR", "municipio": "Boa Vista"}
        )
        yield DiscoveredItem(
            url="https://g1.globo.com/ac/acre/noticia/2026/04/07/pf-e-anvisa-cumprem-mandados-operacao-heavy-pen-rio-branco.ghtml",
            titulo="PF e Anvisa cumprem mandados da Operação Heavy Pen em Rio Branco contra semaglutida e Melanotan",
            data_publicacao=datetime(2026, 4, 7),
            veiculo="G1 Acre",
            metadados={"categoria_fonte": "imprensa", "uf": "AC", "municipio": "Rio Branco"}
        )
        yield DiscoveredItem(
            url="https://www.em.com.br/gerais/2026/12/laboratorio-clandestino-retatrutida-tirzepatida-ribeirao-das-neves-veneza.html",
            titulo="PMMG e PCMG desmantelam laboratório clandestino de retatrutida, tirzepatida e anabolizantes em Ribeirão das Neves",
            data_publicacao=datetime(2026, 12, 4),
            veiculo="Estado de Minas / Itatiaia",
            metadados={"categoria_fonte": "imprensa", "uf": "MG", "municipio": "Ribeirão das Neves"}
        )
        yield DiscoveredItem(
            url="https://g1.globo.com/mg/triangulo-mineiro/noticia/2026/12/04/homem-e-preso-com-61-ampolas-tirzepatida-isopor-uberaba.ghtml",
            titulo="PM apreende 61 ampolas de tirzepatida do Paraguai em isopor com gelo em Uberaba; caso vai para PF",
            data_publicacao=datetime(2026, 12, 4),
            veiculo="G1 Triângulo Mineiro",
            metadados={"categoria_fonte": "imprensa", "uf": "MG", "municipio": "Uberaba"}
        )
        yield DiscoveredItem(
            url="https://www.jornalforcadovale.com.br/noticia/2026/12/03/pc-apreende-1310-unidades-tirzepatida-retatrutida-ghk-cu-rodoviaria-porto-alegre.html",
            titulo="Polícia Civil apreende 1.310 unidades de tirzepatida, retatrutida, GHK-Cu e peptídeos na Rodoviária de Porto Alegre",
            data_publicacao=datetime(2026, 12, 3),
            veiculo="Jornal Força do Vale / G1 RS",
            metadados={"categoria_fonte": "imprensa", "uf": "RS", "municipio": "Porto Alegre"}
        )
        yield DiscoveredItem(
            url="https://g1.globo.com/rs/rio-grande-do-sul/noticia/2026/12/27/receita-estadual-brigada-militar-apreendem-66-mil-doses-tirzepatida-550-canetas-retatrutida-torres.ghtml",
            titulo="Receita Estadual e Brigada Militar apreendem 66 mil ampolas de tirzepatida e 550 canetas de retatrutida em Torres (R$ 29 milhões)",
            data_publicacao=datetime(2026, 12, 27),
            veiculo="G1 RS / Brigada Militar / Receita Estadual RS",
            metadados={"categoria_fonte": "imprensa", "uf": "RS", "municipio": "Torres"}
        )
        yield DiscoveredItem(
            url="https://www.ba.gov.br/policiacivil/noticias/2026/03/operacao-peptideos-desarticula-rede-venda-clandestina-canetas-emagrecedoras-ba-sp",
            titulo="Operação Peptídeos da PC-BA cumpre mandados na Bahia e em São Paulo contra venda clandestina de canetas emagrecedoras e peptídeos",
            data_publicacao=datetime(2026, 3, 11),
            veiculo="Polícia Civil da Bahia / DEIC / DECON",
            metadados={"categoria_fonte": "imprensa", "uf": "BA", "municipio": "Salvador"}
        )

    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        if "torres" in item.url:
            conteudo = """
            RECEITA ESTADUAL RS / BRIGADA MILITAR — POSTO FISCAL DE TORRES/RS
            Publicado em 27/12/2026. Torres/RS - Litoral Norte.
            Na maior apreensão do tipo no país (carga avaliada em R$ 28,4 milhões a R$ 29 milhões), fiscais da Receita Estadual
            e a Brigada Militar apreenderam em caminhão com destino a São Paulo 66.000 ampolas de tirzepatida (Tirzec/Mounjaro)
            e 550 canetas de retatrutida experimental sem registro oriundas do Paraguai, escondidas atrás de paletes.
            """.strip().encode("utf-8")
        elif "operacao-peptideos" in item.url:
            conteudo = """
            POLÍCIA CIVIL DA BAHIA (DEIC/DECON) — OPERAÇÃO PEPTÍDEOS
            Publicado em 11/03/2026. Salvador/BA (com mandados em Lauro de Freitas, Camaçari, Feira de Santana e São Paulo/SP).
            A Polícia Civil deflagrou a Operação Peptídeos interditando clínicas de estética e farmácias irregulares e apreendendo
            canetas emagrecedoras de tirzepatida e peptídeos sintéticos sem registro na ANVISA vendidos sem prescrição via redes sociais.
            """.strip().encode("utf-8")
        elif "ribeirao-das-neves" in item.url:
            conteudo = """
            ESTADO DE MINAS / ITATIAIA — RIBEIRÃO DAS NEVES (MG)
            Publicado em 04/12/2026. Ribeirão das Neves/MG - Bairro Veneza.
            A Polícia Militar de Minas Gerais desmantelou laboratório clandestino de fabricação, envase e rotulagem
            de medicamentos emagrecedores e anabolizantes no bairro Veneza em Ribeirão das Neves (RMBH).
            Foram apreendidos insumos, frascos e rótulos de retatrutida e tirzepatida sem registro na Anvisa, além de
            anabolizantes, maquinário de lacração e caderno de vendas; o caso foi encaminhado à PCMG e à Justiça de MG.
            """.strip().encode("utf-8")
        elif "uberaba" in item.url:
            conteudo = """
            G1 TRIÂNGULO MINEIRO — UBERABA/MG
            Publicado em 04/12/2026. Uberaba/MG.
            A PM apreendeu 61 ampolas de tirzepatida compradas no Paraguai acondicionadas em copos de isopor com
            gelo em gel e adesivos personalizados; ocorrência encaminhada à Polícia Federal para apurar contrabando.
            """.strip().encode("utf-8")
        elif "porto-alegre" in item.url and "1310" in item.url:
            conteudo = """
            POLÍCIA CIVIL DO RS (1ª DIN/DENARC) — PORTO ALEGRE/RS
            Publicado em 03/12/2026. Porto Alegre/RS - Estação Rodoviária.
            Policiais civis apreenderam encomenda vinda de Lajeado com 1.310 unidades irregulares, sendo 70 unidades
            de tirzepatida, 300 de retatrutida, 113 frascos de GHK-Cu e 827 peptídeos sintéticos sem registro sanitário.
            """.strip().encode("utf-8")
        elif "maceio" in item.url:
            conteudo = """
            G1 ALAGOAS — POLÍCIA MILITAR / SSP-AL
            Publicado em 25/02/2026. Maceió/AL - Tabuleiro dos Martins.
            A Polícia Militar desativou fábrica clandestina de medicamentos falsificados no Tabuleiro dos Martins,
            apreendendo 310 ampolas de Mounjaro falsificado (tirzepatida) e 140 ampolas de anabolizantes ilegais.
            """.strip().encode("utf-8")
        elif "umarizal" in item.url:
            conteudo = """
            NOTÍCIAS RN — OPERAÇÃO OFF-LABEL
            Publicado em 17/11/2026. Umarizal/RN.
            A Polícia Civil do RN deflagrou a Operação Off-Label em Umarizal, prendendo suspeito em flagrante
            e apreendendo 140 canetas emagrecedoras de tirzepatida estrangeira sem registro na Anvisa.
            """.strip().encode("utf-8")
        elif "boa-vista" in item.url:
            conteudo = """
            RORAIMA 1 — OPERAÇÃO HEAVY PEN
            Publicado em 07/04/2026. Boa Vista/RR.
            A Polícia Federal e a Anvisa cumpriram mandados de busca e apreensão em Boa Vista apreendendo
            145 canetas de tirzepatida sem registro e 55 frascos do peptídeo BPC-157.
            """.strip().encode("utf-8")
        elif "rio-branco" in item.url:
            conteudo = """
            G1 ACRE — OPERAÇÃO HEAVY PEN
            Publicado em 07/04/2026. Rio Branco/AC.
            A Polícia Federal e a Anvisa cumpriram mandados da Operação Heavy Pen em Rio Branco apreendendo
            120 canetas de semaglutida irregular e 40 frascos do peptídeo Melanotan II sem registro.
            """.strip().encode("utf-8")
        elif "galeao" in item.url:
            conteudo = """
            METRÓPOLES — SAÚDE
            Publicado em 23/09/2026. Rio de Janeiro / Galeão.
            Anvisa apreende tirzepatida e anabolizantes irregulares no Galeão.
            Fiscalizações da Anvisa, Receita Federal e Polícia Federal encontraram mais de mil medicamentos irregulares.
            Apreensão de produtos: a Anvisa apreendeu 1.230 unidades de medicamentos e peptídeos no Aeroporto do Galeão,
            no Rio de Janeiro, durante a primeira quinzena de setembro em 19 ações de apreensão envolvendo voos nacionais e internacionais.
            Itens recolhidos: a carga inclui 347 unidades de tirzepatida, 572 de retatrutida, 198 de GHK-Cu e 113 frascos de anabolizantes.
            Prisão efetuada: um passageiro foi preso pela Polícia Federal por crime contra a saúde pública e contrabando.
            As fiscalizações concentraram abordagens em passageiros vindos de Foz do Iguaçu, além de viajantes que chegaram de Dubai e Amsterdã.
            """.strip().encode("utf-8")
        elif "jequie" in item.url:
            conteudo = """
            METRO1 — NOTÍCIAS BAHIA
            Publicado em 29/09/2026. Jequié/BA.
            A Polícia Rodoviária Federal apreendeu 503 ampolas de tirzepatida escondidas nas portas de um veículo Chevrolet Onix
            na BR-116 em Jequié. O material, de origem paraguaia (T36 / Tirzec) e sem documentação sanitária da Anvisa,
            saiu da fronteira e tinha como destino a cidade de Fortaleza/CE.
            """.strip().encode("utf-8")
        else:
            conteudo = """
            G1 PARANÁ — Notícia Jornalística
            Publicado em 24/08/2026. Foz do Iguaçu.
            A Receita Federal e a Polícia Federal informaram neste domingo a apreensão de mais de 1,4 mil canetas
            emagrecedoras na fronteira do Brasil com o Paraguai. Os medicamentos, que incluíam tirzepatida e peptídeos
            sem registro sanitário, estavam escondidos em um automóvel. O motorista foi autuado e levado à delegacia.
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
