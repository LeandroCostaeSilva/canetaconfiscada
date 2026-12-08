"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  GitMerge,
  Split,
  ArrowRight,
  BookOpen,
  Plus,
  ShieldCheck,
  AlertTriangle,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  X,
  Fingerprint,
  Mail,
  KeyRound,
  AlertCircle,
  LogOut,
  RefreshCw,
  Clock,
  Database,
  History,
  Check,
  Info
} from "lucide-react";

import { ItemRevisaoCuradoria, DecisaoAuditada } from "@/types";

interface PerfilAdmin {
  email: string;
  nome: string;
  cargo: string;
  autenticadoEm: string;
}

interface AcaoPendente {
  item: ItemRevisaoCuradoria;
  acao: "fundir" | "separar" | "relacionar";
}

interface ItemDicionario {
  termo: string;
  detalhes: string;
  categoria: "nucleo_glp1" | "peptideo_fora_nucleo";
  camada: string;
  ativo: boolean;
}

const ITENS_DICIONARIO_PADRAO: ItemDicionario[] = [
  // Coluna 1: Núcleo GLP-1 & Análogos Diretos
  {
    termo: "Semaglutida",
    detalhes: "Lotes falsificados de marcas regulares (Ozempic, Wegovy, Rybelsus)",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Tirzepatida",
    detalhes: "Lotes falsificados da marca regular Mounjaro; apresentações de Tirzepatida sem registro no Brasil (Zepbound, contrabando/lotes paraguaios)",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Liraglutida",
    detalhes: "Lotes falsificados de marcas regulares (Saxenda, Victoza)",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Retatrutida / Cagrilintida",
    detalhes: "Pesquisa clínica e manipulações ilícitas",
    categoria: "nucleo_glp1",
    camada: "nucleo_principio",
    ativo: true
  },
  {
    termo: "Dulaglutida",
    detalhes: "Trulicity (caneta autoinjetável de uso semanal)",
    categoria: "nucleo_glp1",
    camada: "nucleo_marca",
    ativo: true
  },
  {
    termo: "Exenatida",
    detalhes: "Byetta, Bydureon",
    categoria: "nucleo_glp1",
    camada: "nucleo_marca",
    ativo: true
  },
  {
    termo: "Tirzepatida Paraguaia",
    detalhes: "Lotes contrabandeados sem registro sanitário",
    categoria: "nucleo_glp1",
    camada: "coloquial",
    ativo: true
  },
  {
    termo: "Ozempic (Lotes Falsificados)",
    detalhes: "Lotes falsificados da marca regular Ozempic identificados em fiscalizações",
    categoria: "nucleo_glp1",
    camada: "coloquial",
    ativo: true
  },

  // Coluna 2: Peptídeos Sintéticos Fora do Núcleo
  {
    termo: "BPC-157",
    detalhes: "Body Protection Compound 157",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "TB-500",
    detalhes: "Thymosin Beta-4 sintético",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Ipamorelin / GHRP-6",
    detalhes: "Secretagogos do hormônio do crescimento",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Fragmentos peptídicos injetáveis",
    detalhes: "De uso humano proibido (AOD-9604, HGH Frag 176-191)",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "CJC-1295 / DAC",
    detalhes: "Peptídeo secretagogo ilícito comercializado para hipertrofia",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "Melanotan II",
    detalhes: "Composto clandestino de bronzeamento e supressão de apetite",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "PT-141 (Bremelanotide)",
    detalhes: "Substância injetável sem registro sanitário na ANVISA",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  },
  {
    termo: "IGF-1 LR3 / DES",
    detalhes: "Peptídeo anabolizante de alto risco cardiovascular",
    categoria: "peptideo_fora_nucleo",
    camada: "ampliada",
    ativo: true
  }
];

