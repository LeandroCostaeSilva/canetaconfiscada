import unicodedata
import re
from typing import List, Tuple, Set

def normalizar_texto(texto: str) -> str:
    """Remove acentuação, caracteres invisíveis e converte para minúsculas."""
    if not texto:
        return ""
    nfkd = unicodedata.normalize("NFKD", texto)
    sem_acento = "".join([c for c in nfkd if not unicodedata.combining(c)])
    return sem_acento.lower()

class PreFilter:
    """
    Estágio E4 do Pipeline: Pré-Filtro Determinístico e Resiliente a Variações.
    Descarta imediatamente textos que não mencionam termos do dicionário
    (núcleo GLP-1, marcas, termos coloquiais ou peptídeos fora do núcleo).
    Trata variações com/sem hífens (ex: bpc-157, bpc 157, bpc157).
    """

    def __init__(self, termos_dicionario: List[str]):
        self.termos_normalizados = [normalizar_texto(t) for t in termos_dicionario if t]
        # Padrões regex pré-compilados para capturar peptídeos mesmo com espaçamento ou sem hífen
        self.padroes_regex = [
            re.compile(r"\bbpc[- ]?157\b", re.IGNORECASE),
            re.compile(r"\btb[- ]?500\b", re.IGNORECASE),
            re.compile(r"\bcjc[- ]?1295\b", re.IGNORECASE),
            re.compile(r"\bpt[- ]?141\b", re.IGNORECASE),
            re.compile(r"\bghrp[- ]?[26]\b", re.IGNORECASE),
            re.compile(r"\baod[- ]?9604\b", re.IGNORECASE),
            re.compile(r"\bmots[- ]?c\b", re.IGNORECASE),
            re.compile(r"\bghk[- ]?cu\b", re.IGNORECASE),
            re.compile(r"\bmelanotan[- ]?(?:i{1,2}|2)?\b", re.IGNORECASE),
            re.compile(r"\bretatrutid[ae]\b", re.IGNORECASE),
            re.compile(r"\bcagrilintid[ae]\b", re.IGNORECASE),
            re.compile(r"\btirzepatid[ae]\b", re.IGNORECASE),
            re.compile(r"\bsemaglutid[ae]\b", re.IGNORECASE),
            re.compile(r"\bliraglutid[ae]\b", re.IGNORECASE),
            re.compile(r"\bdulaglutid[ae]\b", re.IGNORECASE),
            re.compile(r"\borforglipron\b", re.IGNORECASE),
            re.compile(r"\bmazdutid[ae]\b", re.IGNORECASE),
            re.compile(r"\bcaneta[s]?\s+(?:emagrecedora|para emagrecer|lipolitica)\b", re.IGNORECASE),
            re.compile(r"\bpeptideo[s]?\s+(?:de pesquisa|injetaveis|sinteticos|biomimeticos)\b", re.IGNORECASE),
        ]

    def avaliar(self, texto_limpo: str) -> Tuple[bool, List[str]]:
        if not texto_limpo:
            return False, []

        texto_norm = normalizar_texto(texto_limpo)
        termos_encontrados: Set[str] = set()

        for termo in self.termos_normalizados:
            if termo in texto_norm:
                termos_encontrados.add(termo)

        for padrao in self.padroes_regex:
            match = padrao.search(texto_norm)
            if match:
                termos_encontrados.add(match.group(0))

        candidato = len(termos_encontrados) > 0
        return candidato, sorted(list(termos_encontrados))
