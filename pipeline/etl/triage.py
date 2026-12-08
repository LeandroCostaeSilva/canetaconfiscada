import json
from typing import Dict, Any

class TriageEngine:
    """
    Estágio E5 do Pipeline: Triagem por LLM / Heurística (Claude 3.5 Haiku / Regras Fiscais).
    Classifica se o documento relata um ato concreto de fiscalização, penalidade ou medida coercitiva.
    """

    @staticmethod
    def classificar_heuristica(texto_limpo: str) -> Dict[str, Any]:
        """
        Classificador heurístico para execução offline/local sem chamada de API.
        """
        raizes_ato = [
            "apreend", "apreens", "confisc", "perdimento", "interdit", "inutiliz",
            "suspens", "proibi", "recolh", "falsific", "contraband",
            "retid", "retenc", "retem", "intercept", "clandestin",
            "ilegal", "mandado", "busca e apreensao", "autua", "flagrante",
            "sem registro", "desprovid", "prendeu", "prisao", "crime contra a saude", "artigo 273", "art. 273",
            "desarticul", "cassacao"
        ]

        from pipeline.etl.pre_filter import normalizar_texto
        texto_norm = normalizar_texto(texto_limpo)
        atos_encontrados = [r for r in raizes_ato if r in texto_norm]

        if len(atos_encontrados) >= 1:
            return {
                "relevante": True,
                "tipo_documento": "apreensao_fisica" if any(k in texto_norm for k in ["fronteira", "rodovia", "aeroporto", "porto", "galpao", "onibus", "veiculo", "remessa"]) else "medida_regulatoria",
                "justificativa_curta": f"Contém menção explícita a medidas fiscais: {', '.join(atos_encontrados[:3])}",
                "confianca": 0.96
            }

        return {
            "relevante": False,
            "tipo_documento": "irrelevante",
            "justificativa_curta": "Texto sem relato de ato concreto de fiscalização sanitária.",
            "confianca": 0.85
        }
