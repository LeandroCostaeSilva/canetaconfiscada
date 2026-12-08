from abc import ABC, abstractmethod
from dataclasses import dataclass
from datetime import datetime
from typing import AsyncIterator, Optional, List, Dict, Any

@dataclass
class DiscoveredItem:
    url: str
    titulo: Optional[str]
    data_publicacao: Optional[datetime]
    veiculo: Optional[str] = None
    metadados: Optional[Dict[str, Any]] = None

@dataclass
class RawDocument:
    item: DiscoveredItem
    url_canonica: str
    conteudo_bytes: bytes
    sha256_conteudo: str
    mime_type: str
    http_status: int
    headers: Dict[str, str]

class BaseConnector(ABC):
    """
    Contrato comum dos conectores de ingestão do Radar GLP-1 Brasil.
    Permite adicionar novas fontes (P01..P10, S01..S04) sem alterar o pipeline ETL.
    """
    source_code: str  # Ex.: 'P01', 'P03', 'S01'
    rate_limit_rps: float = 0.5

    @abstractmethod
    async def discover(self, since: datetime) -> AsyncIterator[DiscoveredItem]:
        """
        Lista itens novos (URL, título, data) publicados desde o último cursor incremental.
        """
        pass

    @abstractmethod
    async def fetch(self, item: DiscoveredItem) -> RawDocument:
        """
        Baixa o documento original (HTML ou PDF), calcula o hash SHA-256 e retorna metadados HTTP.
        """
        pass

    def is_candidate(self, text: str, termos_dicionario: List[str]) -> bool:
        """
        Pré-filtro leve por termos do dicionário (núcleo GLP-1 e peptídeos ampliados).
        Retorna True se houver indicativo para triagem aprofundada.
        """
        if not text:
            return False
        text_lower = text.lower()
        return any(termo.lower() in text_lower for termo in termos_dicionario)
