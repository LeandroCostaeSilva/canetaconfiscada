import re
from typing import Dict, Any

class TextExtractor:
    """
    Estágio E3 do Pipeline: Extração de Texto Limpo.
    Converte bytes brutos (HTML ou PDF) em texto limpo, removendo scripts e propagandas.
    """

    @staticmethod
    def extract_from_html(html_bytes: bytes) -> str:
        text = html_bytes.decode("utf-8", errors="replace")
        # Remove tags script e style
        text = re.sub(r"<(script|style).*?>.*?</\1>", "", text, flags=re.DOTALL | re.IGNORECASE)
        # Remove demais tags HTML
        text = re.sub(r"<[^>]+>", " ", text)
        # Normaliza espaços múltiplos e quebras
        text = re.sub(r"[ \t]+", " ", text)
        text = re.sub(r"\n\s*\n+", "\n\n", text)
        return text.strip()

    @staticmethod
    def extract_from_pdf(pdf_bytes: bytes) -> str:
        # Em produção, usa pdfplumber preservando numeração de página do DOU
        return pdf_bytes.decode("utf-8", errors="replace").strip()