export default function CuradoriaPage() {
  const [itens, setItens] = useState<ItemRevisaoCuradoria[]>([]);
  const [decisoes, setDecisoes] = useState<DecisaoAuditada[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [processandoAcao, setProcessandoAcao] = useState(false);

  const [abaAtiva, setAbaAtiva] = useState<"duplicatas" | "decisoes" | "dicionario">("duplicatas");
  const [novoTermo, setNovoTermo] = useState("");
  const [novoDetalhes, setNovoDetalhes] = useState("");
  const [novaCategoria, setNovaCategoria] = useState<"nucleo_glp1" | "peptideo_fora_nucleo">("nucleo_glp1");
  const [novaCamada, setNovaCamada] = useState("nucleo_principio");
  const [buscaDicionario, setBuscaDicionario] = useState("");
  const [termosDicionario, setTermosDicionario] = useState<ItemDicionario[]>(ITENS_DICIONARIO_PADRAO);
  const [mensagemAcao, setMensagemAcao] = useState<string | null>(null);

  // Estados de Segurança e Autenticação do Administrador
  const [perfilAdmin, setPerfilAdmin] = useState<PerfilAdmin | null>(null);
  const [modalAuthAberto, setModalAuthAberto] = useState(false);
  const [acaoPendente, setAcaoPendente] = useState<AcaoPendente | null>(null);
  const [loginInput, setLoginInput] = useState("");
  const [senhaInput, setSenhaInput] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erroAuth, setErroAuth] = useState<string | null>(null);

  // Carrega itens pendentes e histórico persistido no backend/banco de dados
  const carregarDadosCuradoria = async () => {
    try {
      setCarregando(true);
      const res = await fetch("/api/v1/curadoria", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.sucesso) {
          setItens(data.itens || []);
          setDecisoes(data.decisoes || []);
        }
      }
    } catch (err) {
      console.warn("Falha ao consultar fila de curadoria no backend:", err);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarDadosCuradoria();
  }, []);

  // Intercepta o clique no botão e exige a autenticação do administrador
  const handleSolicitarAcao = (item: ItemRevisaoCuradoria, acao: "fundir" | "separar" | "relacionar") => {
    setAcaoPendente({ item, acao });
    setErroAuth(null);
    setLoginInput("");
    setSenhaInput("");
    setModalAuthAberto(true);
  };

  // Processa a validação com verificação criptográfica estrita no servidor (Hash SHA-256)
  const handleConfirmarAcaoComAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroAuth(null);

    const emailDigitado = loginInput.trim().toLowerCase();
    const senhaDigitada = senhaInput;

    if (!emailDigitado || !senhaDigitada) {
      setErroAuth("Informe o e-mail e a senha do administrador.");
      return;
    }

    setProcessandoAcao(true);

    // Se há uma ação pendente ordenada, envia para a API/banco de dados persistir
    if (acaoPendente) {
      const { item, acao } = acaoPendente;

      try {
        const resp = await fetch("/api/v1/curadoria", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            itemId: item.id,
            acao,
            login: emailDigitado,
            senha: senhaDigitada
          })
        });

        const data = await resp.json();

        if (!resp.ok || !data.sucesso) {
          setErroAuth(data.erro || "Acesso negado: Credenciais inválidas ou falha ao gravar decisão.");
          setProcessandoAcao(false);
          return;
        }

        // Atualiza os estados no frontend com o retorno oficial do banco
        setItens(data.itensPendentes || []);
        if (data.decisao) {
          setDecisoes((prev) => [data.decisao, ...prev.filter((d) => d.id !== data.decisao.id)]);
        }

        // Credenciais válidas: Ativa o perfil oficial do administrador
        const novoPerfil: PerfilAdmin = {
          email: emailDigitado,
          nome: "Leandro Viana",
          cargo: "Administrador / Curador-Chefe",
          autenticadoEm: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
        };
        setPerfilAdmin(novoPerfil);

        setMensagemAcao(data.mensagem);
        setTimeout(() => setMensagemAcao(null), 6000);

        setSenhaInput("");
        setAcaoPendente(null);
        setModalAuthAberto(false);
      } catch (err: any) {
        setErroAuth("Erro de comunicação com o servidor ao persistir decisão: " + (err.message || ""));
      } finally {
        setProcessandoAcao(false);
      }
    } else {
      // Login direto no painel via endpoint seguro com hash SHA-256
      try {
        const resp = await fetch("/api/v1/auth/admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            login: emailDigitado,
            senha: senhaDigitada
          })
        });

        const data = await resp.json();

        if (!resp.ok || !data.sucesso) {
          setErroAuth(data.erro || "Acesso negado: Login ou senha incorretos.");
          setProcessandoAcao(false);
          return;
        }

        const perfilRecebido: PerfilAdmin = data.perfil || {
          email: emailDigitado,
          nome: "Leandro Viana",
          cargo: "Administrador / Curador-Chefe",
          autenticadoEm: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
        };
        setPerfilAdmin(perfilRecebido);
        setMensagemAcao("Administrador Leandro Viana autenticado com sucesso.");
        setTimeout(() => setMensagemAcao(null), 4000);
        setSenhaInput("");
        setModalAuthAberto(false);
      } catch (err: any) {
        setErroAuth("Erro de comunicação com o servidor de autenticação: " + (err.message || ""));
      } finally {
        setProcessandoAcao(false);
      }
    }
  };

  const handleCancelarAuth = () => {
    setModalAuthAberto(false);
    setAcaoPendente(null);
    setSenhaInput("");
    setErroAuth(null);
  };

  const handleLogout = () => {
    setPerfilAdmin(null);
    setLoginInput("");
    setSenhaInput("");
    setMensagemAcao("Sessão de administrador desconectada com sucesso.");
    setTimeout(() => setMensagemAcao(null), 4000);
  };

  const handleAbrirLoginDireto = () => {
    setAcaoPendente(null);
    setErroAuth(null);
    setLoginInput("");
    setSenhaInput("");
    setModalAuthAberto(true);
  };

  const handleResetarFila = async () => {
    if (!confirm("Deseja restaurar a fila de demonstração e o histórico de curadoria para o estado inicial?")) {
      return;
    }
    try {
      const res = await fetch("/api/v1/curadoria", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true })
      });
      if (res.ok) {
        const data = await res.json();
        setItens(data.itens || []);
        setDecisoes([]);
        setMensagemAcao("Fila de curadoria e banco de dados restaurados com sucesso.");
        setTimeout(() => setMensagemAcao(null), 5000);
      }
    } catch (err) {
      console.error("Erro ao resetar fila:", err);
    }
  };

  const handleAddTermo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoTermo.trim()) return;
    const itemNovo: ItemDicionario = {
      termo: novoTermo.trim(),
      detalhes: novoDetalhes.trim() || (novaCategoria === "nucleo_glp1" ? "Medicamento ou formulação sob monitoramento fiscal" : "Peptídeo sintético de comercialização ilícita"),
      categoria: novaCategoria,
      camada: novaCamada,
      ativo: true
    };
    setTermosDicionario((prev) => [itemNovo, ...prev]);
    setNovoTermo("");
    setNovoDetalhes("");
    setMensagemAcao(`Novo termo '${itemNovo.termo}' adicionado com sucesso ao dicionário!`);
    setTimeout(() => setMensagemAcao(null), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Topo / Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs flex items-center gap-1 transition-colors"
          >
            ← Voltar ao Mapa
          </Link>
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`}
            alt="Caneta Confiscada"
            className="w-10 h-10 rounded-xl shadow-md border border-sky-400/30 shrink-0"
          />
          <div>
            <span className="text-[10px] font-black uppercase text-sky-400 font-mono tracking-wider">
              Caneta Confiscada
            </span>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Painel de Curadoria & Resolução de Ambiguidade
            </h1>
            <p className="text-xs text-slate-400">
              Auditoria de extrações, desfusão reversível e validação de duplicatas com persistência em banco
            </p>
          </div>
        </div>

        {/* Status do Perfil de Administrador & Controles */}
        <div className="flex items-center gap-3">
          {perfilAdmin ? (
            <div className="flex items-center gap-2.5 bg-slate-950/90 border border-emerald-800/80 px-3 py-1.5 rounded-xl shadow-lg">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{perfilAdmin.nome}</span>
                </div>
                <div className="text-[9.5px] font-mono text-slate-400">
                  {perfilAdmin.cargo}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="ml-2 p-1.5 bg-slate-900 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 rounded-lg border border-slate-800 hover:border-rose-800 transition-colors cursor-pointer"
                title="Desconectar do Perfil de Administrador"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAbrirLoginDireto}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/90 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 rounded-xl text-xs font-medium transition-all shadow cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Entrar como Administrador</span>
            </button>
          )}

          {/* Abas */}
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setAbaAtiva("duplicatas")}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                abaAtiva === "duplicatas"
                  ? "bg-sky-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <GitMerge className="w-3.5 h-3.5" />
              <span>Fila ({itens.length})</span>
            </button>
            <button
              onClick={() => setAbaAtiva("decisoes")}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                abaAtiva === "decisoes"
                  ? "bg-sky-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Decisões ({decisoes.length})</span>
            </button>
            <button
              onClick={() => setAbaAtiva("dicionario")}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                abaAtiva === "dicionario"
                  ? "bg-sky-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Dicionário</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notificação Toast */}
      {mensagemAcao && (
        <div className="p-3.5 bg-emerald-950/90 border border-emerald-800 text-emerald-300 text-xs rounded-xl shadow-lg flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span className="font-medium">{mensagemAcao}</span>
        </div>
      )}

      {/* 1. ABA: FILA DE DUPLICATAS */}
      {abaAtiva === "duplicatas" && (
        <div className="space-y-6">
          {carregando ? (
            <div className="p-12 text-center bg-slate-900/40 border border-slate-800 rounded-2xl">
              <RefreshCw className="w-8 h-8 text-sky-400 animate-spin mx-auto mb-3" />
              <p className="text-xs text-slate-400">Consultando fila e banco de decisões de curadoria...</p>
            </div>
          ) : itens.length === 0 ? (
            <div className="p-10 text-center bg-slate-900/50 border border-emerald-900/40 rounded-2xl space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-950/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">Fila de Curadoria Vazia</h3>
                <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
                  Todos os eventos suspeitos de duplicata foram analisados, decididos e incorporados com sucesso ao banco de dados nacional. O mapa e as listagens de eventos já refletem as decisões aprovadas.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setAbaAtiva("decisoes")}
                  className="px-4 py-2 bg-sky-950 hover:bg-sky-900 text-sky-300 rounded-xl text-xs font-semibold border border-sky-800/80 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <History className="w-3.5 h-3.5" />
                  <span>Ver Histórico de Decisões Auditadas ({decisoes.length})</span>
                </button>
                <button
                  onClick={handleResetarFila}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restaurar Fila Inicial de Teste</span>
                </button>
              </div>
            </div>
          ) : (
            itens.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-xs">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-semibold text-amber-300">
                      {item.motivo_retencao}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-slate-400">
                    Score Ponderado:{" "}
                    <span className="text-sky-400 font-bold">
                      {(item.scores.final * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Comparador Lado a Lado */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Candidato */}
                  <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
                    <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider block">
                      Candidato Novo (Ingestão Recente)
                    </span>
                    <div className="text-sm font-semibold text-white">{item.candidato.titulo}</div>
                    <div className="text-xs text-slate-400 space-y-1">
                      <div>Fonte: <span className="text-slate-200">{item.candidato.fonte}</span></div>
                      <div>Local: <span className="text-slate-200">{item.candidato.municipio} - {item.candidato.uf}</span></div>
                      <div>Data: <span className="text-slate-200">{item.candidato.data}</span></div>
                      <div>Produtos: <span className="text-slate-200">{item.candidato.produtos} ({item.candidato.quantidade} un)</span></div>
                    </div>
                  </div>

                  {/* Alvo Existente */}
                  <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                      Evento Publicado Existente ({item.alvo_existente.codigo})
                    </span>
                    <div className="text-sm font-semibold text-white">Registro Consolidado no Banco</div>
                    <div className="text-xs text-slate-400 space-y-1">
                      <div>Código: <span className="text-sky-400 font-mono">{item.alvo_existente.codigo}</span></div>
                      <div>Local: <span className="text-slate-200">{item.alvo_existente.municipio} - {item.alvo_existente.uf}</span></div>
                      <div>Data: <span className="text-slate-200">{item.alvo_existente.data}</span></div>
                      <div>Produtos: <span className="text-slate-200">{item.alvo_existente.produtos} ({item.alvo_existente.quantidade} un)</span></div>
                    </div>
                  </div>
                </div>

                {/* Ações de Decisão - Requerem Autenticação de Administrador */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <Lock className="w-3 h-3 text-amber-500/80" />
                    <span>Ações administrativas exigem confirmação de credenciais e gravam no banco</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => handleSolicitarAcao(item, "separar")}
                      className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl border border-slate-700 hover:border-slate-600 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Split className="w-3.5 h-3.5 text-slate-400" />
                      <span>Manter Separados</span>
                    </button>
                    <button
                      onClick={() => handleSolicitarAcao(item, "relacionar")}
                      className="px-3.5 py-2 bg-indigo-950 hover:bg-indigo-900 text-indigo-200 text-xs font-medium rounded-xl border border-indigo-800 hover:border-indigo-600 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Vincular como Relacionados</span>
                    </button>
                    <button
                      onClick={() => handleSolicitarAcao(item, "fundir")}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-emerald-950/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <GitMerge className="w-3.5 h-3.5 text-white" />
                      <span>Aprovar Fusão (Deduplicar)</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* 2. ABA: HISTÓRICO DE DECISÕES AUDITADAS */}
      {abaAtiva === "decisoes" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-400" />
                Histórico de Decisões Auditadas no Banco de Dados
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Registros imutáveis com assinatura do administrador, vinculação de tabelas e atualização no catálogo de eventos.
              </p>
            </div>
            {decisoes.length > 0 && (
              <button
                onClick={handleResetarFila}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-medium border border-slate-700 transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Restaurar Fila (Testes)</span>
              </button>
            )}
          </div>

          {decisoes.length === 0 ? (
            <div className="p-12 text-center bg-slate-900/40 border border-slate-800 rounded-2xl">
              <History className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-300">Nenhuma decisão registrada ainda nesta sessão</p>
              <p className="text-xs text-slate-500 mt-1">
                Ao aprovar uma fusão, separação ou relacionamento na aba &apos;Fila&apos;, o registro auditado aparecerá aqui.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {decisoes.map((dec) => (
                <div
                  key={dec.id}
                  className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                          dec.acao === "fundir"
                            ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                            : dec.acao === "separar"
                            ? "bg-sky-950 text-sky-300 border border-sky-800"
                            : "bg-indigo-950 text-indigo-300 border border-indigo-800"
                        }`}
                      >
                        {dec.acao === "fundir" && <GitMerge className="w-3 h-3" />}
                        {dec.acao === "separar" && <Split className="w-3 h-3" />}
                        {dec.acao === "relacionar" && <ArrowRight className="w-3 h-3" />}
                        <span>{dec.acao === "fundir" ? "Fusão Aprovada" : dec.acao === "separar" ? "Mantido Separado" : "Vínculo Relacionado"}</span>
                      </span>

                      <span className="text-xs text-slate-400 font-mono">
                        Alvo: <strong className="text-sky-400">{dec.alvoCodigo}</strong> ({dec.alvoMunicipio} - {dec.alvoUf})
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-mono">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{dec.dataHora}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="text-slate-200">
                      <strong className="text-slate-400 font-medium">Candidato: </strong>
                      <span>{dec.candidatoTitulo}</span> ({dec.candidatoFonte})
                    </div>
                    <div className="text-slate-300 bg-slate-950/70 p-3 rounded-xl border border-slate-850 leading-relaxed">
                      {dec.resultadoDescricao}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
                      <div>
                        <span>Tabelas afetadas: </span>
                        <code className="text-emerald-400 bg-emerald-950/50 px-1.5 py-0.5 rounded border border-emerald-900/60 font-mono">
                          {dec.tabelaAfetada}
                        </code>
                      </div>
                      <div className="flex items-center gap-1 text-slate-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Curador: <strong>{dec.curadorNome}</strong></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. ABA: GESTÃO DO DICIONÁRIO */}
      {abaAtiva === "dicionario" && (
        <div className="space-y-6 animate-fade-in">
          {/* Cabeçalho do Dicionário */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-400" />
                Dicionário Terminológico Versionado
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Classificação semântica dos termos monitorados pelo pipeline: Núcleo GLP-1 (alvos primários) versus Peptídeos Fora do Núcleo (alvos colaterais ilícitos).
              </p>
            </div>

            {/* Campo de Busca Rápida */}
            <div className="w-full md:w-72">
              <input
                type="text"
                value={buscaDicionario}
                onChange={(e) => setBuscaDicionario(e.target.value)}
                placeholder="Filtrar termo ou produto..."
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 focus:border-sky-500 text-xs text-slate-100 rounded-xl focus:outline-none"
              />
            </div>
          </div>

          {/* BANNER REGULATÓRIO INSTITUCIONAL */}
          <div className="p-4 bg-sky-950/40 border border-sky-800/80 rounded-2xl flex items-start gap-3 shadow-lg">
            <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <span className="font-bold text-sky-300 block text-xs">
                Aviso Regulatório: Marcas Regulares na ANVISA com Apreensões de Lotes Falsificados
              </span>
              <p className="text-slate-300 leading-relaxed text-[11.5px]">
                Marcas comerciais como <strong>Ozempic</strong>, <strong>Wegovy</strong>, <strong>Rybelsus</strong>, <strong>Mounjaro</strong>, <strong>Saxenda</strong> e <strong>Victoza</strong> possuem registro sanitário regular no Brasil. No âmbito da curadoria fiscal, qualquer associação a essas marcas deve <strong>obrigatoriamente carregar a designação de &quot;lotes falsificados&quot;</strong>, diferenciando-os dos medicamentos originais devidamente autorizados.
              </p>
            </div>
          </div>

          {/* PAINEL EM DUAS COLUNAS: NÚCLEO GLP-1 X PEPTÍDEOS FORA DO NÚCLEO (CONFORME PRINT OFICIAL) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Coluna 1: Núcleo GLP-1 & Análogos Diretos */}
            <div className="bg-[#070d19]/90 border border-sky-950/80 hover:border-sky-800/60 rounded-2xl p-6 shadow-2xl relative transition-all">
              <div className="flex items-center justify-between pb-3 border-b border-sky-950/70">
                <h3 className="text-base font-bold text-sky-400 tracking-tight">
                  Núcleo GLP-1 & Análogos Diretos
                </h3>
                <span className="px-2.5 py-0.5 bg-sky-950/90 text-sky-400 border border-sky-800/80 rounded text-xs font-mono font-medium">
                  nucleo_glp1
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-3 mb-4 leading-relaxed">
                Medicamentos biológicos com registro sanitário no Brasil ou em fase clínica avançada indicados para diabetes tipo 2 e obesidade:
              </p>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Semaglutida</strong>{" "}
                    <span className="text-slate-300">(lotes falsificados de marcas regulares: Ozempic, Wegovy, Rybelsus)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Tirzepatida</strong>{" "}
                    <span className="text-slate-300">(lotes falsificados de marca regular: Mounjaro; marca sem registro no Brasil: Zepbound)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Liraglutida</strong>{" "}
                    <span className="text-slate-300">(lotes falsificados de marcas regulares: Saxenda, Victoza)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Retatrutida / Cagrilintida</strong>{" "}
                    <span className="text-slate-400">(Pesquisa clínica e manipulações ilícitas)</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Coluna 2: Peptídeos Sintéticos Fora do Núcleo */}
            <div className="bg-[#0c0a1f]/90 border border-indigo-950/80 hover:border-indigo-800/60 rounded-2xl p-6 shadow-2xl relative transition-all">
              <div className="flex items-center justify-between pb-3 border-b border-indigo-950/70">
                <h3 className="text-base font-bold text-indigo-400 tracking-tight">
                  Peptídeos Sintéticos Fora do Núcleo
                </h3>
                <span className="px-2.5 py-0.5 bg-indigo-950/90 text-indigo-300 border border-indigo-800/80 rounded text-xs font-mono font-medium">
                  peptideo_fora_nucleo
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-3 mb-4 leading-relaxed">
                Peptídeos frequentemente associados a tráfico e contrabando conjunto em academias, clínicas e remessas internacionais:
              </p>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">BPC-157</strong>{" "}
                    <span className="text-slate-400">(Body Protection Compound 157)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">TB-500</strong>{" "}
                    <span className="text-slate-400">(Thymosin Beta-4 sintético)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Ipamorelin / GHRP-6</strong>{" "}
                    <span className="text-slate-400">(Secretagogos do hormônio do crescimento)</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">•</span>
                  <div className="leading-relaxed">
                    <strong className="text-white font-bold">Fragmentos peptídicos injetáveis</strong>{" "}
                    <span className="text-slate-400">de uso humano proibido</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* TABELA DETALHADA LINHA A LINHA POR PRODUTO NAS DUAS COLUNAS */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Termos Associados e Detalhamento de Cada Produto</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-mono">
                    {termosDicionario.length} termos
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Organização comparativa de todos os termos cadastrados com suas respectivas camadas fiscais e escopo sanitário.
                </p>
              </div>
            </div>

            {/* Grade de Duas Colunas com as Linhas dos Produtos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Coluna 1: Lista Detalhada Núcleo GLP-1 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-1.5 bg-sky-950/40 border border-sky-900/50 rounded-xl text-xs font-semibold text-sky-300">
                  <span>Produtos do Núcleo GLP-1</span>
                  <span className="text-[10px] font-mono uppercase">Camada Fiscal</span>
                </div>
                <div className="space-y-2">
                  {termosDicionario
                    .filter(
                      (t) =>
                        t.categoria === "nucleo_glp1" &&
                        (!buscaDicionario ||
                          t.termo.toLowerCase().includes(buscaDicionario.toLowerCase()) ||
                          t.detalhes.toLowerCase().includes(buscaDicionario.toLowerCase()))
                    )
                    .map((t, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-950/90 border border-slate-800/80 hover:border-sky-800/60 rounded-xl text-xs transition-colors flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-xs">{t.termo}</span>
                          <span className="px-2 py-0.5 bg-sky-950 text-sky-400 border border-sky-900 rounded text-[9.5px] font-mono uppercase">
                            {t.camada}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">{t.detalhes}</p>
                      </div>
                    ))}
                </div>
              </div>

              {/* Coluna 2: Lista Detalhada Peptídeos Fora do Núcleo */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-1.5 bg-indigo-950/40 border border-indigo-900/50 rounded-xl text-xs font-semibold text-indigo-300">
                  <span>Peptídeos Sintéticos Fora do Núcleo</span>
                  <span className="text-[10px] font-mono uppercase">Camada Fiscal</span>
                </div>
                <div className="space-y-2">
                  {termosDicionario
                    .filter(
                      (t) =>
                        t.categoria === "peptideo_fora_nucleo" &&
                        (!buscaDicionario ||
                          t.termo.toLowerCase().includes(buscaDicionario.toLowerCase()) ||
                          t.detalhes.toLowerCase().includes(buscaDicionario.toLowerCase()))
                    )
                    .map((t, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-950/90 border border-slate-800/80 hover:border-indigo-800/60 rounded-xl text-xs transition-colors flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-xs">{t.termo}</span>
                          <span className="px-2 py-0.5 bg-indigo-950 text-indigo-300 border border-indigo-900 rounded text-[9.5px] font-mono uppercase">
                            {t.camada}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">{t.detalhes}</p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>

          {/* FORMULÁRIO DE CADASTRO DE NOVO TERMO */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-sky-400" />
                <span>Adicionar Novo Termo ao Dicionário do Pipeline</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Cadastre novas gírias de tráfico, marcas comerciais sob alerta sanitário ou novos peptídeos identificados em laudos policiais.
              </p>
            </div>

            <form onSubmit={handleAddTermo} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="md:col-span-3">
                <label className="block text-[10.5px] text-slate-400 font-semibold mb-1">Coluna / Categoria:</label>
                <select
                  value={novaCategoria}
                  onChange={(e) => setNovaCategoria(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 text-xs text-slate-100 rounded-lg focus:outline-none focus:border-sky-500"
                >
                  <option value="nucleo_glp1">Núcleo GLP-1 & Análogos Diretos</option>
                  <option value="peptideo_fora_nucleo">Peptídeos Fora do Núcleo</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <label className="block text-[10.5px] text-slate-400 font-semibold mb-1">Nome do Termo / Molécula:</label>
                <input
                  type="text"
                  value={novoTermo}
                  onChange={(e) => setNovoTermo(e.target.value)}
                  placeholder="Ex.: Caneta mexicana, Liraglutida falsificada..."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 text-xs text-slate-100 rounded-lg focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-[10.5px] text-slate-400 font-semibold mb-1">Detalhamento do Produto:</label>
                <input
                  type="text"
                  value={novoDetalhes}
                  onChange={(e) => setNovoDetalhes(e.target.value)}
                  placeholder="Ex.: Marcas apreendidas, lotes adulterados..."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 text-xs text-slate-100 rounded-lg focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10.5px] text-slate-400 font-semibold mb-1">Camada Fiscal:</label>
                <select
                  value={novaCamada}
                  onChange={(e) => setNovaCamada(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg focus:outline-none focus:border-sky-500"
                >
                  <option value="nucleo_principio">Princípio Ativo</option>
                  <option value="nucleo_marca">Marca Comercial</option>
                  <option value="coloquial">Gíria / Coloquial</option>
                  <option value="marca_irregular">Marca Irregular</option>
                  <option value="ampliada">Peptídeo Ampliado</option>
                </select>
              </div>

              <div className="md:col-span-1 pt-4 md:pt-0">
                <button
                  type="submit"
                  className="w-full mt-1 md:mt-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold rounded-lg shadow flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  title="Incluir no dicionário ativo"
                >
                  <Plus className="w-4 h-4" /> Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE AUTENTICAÇÃO DO ADMINISTRADOR */}
      {modalAuthAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-5 relative">
            {/* Fechar */}
            <button
              onClick={handleCancelarAuth}
              className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Cabeçalho do Modal */}
            <div className="flex items-start gap-3">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`}
                alt="Caneta Confiscada"
                className="w-10 h-10 rounded-xl shadow-md border border-sky-400/30 shrink-0"
              />
              <div className="space-y-0.5">
                <span className="text-[10px] font-black uppercase text-sky-400 font-mono tracking-wider">
                  Caneta Confiscada
                </span>
                <h3 className="text-base font-bold text-white">Autenticação de Administrador</h3>
                <p className="text-xs text-slate-400">
                  {acaoPendente
                    ? "Esta ação altera a integridade dos dados fiscais. Informe as credenciais para autorizar."
                    : "Acesse o painel com as credenciais oficiais de administrador."}
                </p>
              </div>
            </div>

            {/* Resumo da Ação Ordenada */}
            {acaoPendente && (
              <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Ação Solicitada:</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10.5px] font-bold ${
                      acaoPendente.acao === "fundir"
                        ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                        : acaoPendente.acao === "separar"
                        ? "bg-slate-800 text-slate-300 border border-slate-700"
                        : "bg-indigo-950 text-indigo-300 border border-indigo-800"
                    }`}
                  >
                    {acaoPendente.acao === "fundir"
                      ? "Aprovar Fusão (Deduplicar)"
                      : acaoPendente.acao === "separar"
                      ? "Manter Separados"
                      : "Vincular como Relacionados"}
                  </span>
                </div>
                <div className="text-slate-300 truncate">
                  <span className="text-slate-400">Alvo no Banco: </span>
                  <strong className="text-sky-400 font-mono">
                    {acaoPendente.item.alvo_existente.codigo}
                  </strong>{" "}
                  ({acaoPendente.item.alvo_existente.municipio} - {acaoPendente.item.alvo_existente.uf})
                </div>
              </div>
            )}

            {/* Alerta de Erro Condicional */}
            {erroAuth && (
              <div className="p-3 bg-rose-950/90 border border-rose-800 text-rose-300 text-xs rounded-xl flex items-center gap-2.5 animate-fade-in shadow-lg">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span className="leading-snug">{erroAuth}</span>
              </div>
            )}

            {/* Formulário de Login e Senha */}
            <form onSubmit={handleConfirmarAcaoComAuth} className="space-y-4">
              {/* Campo Login */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  <span>Login / E-mail do Administrador</span>
                </label>
                <input
                  type="email"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="Digite o e-mail de acesso"
                  autoComplete="off"
                  required
                  autoFocus
                  disabled={processandoAcao}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-xl text-xs text-white placeholder:text-slate-600 focus:outline-none transition-colors disabled:opacity-50"
                />
              </div>

              {/* Campo Senha */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  <span>Senha de Segurança</span>
                </label>
                <div className="relative">
                  <input
                    type={mostrarSenha ? "text" : "password"}
                    value={senhaInput}
                    onChange={(e) => setSenhaInput(e.target.value)}
                    placeholder="Digite a senha autorizada"
                    required
                    disabled={processandoAcao}
                    className="w-full pl-3.5 pr-10 py-2.5 bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-xl text-xs text-white placeholder:text-slate-600 focus:outline-none transition-colors font-mono disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 p-1 transition-colors cursor-pointer"
                    title={mostrarSenha ? "Ocultar senha" : "Ver senha"}
                  >
                    {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Ações do Modal */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCancelarAuth}
                  disabled={processandoAcao}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 rounded-xl text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={processandoAcao}
                  className="px-5 py-2 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-sky-950/50 flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  {processandoAcao ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Gravando no Banco...</span>
                    </>
                  ) : (
                    <>
                      <Fingerprint className="w-4 h-4" />
                      <span>Autorizar e Gravar Ação</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
