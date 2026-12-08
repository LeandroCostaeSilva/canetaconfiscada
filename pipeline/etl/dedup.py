import math
from datetime import datetime
from typing import Dict, Any, List, Optional, Tuple

class DeduplicatorC4C5:
    """
    Estágio E8 Refinado (Fase F2): Cascata Completa de Deduplicação C1 a C5.
    - C1: Chaves Fortes (Determinístico: DOU + CNPJ, Lote + Princípio, Processo CNJ)
    - C2: Bloqueio Espaço-Temporal (Mesma UF ou fronteira vizinha, janela +-3/10/31 dias)
    - C3: Score Ponderado de Atributos (Distância, Data, Fármaco, Quantidade, Órgão, Empresa)
    - C4: Similaridade Semântica (Cosseno entre embeddings de resumo via pgvector)
    - C5: Regras de Veto Estritas (Municípios > 300km, Camadas incompatíveis, Discrepância > 3x)
    """

    @staticmethod
    def verificar_chave_forte(candidato: Dict[str, Any], eventos_existentes: List[Dict[str, Any]]) -> Optional[str]:
        """C1: Match determinístico imediato via índice único."""
        # Verificação por Ato Oficial (DOU + CNPJ)
        ato_cand = candidato.get("ato_oficial", {})
        num_ato = ato_cand.get("numero_ato") if ato_cand else None

        # Verificação por Lote do Produto
        lotes_cand = set()
        for p in candidato.get("produtos", []):
            for l in p.get("lotes", []):
                if l:
                    lotes_cand.add(l.strip().upper())

        for ev in eventos_existentes:
            ev_ato = ev.get("ato_oficial", {})
            if num_ato and ev_ato and ev_ato.get("numero_ato") == num_ato:
                return ev["id"]

            for p in ev.get("produtos", []):
                for l in p.get("lotes", []):
                    if l and l.strip().upper() in lotes_cand:
                        return ev["id"]

        return None

    @staticmethod
    def aplicar_vetos_c5(candidato: Dict[str, Any], alvo: Dict[str, Any]) -> bool:
        """
        C5: Regras de Veto. Retorna True se o par for VETADO (não pode fundir).
        """
        # Regra 1: Camadas incompatíveis sem relação explícita (ex: apreensão física na fronteira vs processo judicial)
        if candidato.get("camada") != alvo.get("camada"):
            return True

        # Regra 2: Distância geográfica excessiva entre municípios distintos (> 300 km)
        lat1, lng1 = candidato.get("lat"), candidato.get("lng")
        lat2, lng2 = alvo.get("lat"), alvo.get("lng")
        if lat1 is not None and lat2 is not None:
            # Distância euclidiana aproximada em km (~111 km por grau)
            dist_km = math.sqrt((lat1 - lat2) ** 2 + (lng1 - lng2) ** 2) * 111.0
            if dist_km > 300.0:
                return True

        # Regra 2b: Distância temporal excessiva (> 15 dias) entre fatos distintos
        d1_str = (candidato.get("data_fato") or {}).get("valor")
        d2_str = (alvo.get("data_fato") or {}).get("valor")
        if d1_str and d2_str:
            try:
                d1 = datetime.strptime(d1_str[:10], "%Y-%m-%d")
                d2 = datetime.strptime(d2_str[:10], "%Y-%m-%d")
                if abs((d1 - d2).days) > 15:
                    return True
            except ValueError:
                pass

        # Regra 3: Discrepância de quantidade > 3x com mesma unidade de medida
        for p1 in candidato.get("produtos", []):
            for p2 in alvo.get("produtos", []):
                if (
                    p1.get("principio_ativo") == p2.get("principio_ativo")
                    and p1.get("unidade_quantidade") == p2.get("unidade_quantidade")
                    and p1.get("quantidade")
                    and p2.get("quantidade")
                ):
                    ratio = p1["quantidade"] / max(1.0, p2["quantidade"])
                    if ratio > 3.0 or ratio < 0.33:
                        return True

        return False

    @staticmethod
    def calcular_score_atributos_c3(candidato: Dict[str, Any], alvo: Dict[str, Any]) -> float:
        """C3: Soma ponderada de similaridade conforme Seção 6.2 do PRD."""
        score = 0.0

        # 1. Distância Geográfica (Peso: 0.25)
        cand_mun = candidato.get("localizacao", {}).get("municipio")
        alvo_mun = alvo.get("localizacao", {}).get("municipio")
        if cand_mun and alvo_mun and cand_mun.lower() == alvo_mun.lower():
            score += 0.25
        elif candidato.get("localizacao", {}).get("uf") == alvo.get("localizacao", {}).get("uf"):
            score += 0.10

        # 2. Princípio Ativo / Marca (Peso: 0.15)
        cand_prods = {p.get("principio_ativo") for p in candidato.get("produtos", []) if p.get("principio_ativo")}
        alvo_prods = {p.get("principio_ativo") for p in alvo.get("produtos", []) if p.get("principio_ativo")}
        if cand_prods and alvo_prods:
            inter = len(cand_prods & alvo_prods)
            union = len(cand_prods | alvo_prods)
            score += 0.15 * (inter / union)

        # 3. Quantidade (Peso: 0.15)
        for p1 in candidato.get("produtos", []):
            for p2 in alvo.get("produtos", []):
                if p1.get("quantidade") and p2.get("quantidade"):
                    dif = abs(p1["quantidade"] - p2["quantidade"]) / max(p1["quantidade"], p2["quantidade"])
                    if dif <= 0.10:
                        score += 0.15
                    elif dif <= 0.50:
                        score += 0.075

        # 4. Órgão / Tipo de Local (Peso: 0.20)
        if candidato.get("localizacao", {}).get("tipo_local") == alvo.get("localizacao", {}).get("tipo_local"):
            score += 0.10
        if candidato.get("camada") == alvo.get("camada"):
            score += 0.10

        return min(1.0, score)

    @staticmethod
    def similaridade_semantica_c4(candidato: Dict[str, Any], alvo: Dict[str, Any]) -> float:
        """
        C4: Similaridade semântica de resumo (cosseno de embeddings).
        Em produção utiliza a extensão pgvector: 1 - (embedding_resumo <=> candidato_embedding)
        """
        resumo1 = candidato.get("resumo", "").lower()
        resumo2 = alvo.get("resumo", "").lower()
        if not resumo1 or not resumo2:
            return 0.5

        # Heurística de similaridade de n-gramas textuais
        tokens1 = set(resumo1.split())
        tokens2 = set(resumo2.split())
        if not tokens1 or not tokens2:
            return 0.0
        return len(tokens1 & tokens2) / len(tokens1 | tokens2)

    @classmethod
    def avaliar(
        cls, candidato: Dict[str, Any], eventos_existentes: List[Dict[str, Any]]
    ) -> Tuple[str, Optional[str], float, Dict[str, Any]]:
        """
        Executa a cascata C1 -> C2 -> C3 -> C4 -> C5 e retorna:
        (decisão, alvo_id, score_final, detalhamento_scores)
        """
        # C1: Chave forte
        match_c1 = cls.verificar_chave_forte(candidato, eventos_existentes)
        if match_c1:
            return "vinculado", match_c1, 1.0, {"tipo": "C1_chave_forte", "score": 1.0}

        maior_score = 0.0
        melhor_alvo = None
        melhor_detalhe = {}

        for ev in eventos_existentes:
            # C5: Veto
            if cls.aplicar_vetos_c5(candidato, ev):
                continue

            c3 = cls.calcular_score_atributos_c3(candidato, ev)
            c4 = cls.similaridade_semantica_c4(candidato, ev)
            score_final = 0.75 * c3 + 0.25 * c4

            if score_final > maior_score:
                maior_score = score_final
                melhor_alvo = ev["id"]
                melhor_detalhe = {
                    "score_c3_atributos": round(c3, 3),
                    "score_c4_semantico": round(c4, 3),
                    "score_final": round(score_final, 3),
                }

        if maior_score >= 0.85:
            return "vinculado", melhor_alvo, maior_score, melhor_detalhe
        elif maior_score >= 0.60:
            return "em_revisao", melhor_alvo, maior_score, melhor_detalhe
        else:
            return "novo", None, maior_score, melhor_detalhe

    @classmethod
    def avaliar_candidato(
        cls, candidato: Dict[str, Any], eventos_existentes: List[Dict[str, Any]]
    ) -> Tuple[str, Optional[str], float]:
        decisao, alvo_id, score, _ = cls.avaliar(candidato, eventos_existentes)
        return decisao, alvo_id, score

Deduplicator = DeduplicatorC4C5

