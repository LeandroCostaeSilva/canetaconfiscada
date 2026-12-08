"use client";

import React, { useState } from "react";
import { Quote, Copy, Check } from "lucide-react";

interface BotoesCitacaoProps {
  citacaoABNT: string;
  citacaoAPA: string;
}

export default function BotoesCitacao({ citacaoABNT, citacaoAPA }: BotoesCitacaoProps) {
  const [copiadoABNT, setCopiadoABNT] = useState(false);
  const [copiadoAPA, setCopiadoAPA] = useState(false);

  const copiar = (texto: string, tipo: "ABNT" | "APA") => {
    navigator.clipboard.writeText(texto);
    if (tipo === "ABNT") {
      setCopiadoABNT(true);
      setTimeout(() => setCopiadoABNT(false), 2000);
    } else {
      setCopiadoAPA(true);
      setTimeout(() => setCopiadoAPA(false), 2000);
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800/80 p-6 rounded-2xl space-y-4">
      <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
        <Quote className="w-4 h-4 text-sky-400" />
        Como Citar este Registro (ABNT / APA)
      </h2>
      <div className="space-y-3 text-xs">
        {/* Padrão ABNT */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 font-sans font-semibold">
            <span>Padrão ABNT:</span>
            <button
              onClick={() => copiar(citacaoABNT, "ABNT")}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              {copiadoABNT ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar ABNT</span>
                </>
              )}
            </button>
          </div>
          <p className="font-mono text-slate-300 select-all leading-relaxed">{citacaoABNT}</p>
        </div>

        {/* Padrão APA */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 font-sans font-semibold">
            <span>Padrão APA:</span>
            <button
              onClick={() => copiar(citacaoAPA, "APA")}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              {copiadoAPA ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar APA</span>
                </>
              )}
            </button>
          </div>
          <p className="font-mono text-slate-300 select-all leading-relaxed">{citacaoAPA}</p>
        </div>
      </div>
    </div>
  );
}
