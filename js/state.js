/* ============================================================================
   Agripec · Estado Reativo, RBAC, Helpers de Negócio e Auditoria
   ============================================================================ */
window.AGRIPEC_STATE = (() => {
  const D = window.AGRIPEC_DATA;
  const clone = (o) => JSON.parse(JSON.stringify(o));

  const state = {
    perfilId: "diretoria",
    pagina: "inicio",
    escritorioHome: "",
    clienteSelecionadoId: "cli-01",
    bibliotecaAtiva: "credito-fundiario",
    subpastaAtiva: "06",
    modoAcompanhamento: "kanban", // kanban | tabela
    filtros: { setor: "", escritorio: "", situacao: "", busca: "", apenasParados15: false },
    inboxTab: "caixa", // caixa | base-ia | simulador
    conversaAtivaId: "conv-1",
    pbiModo: "demo", // demo | embed
    pbiUrl: "",
    pbiFiltroEscritorio: "",
    pbiFiltroSetor: "",
    clienteOtpValidado: true,
    siteSecao: "vitrine", // vitrine | cadastro
    emergencia: { linksTravados: false, sessoesEncerradasEm: null },
    aiAberto: false,
    aiMensagens: {
      site: [
        { de: "ia", hora: "Agora", texto: "Olá! Sou a **Assistente IA da Agripec Consultoria**.\nPosso ajudar no enquadramento de Crédito Rural (Pronaf/Pronamp/FCO/FNO), Crédito Fundiário (PNCF), GoiásFomento, Habitacional BB, Consultoria Ambiental ou Cerrado em Pé.\n\nComo posso ajudar hoje?" }
      ],
      cliente: [
        { de: "ia", hora: "Agora", texto: "Olá, **João Batista**! Estou acompanhando seu dossiê de **Crédito Fundiário (PNCF Mais · Goianésia)**.\nPosso explicar qualquer documento do seu checklist, conferir o que falta ou transferir para a Camila na equipe." }
      ],
      equipe: [
        { de: "ia", hora: "Agora", texto: "Olá! Sou o **Copiloto IA Agripec**.\nConsulto o funil em tempo real, listo clientes parados há mais de 15 dias, auxilio na triagem da subpasta `06` e gero rascunhos de cobrança para WhatsApp." }
      ],
    },
    checklists: clone(D.CHECKLISTS_INICIAIS),
    clientes: clone(D.CLIENTES_INICIAIS),
    arquivosInternos: clone(D.ARQUIVOS_INTERNOS),
    lixeira: clone(D.LIXEIRA_INICIAL),
    conversas: clone(D.CONVERSAS_INBOX),
    faqIa: clone(D.BASE_IA_FAQ),
    auditoria: clone(D.AUDITORIA_INICIAL),
    vigia: clone(D.ALERTAS_VIGIA),
    lgpd: clone(D.CHECKLIST_LGPD),
    disparosFluxo: [
      { fluxo: "Fluxo 3 · Lembrete semanal", data: "29/12/2026 08:00", alvo: "4 clientes em Aguardando documentos", status: "Concluído" },
      { fluxo: "Fluxo 2 · Arquivo recebido na 06", data: "27/12/2026 16:18", alvo: "João Batista Ferreira → Equipe Crédito Fundiário", status: "Notificado" },
      { fluxo: "Fluxo 1 · Novo cliente", data: "21/12/2026 17:02", alvo: "Marcos Vinícius Tavares – Rubiataba – 2026", status: "Pasta + Checklist enviados" },
    ],
  };

  const listeners = new Set();
  const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
  const notify = () => listeners.forEach((fn) => fn());

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mdSimple(txt) {
    return esc(txt).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code class='mono'>$1</code>");
  }

  function horaAgora() {
    const d = new Date();
    return d.toTimeString().slice(0, 5);
  }

  function dataHoje() {
    return D.HOJE;
  }

  function perfilAtual() {
    return D.PERFIS[state.perfilId];
  }

  function bibliotecaPorId(id) {
    return D.BIBLIOTECAS.find((b) => b.id === id);
  }

  function nomePastaCliente(c) {
    return `${c.nome} – ${c.municipioCurto} – ${c.ano}`;
  }

  function podeVerBiblioteca(bibId, perfil = perfilAtual()) {
    if (!perfil || !perfil.bibliotecas) return false;
    return perfil.bibliotecas.includes(bibId);
  }

  function clientesVisiveis(perfil = perfilAtual()) {
    if (!perfil) return [];
    if (perfil.id === "cliente") {
      return state.clientes.filter((c) => c.id === perfil.clienteId);
    }
    return state.clientes.filter((c) => podeVerBiblioteca(c.servico, perfil));
  }

  function resumoChecklist(c) {
    const itens = state.checklists[c.servico] || [];
    let total = 0, conferidos = 0, emTriagem = 0, pendentes = 0;
    const faltantes = [];
    for (const it of itens) {
      const st = c.checklistStatus[it.id] || "pendente";
      if (st === "nao_aplicavel") continue;
      if (it.obrigatorio || st !== "pendente") {
        total++;
        if (st === "conferido") conferidos++;
        else if (st === "em_triagem") { emTriagem++; faltantes.push(it); }
        else { pendentes++; faltantes.push(it); }
      }
    }
    const pct = total ? Math.round((conferidos / total) * 100) : 0;
    return { total, conferidos, emTriagem, pendentes: pendentes + emTriagem, faltantes, pct };
  }

  const emAtraso = c => c.situacao === "Aguardando documentos" && c.diasParado > 15;

  function arquivosNa06(clientesList = clientesVisiveis()) {
    const out = [];
    for (const c of clientesList) {
      for (const a of c.arquivos) {
        if (a.subpasta === "06") out.push({ cliente: c, arquivo: a });
      }
    }
    return out;
  }

  function registrarAuditoria(acao, alvo, detalhe = "") {
    const p = perfilAtual();
    state.auditoria.unshift({
      id: "aud-" + Date.now(),
      data: `${dataHoje()} ${horaAgora()}`,
      usuario: p ? p.nome : "Sistema",
      perfil: p ? p.cargo.split("·")[0].trim() : "Sistema",
      acao,
      alvo,
      detalhe,
    });
  }

  function toast(msg, tipo = "info") {
    const root = document.getElementById("toast-stack");
    if (!root) return;
    const el = document.createElement("div");
    el.className = `toast ${tipo}`;
    el.innerHTML = msg;
    root.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; setTimeout(() => el.remove(), 320); }, 4200);
  }

  /* ---- Business Actions ---- */
  function trocarPerfil(novoId) {
    state.aiAberto = false;
    state.perfilId = novoId;
    const p = perfilAtual();
    if (novoId === "site") {
      state.siteSecao = "vitrine";
    } else if (novoId === "cliente") {
      state.clienteSelecionadoId = p.clienteId;
    } else {
      // Ensure active library & selected client are permitted for this profile
      if (!podeVerBiblioteca(state.bibliotecaAtiva, p)) {
        state.bibliotecaAtiva = p.bibliotecas[0];
      }
      const vis = clientesVisiveis(p);
      if (vis.length && !vis.some((c) => c.id === state.clienteSelecionadoId)) {
        state.clienteSelecionadoId = vis[0].id;
      }
      if (state.pagina === "checklists" && !p.podeConfigurar) state.pagina = "inicio";
      if (state.pagina === "seguranca" && !p.podeConfigurar) state.pagina = "inicio";
      if (state.pagina === "powerbi" && novoId === "equipe") state.pagina = "inicio";
    }
    notify();
  }

  function cadastrarNovoCliente({ nome, email, whatsapp, municipio, escritorio, servico, aceite }) {
    const municipioCurto = municipio.split("-")[0].split("/")[0].trim() || municipio.trim();
    const id = "cli-" + (state.clientes.length + 1);
    const checklistItens = state.checklists[servico] || [];
    const checklistStatus = {};
    checklistItens.forEach((it) => { checklistStatus[it.id] = "pendente"; });

    const bib = bibliotecaPorId(servico);
    const novo = {
      id,
      nome: nome.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      municipio: municipio.trim(),
      municipioCurto,
      ano: 2026,
      escritorio,
      servico,
      linha: bib ? bib.sigla + " · Novo atendimento" : "Novo atendimento",
      responsavel: servico === "credito-fundiario" ? "Camila Rezende" : servico === "credito-rural" || servico === "consultoria-ambiental" ? "Rafael Nogueira" : "Bruno Vinícius",
      situacao: "Aguardando documentos",
      dataEntrada: dataHoje(),
      ultimaEntrega: "—",
      diasParado: 0,
      aceiteLgpd: { aceito: !!aceite, data: `${dataHoje()} ${horaAgora()}`, ip: "187.44.102.55", versao: "v2.0" },
      linkOtp: { expiraEm: "2027-01-28", codigoDemo: String(Math.floor(100000 + Math.random() * 900000)), ultimoAcesso: "Aguardando 1º acesso" },
      checklistStatus,
      arquivos: [],
    };

    state.clientes.unshift(novo);
    state.disparosFluxo.unshift({
      fluxo: "Fluxo 1 · Novo cliente",
      data: `${dataHoje()} ${horaAgora()}`,
      alvo: `${nomePastaCliente(novo)} (${bib?.nome || servico})`,
      status: `6 subpastas + link OTP 30d + checklist (${checklistItens.length} itens) enviados`,
    });
    registrarAuditoria("Fluxo 1 · Novo cliente + Aceite LGPD", nomePastaCliente(novo), `Setor: ${bib?.nome} · Escritório: ${escritorio}`);
    toast(`<strong>Fluxo 1 executado!</strong> Pasta <em>${esc(nomePastaCliente(novo))}</em> criada com subpastas 01–06 e checklist enviado para ${esc(email)}.`, "ok");
    notify();
    return novo;
  }

  function enviarArquivoCliente(clienteId, nomeOriginal, checklistId) {
    if (state.emergencia.linksTravados) {
      toast("Envio externo bloqueado pelo <strong>Botão de Emergência</strong> da diretoria.", "danger");
      return;
    }
    const c = state.clientes.find((x) => x.id === clienteId);
    if (!c) return;
    const item = (state.checklists[c.servico] || []).find((i) => i.id === checklistId);
    const ext = nomeOriginal.includes(".") ? nomeOriginal.split(".").pop().toLowerCase() : "pdf";
    const docCurto = item ? item.documento.split("(")[0].trim().slice(0, 32) : "Documento";
    const arq = {
      id: "arq-" + Date.now(),
      subpasta: "06",
      nome: nomeOriginal,
      tamanho: (0.4 + Math.random() * 1.8).toFixed(1).replace(".", ",") + " MB",
      tipo: ext === "jpg" || ext === "png" ? "image/jpeg" : "application/pdf",
      enviadoPor: "Cliente (Portal OTP)",
      data: dataHoje(),
      versao: 1,
      sugestaoSubpasta: item ? item.subpasta : "01",
      sugestaoChecklistId: checklistId || null,
      sugestaoNome: `${docCurto} – ${c.nome} – ${dataHoje()}.${ext}`,
      notaIa: "Magic Bytes verificado (arquivo limpo) · Pronto para conferência da equipe.",
    };
    c.arquivos.unshift(arq);
    c.ultimaEntrega = dataHoje();
    c.diasParado = 0;
    if (checklistId) c.checklistStatus[checklistId] = "em_triagem";

    state.disparosFluxo.unshift({
      fluxo: "Fluxo 2 · Arquivo recebido na 06",
      data: `${dataHoje()} ${horaAgora()}`,
      alvo: `${c.nome} → ${bibliotecaPorId(c.servico)?.nome}`,
      status: `Equipe notificada · Última entrega atualizada (${dataHoje()})`,
    });
    registrarAuditoria("Upload na subpasta 06 (Magic Bytes OK)", `${c.nome} · ${nomeOriginal}`, "Fluxo 2 disparado para equipe do setor");
    toast(`<strong>Arquivo recebido na subpasta 06!</strong> Fluxo 2 avisou a equipe de ${esc(bibliotecaPorId(c.servico)?.nome)}.`, "ok");
    notify();
  }

  function classificarArquivoDa06(clienteId, arquivoId, subpastaDestino, nomePadronizado, checklistId) {
    const c = state.clientes.find((x) => x.id === clienteId);
    if (!c) return;
    const orig = c.arquivos.find((a) => a.id === arquivoId);
    if (!orig) return;
    const p = perfilAtual();

    // Regra de negócio do PDF: "a equipe copia para a subpasta certa; a coordenação limpa a 06 periodicamente"
    const copia = {
      id: "arq-" + Date.now(),
      subpasta: subpastaDestino,
      nome: nomePadronizado,
      tamanho: orig.tamanho,
      tipo: orig.tipo,
      enviadoPor: p.nome,
      data: dataHoje(),
      versao: 1,
      checklistId: checklistId || orig.sugestaoChecklistId || null,
      historico: [{ v: 1, data: `${dataHoje()} ${horaAgora()}`, autor: p.nome, obs: `Classificado da subpasta 06 (${orig.nome})` }],
    };
    c.arquivos.unshift(copia);
    orig.classificado = true;
    orig.classificadoEm = `${subpastaDestino} · ${nomePadronizado}`;

    const ck = checklistId || orig.sugestaoChecklistId;
    if (ck) c.checklistStatus[ck] = "conferido";

    const r = resumoChecklist(c);
    if (r.pendentes === 0 && c.situacao === "Aguardando documentos") {
      c.situacao = "Em análise";
      toast(`<strong>Checklist 100% completo!</strong> ${esc(c.nome)} avançou automaticamente para <strong>Em análise</strong>.`, "ok");
    } else {
      toast(`Arquivo copiado para <strong>${esc(D.SUBPASTAS.find((s) => s.codigo === subpastaDestino)?.nome)}</strong> com padrão oficial.`, "ok");
    }
    registrarAuditoria("Classificação de documento (06 → " + subpastaDestino + ")", `${c.nome} · ${nomePadronizado}`, `Original mantido na 06 até limpeza pela coordenação`);
    notify();
  }

  function excluirArquivo(clienteId, arquivoId) {
    const p = perfilAtual();
    if (!p.podeExcluir) {
      toast("<strong>Ação bloqueada:</strong> seu perfil é <em>Colaborar sem excluir</em>. Apenas Coordenação ou Diretoria podem limpar a subpasta 06.", "danger");
      return;
    }
    const c = state.clientes.find((x) => x.id === clienteId);
    if (!c) return;
    const idx = c.arquivos.findIndex((a) => a.id === arquivoId);
    if (idx === -1) return;
    const [removido] = c.arquivos.splice(idx, 1);
    state.lixeira.unshift({
      id: "lix-" + Date.now(),
      nome: removido.nome,
      cliente: nomePastaCliente(c),
      clienteId: c.id,
      arquivoOriginal: removido,
      biblioteca: bibliotecaPorId(c.servico)?.nome || c.servico,
      subpasta: D.SUBPASTAS.find((s) => s.codigo === removido.subpasta)?.nome || removido.subpasta,
      excluidoPor: p.nome,
      dataExclusao: dataHoje(),
      diasRestantes: 93,
    });
    registrarAuditoria("Exclusão para Lixeira (93 dias)", `${c.nome} · ${removido.nome}`, `Subpasta ${removido.subpasta}`);
    toast(`Arquivo movido para a <strong>Lixeira (retenção de 93 dias)</strong>.`, "info");
    notify();
  }

  function restaurarDaLixeira(lixeiraId) {
    const idx = state.lixeira.findIndex((l) => l.id === lixeiraId);
    if (idx === -1) return;
    const [item] = state.lixeira.splice(idx, 1);
    if (item.clienteId && item.arquivoOriginal) {
      const c = state.clientes.find((x) => x.id === item.clienteId);
      if (c) c.arquivos.unshift(item.arquivoOriginal);
    }
    registrarAuditoria("Restauração da Lixeira", item.nome, item.cliente);
    toast(`<strong>${esc(item.nome)}</strong> restaurado com sucesso.`, "ok");
    notify();
  }

  function digitalizarEscritorio(clienteId, subpasta, tipoDoc, escritorio) {
    const c = state.clientes.find((x) => x.id === clienteId);
    if (!c) return;
    const p = perfilAtual();
    const nomeFinal = `${tipoDoc.trim()} – ${c.nome} – ${dataHoje()}.pdf`;
    c.arquivos.unshift({
      id: "arq-" + Date.now(),
      subpasta,
      nome: nomeFinal,
      tamanho: "1,1 MB",
      tipo: "application/pdf",
      enviadoPor: p.nome,
      data: dataHoje(),
      versao: 1,
      historico: [{ v: 1, data: `${dataHoje()} ${horaAgora()}`, autor: p.nome, obs: `Digitalizado presencialmente no escritório ${escritorio}` }],
    });
    registrarAuditoria("Digitalização no escritório (" + escritorio + ")", `${c.nome} · ${nomeFinal}`, `Salvo direto na subpasta ${subpasta}`);
    toast(`Documento digitalizado em PDF e salvo em <strong>${esc(D.SUBPASTAS.find((s) => s.codigo === subpasta)?.nome)}</strong>.`, "ok");
    notify();
  }

  function compartilharArquivo(clienteId, arquivoId, email, bloquearDownload) {
    const p = perfilAtual();
    if (!p.podeCompartilhar) {
      toast("<strong>Ação bloqueada:</strong> somente Diretoria e Coordenadores podem compartilhar documentos externamente.", "danger");
      return;
    }
    if (state.emergencia.linksTravados) {
      toast("Compartilhamento suspenso pelo <strong>Botão de Emergência</strong>.", "danger");
      return;
    }
    const c = state.clientes.find((x) => x.id === clienteId);
    if (!c) return;
    const a = c.arquivos.find((x) => x.id === arquivoId);
    if (!a) return;
    a.compartilhado = {
      email: email.trim(),
      expiraEm: "2027-01-28",
      bloquearDownload: !!bloquearDownload,
      permissao: "Pode exibir",
    };
    registrarAuditoria("Compartilhamento nominal (30 dias)", `${c.nome} · ${a.nome}`, `Para: ${email} · Bloquear download: ${bloquearDownload ? "Sim" : "Não"}`);
    toast(`Link seguro gerado para <strong>${esc(email)}</strong> (vence em 30 dias · código OTP obrigatório).`, "ok");
    notify();
  }

  function dispararLembreteSemanal() {
    const aguardando = state.clientes.filter((c) => c.situacao === "Aguardando documentos");
    state.disparosFluxo.unshift({
      fluxo: "Fluxo 3 · Lembrete semanal (Seg 8h)",
      data: `${dataHoje()} ${horaAgora()}`,
      alvo: `${aguardando.length} cliente(s) em Aguardando documentos`,
      status: "E-mail + WhatsApp disparados com lista exata de pendências",
    });
    registrarAuditoria("Fluxo 3 · Lembrete semanal disparado", `${aguardando.length} clientes notificados`, aguardando.map((c) => c.nome).join(", "));
    toast(`<strong>Fluxo 3 executado!</strong> Lembrete com pendências exatas enviado para <strong>${aguardando.length} clientes</strong>.`, "ok");
    notify();
  }

  return {
    state,
    subscribe,
    notify,
    esc,
    mdSimple,
    horaAgora,
    dataHoje,
    perfilAtual,
    bibliotecaPorId,
    nomePastaCliente,
    podeVerBiblioteca,
    clientesVisiveis,
    resumoChecklist,
    arquivosNa06,
    emAtraso,
    registrarAuditoria,
    toast,
    trocarPerfil,
    cadastrarNovoCliente,
    enviarArquivoCliente,
    classificarArquivoDa06,
    excluirArquivo,
    restaurarDaLixeira,
    digitalizarEscritorio,
    compartilharArquivo,
    dispararLembreteSemanal,
  };
})();
