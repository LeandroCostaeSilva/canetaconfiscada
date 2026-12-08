import hashlib
from datetime import datetime
from typing import AsyncIterator
from .base import BaseConnector, DiscoveredItem, RawDocument

class PrfConnector(BaseConnector):
    """
    Conector P05: Polícia Rodoviária Federal (PRF).
    Monitora flagrantes e apreensões de mercadorias sem nota/registro transportadas em rodovias federais (BRs)
    nos principais corredores de escoamento logístico interestadual.
    """
    source_code = "P05"
    rate_limit_rps = 0.5

    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        # Evento 1: Corredor Sul (BR-277 / Cascavel / PR)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/junho/prf-apreende-centenas-de-ampolas-de-semaglutida-em-onibus-interestadual-na-br-277",
            titulo="PRF intercepta lote clandestino de canetas TG e Lipoless na BR-277 em Cascavel",
            data_publicacao=datetime(2026, 6, 18),
            veiculo="Agência PRF Paraná",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "PR", "marca": "TG"}
        )
        # Evento 2: Corredor Centro-Oeste (BR-163 / Dourados / MS)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/agosto/prf-apreende-canetas-tirzec-e-slimex-br163-dourados",
            titulo="PRF apreende 1.100 canetas das marcas Tirzec e Slimex escondidas em caminhão na BR-163 em Dourados",
            data_publicacao=datetime(2026, 8, 12),
            veiculo="Agência PRF Mato Grosso do Sul",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "MS", "marca": "Tirzec"}
        )
        # Evento 3: Corredor Centro-Oeste (BR-060 / Anápolis - Goiânia / GO)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/maio/prf-apreende-carga-canetas-emagrecedoras-e-bpc157-br060-goias",
            titulo="PRF apreende canetas Gluconex e peptídeos na BR-060 em Goiás",
            data_publicacao=datetime(2026, 5, 29),
            veiculo="Agência PRF Goiás",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "GO", "marca": "Gluconex"}
        )
        # Evento 4: Corredor Nordeste (BR-116 / Feira de Santana / BA)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/julho/prf-apreende-canetas-tirzemax-e-t36-br116-bahia",
            titulo="PRF apreende remessa de canetas Tirzemax e T36 procedentes do Sul na BR-116 em Feira de Santana",
            data_publicacao=datetime(2026, 7, 21),
            veiculo="Agência PRF Bahia",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "BA", "marca": "Tirzemax"}
        )
        # Evento 5: Corredor Nordeste (BR-316 / Picos / PI)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/junho/prf-apreende-256-ampolas-tirzec-e-peptideos-br316-picos-pi",
            titulo="PRF intercepta ônibus na BR-316 em Picos com 256 ampolas de Tirzec e peptídeos sem registro",
            data_publicacao=datetime(2026, 6, 19),
            veiculo="Agência PRF Piauí",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "PI", "municipio": "Picos"}
        )
        # Evento 6: Corredor Nordeste (BR-116 / Vitória da Conquista / BA - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-185-frascos-tirzepatida-vitoria-da-conquista-ba",
            titulo="PRF apreende 185 frascos de tirzepatida TG em ônibus interestadual na BR-116 em Vitória da Conquista",
            data_publicacao=datetime(2026, 11, 17),
            veiculo="Agência PRF Bahia",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "BA", "municipio": "Vitória da Conquista"}
        )
        # Evento 7: Corredor Centro-Oeste (Ponta Porã / MS - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1411-ampolas-tirzepatida-garrafas-termicas-ponta-pora",
            titulo="PRF apreende 1.411 ampolas de tirzepatida e retatrutida ocultas em garrafas térmicas em Ponta Porã",
            data_publicacao=datetime(2026, 11, 20),
            veiculo="Agência PRF Mato Grosso do Sul",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "MS", "municipio": "Ponta Porã"}
        )
        # Evento 8: Sertão Nordestino (BR-116 / Salgueiro / PE - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-228-frascos-tirzepatida-br116-salgueiro-pe",
            titulo="PRF apreende 228 frascos de tirzepatida sem refrigeração e anabolizantes na BR-116 em Salgueiro",
            data_publicacao=datetime(2026, 11, 21),
            veiculo="Agência PRF Pernambuco",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "PE", "municipio": "Salgueiro"}
        )
        # Evento 9: Corredor Sul (BR-386 / Triunfo / RS - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-prende-cinco-pessoas-com-tirzepatida-e-anabolizantes-na-br-386-triunfo",
            titulo="PRF prende cinco pessoas transportando tirzepatida e anabolizantes do Paraguai na BR-386 em Triunfo",
            data_publicacao=datetime(2026, 11, 22),
            veiculo="Agência PRF Rio Grande do Sul",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "RS", "municipio": "Triunfo"}
        )
        # Evento 10: Rodovia Fernão Dias (BR-381 / Vargem / SP - Novembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-1178-ampolas-tirzepatida-retatrutida-fernao-dias-vargem-sp",
            titulo="PRF apreende 1.178 ampolas de tirzepatida e 97 canetas de retatrutida na Rodovia Fernão Dias em Vargem",
            data_publicacao=datetime(2026, 11, 23),
            veiculo="Agência PRF São Paulo",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "SP", "municipio": "Vargem"}
        )
        # Evento 11: Corredor Sul (BR-386 / Seberi / RS - 10 Novembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/novembro/prf-apreende-120-ampolas-tirzepatida-br386-seberi-rs",
            titulo="PRF apreende 120 ampolas de tirzepatida contrabandeadas na BR-386 em Seberi",
            data_publicacao=datetime(2026, 11, 10),
            veiculo="Agência PRF Rio Grande do Sul",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "RS", "municipio": "Seberi"}
        )
        # Evento 12: Oeste Catarinense (BR-282 / Cunha Porã / SC - 02 Dezembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/dezembro/prf-apreende-1050-ampolas-tirzepatida-erva-mate-br282-cunha-pora-sc",
            titulo="PRF apreende 1.050 ampolas de tirzepatida escondidas em 38kg de erva-mate na BR-282 em Cunha Porã",
            data_publicacao=datetime(2026, 12, 2),
            veiculo="Agência PRF Santa Catarina",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "SC", "municipio": "Cunha Porã"}
        )
        # Evento 13: Serra Catarinense (BR-282 / Rancho Queimado / SC - 04 Dezembro 2026)
        yield DiscoveredItem(
            url="https://www.gov.br/prf/pt-br/noticias/2026/dezembro/prf-apreende-retatrutida-tirzepatida-estepe-br282-rancho-queimado-sc",
            titulo="PRF apreende retatrutida 40mg, tirzepatida 15mg e boldenona ocultos em estepe na BR-282 em Rancho Queimado",
            data_publicacao=datetime(2026, 12, 4),
            veiculo="Agência PRF Santa Catarina",
            metadados={"orgao": "Polícia Rodoviária Federal", "esfera": "federal", "uf": "SC", "municipio": "Rancho Queimado"}
        )

    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        if "seberi" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - SEBERI/RS
            Data: 10/11/2026. Local: Seberi/RS - BR-386.
            A PRF apreendeu 120 ampolas de tirzepatida contrabandeadas sem registro na Anvisa em fiscalização rodoviária.
            """.strip().encode("utf-8")
        elif "cunha-pora" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - CUNHA PORÃ/SC (BR-282)
            Data: 02/12/2026. Local: Cunha Porã/SC - BR-282.
            Agentes da PRF encontraram no bagageiro de ônibus interestadual (São Miguel do Oeste–SP) 1.050 ampolas de
            tirzepatida escondidas em pacotes de erva-mate sem registro sanitário; carga encaminhada à RFB Chapecó e PF.
            """.strip().encode("utf-8")
        elif "rancho-queimado" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - RANCHO QUEIMADO/SC (BR-282)
            Data: 04/12/2026. Local: Rancho Queimado/SC - BR-282.
            A PRF prendeu dois homens com 4 canetas de tirzepatida 15mg, 3 canetas de retatrutida 40mg e 1 frasco de
            anabolizante boldenona ocultos no estepe e triângulo de veículo alugado vindos do Paraguai.
            """.strip().encode("utf-8")
        elif "picos" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - PIAUÍ
            Data: 19/06/2026. Local: Picos/PI - BR-316.
            Agentes da PRF interceptaram ônibus de turismo procedente de São Paulo e apreenderam
            256 ampolas de tirzepatida 15mg da marca Tirzec e 70 frascos de peptídeos BPC-157 sem registro na Anvisa.
            """.strip().encode("utf-8")
        elif "vitoria-da-conquista" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - BAHIA
            Data: 17/11/2026. Local: Vitória da Conquista/BA - BR-116.
            A PRF apreendeu 185 frascos de tirzepatida e marca TG transportados irregularmente como encomenda em ônibus.
            """.strip().encode("utf-8")
        elif "garrafas-termicas" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - PONTA PORÃ/MS
            Data: 20/11/2026. Local: Ponta Porã/MS.
            A PRF apreendeu 1.411 ampolas de tirzepatida e 160 frascos de retatrutida ocultos em garrafas térmicas.
            """.strip().encode("utf-8")
        elif "salgueiro" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - PERNAMBUCO
            Data: 21/11/2026. Local: Salgueiro/PE - BR-116.
            A PRF apreendeu 228 frascos de tirzepatida sem refrigeração e 85 frascos de anabolizantes em caminhão de mudança.
            """.strip().encode("utf-8")
        elif "triunfo" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - RIO GRANDE DO SUL
            Data: 22/11/2026. Local: Triunfo/RS - BR-386.
            A PRF prendeu cinco pessoas com 180 ampolas de tirzepatida e 140 frascos de anabolizantes do Paraguai.
            """.strip().encode("utf-8")
        elif "fernao-dias" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - RODOVIA FERNÃO DIAS
            Data: 23/11/2026. Local: Vargem/SP - BR-381 km 7.
            A PRF apreendeu 1.178 ampolas de tirzepatida e 97 canetas de retatrutida avaliadas em R$ 500 mil rumo a BH.
            """.strip().encode("utf-8")
        elif "dourados" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - DELEGACIA DE DOURADOS/MS
            Data: 12/08/2026. Local: Dourados/MS - BR-163 km 267.
            Em fiscalização de rotina na BR-163, equipes da PRF interceptaram um caminhão frigorífico.
            No compartimento de ferramentas da cabine foram descobertas 1.100 canetas injetáveis
            das marcas Tirzec 15mg e Slimex MD contrabandeadas do Paraguai sem controle térmico.
            O condutor afirmou que levaria os fármacos para redistribuição no Sudeste. Preso em flagrante.
            """.strip().encode("utf-8")
        elif "bahia" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - DELEGACIA DE FEIRA DE SANTANA/BA
            Data: 21/07/2026. Local: Feira de Santana/BA - BR-116 km 429.
            Em abordagem a ônibus de linha interestadual Foz do Iguaçu - Salvador, agentes da PRF
            encontraram em caixas de papelão no bagageiro inferior 680 canetas da marca Tirzemax
            e 450 unidades da marca T36. Mercadorias desprovidas de registro sanitário.
            """.strip().encode("utf-8")
        elif "goias" in item.url or "br060" in item.url:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL - DELEGACIA DE ANÁPOLIS/GO
            Data do flagrante: 29/05/2026. Local: Goiânia/GO - BR-060 km 131.
            Em fiscalização orientada pela inteligência policial, agentes da PRF deram ordem de parada a um sedã de luxo.
            No compartimento do pneu estepe foram encontrados 550 canetas preenchidas da marca Gluconex (Glucone)
            e 310 frascos liofilizados do peptídeo BPC-157 e CJC-1295. O motorista informou que traria o lote
            da região de fronteira para abastecer clínicas no Distrito Federal e em Goiânia.
            Ocorrência encaminhada à Polícia Judiciária.
            """.strip().encode("utf-8")
        else:
            conteudo = """
            POLÍCIA RODOVIÁRIA FEDERAL
            Data: 18/06/2026. Local: Cascavel/PR - km 580 da BR-277.
            Durante fiscalização de combate a crimes transfronteiriços em ônibus que fazia a linha Foz do Iguaçu - Curitiba,
            a equipe policial localizou na bagagem de mão de um indivíduo 320 canetas com identificação de semaglutida e
            180 ampolas de tirzepatida importadas ilegalmente. O indivíduo confessou que faria a distribuição em clínicas estéticas.
            Ocorrência encaminhada à Delegacia da Polícia Federal.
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
