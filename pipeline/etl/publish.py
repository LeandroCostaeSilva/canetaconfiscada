from typing import Dict, Any, List

class Publisher:
    """
    Estágio E9 do Pipeline: Consolidação de Campos e Publicação.
    Aplica regras de precedência (primárias > secundárias) e recalcula confiança do evento.
    """

    @staticmethod
    def consolidar_campos(evento: Dict[str, Any], nova_fonte: Dict[str, Any]) -> Dict[str, Any]:
        """
        Consolida novos dados a um evento existente.
        """
        # Incrementa contador de fontes
        evento["n_fontes"] = evento.get("n_fontes", 1) + 1

        if nova_fonte.get("tipo_fonte") == "primaria":
            evento["tem_fonte_primaria"] = True
            # Confiança sobe quando há confirmação com fonte primária
            evento["confianca"] = min(1.0, evento.get("confianca", 0.8) + 0.1)

        # Adiciona produtos caso novos apareçam
        prods_atuais = {p.get("principio_ativo") for p in evento.get("produtos", [])}
        for p in nova_fonte.get("produtos", []):
            if p.get("principio_ativo") not in prods_atuais:
                evento.setdefault("produtos", []).append(p)

        return evento
