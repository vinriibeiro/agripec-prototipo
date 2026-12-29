/* ============================================================================
   Agripec Consultoria · Orquestrador Principal, Menu Interativo, Modais e Eventos
   ============================================================================ */
(() => {
  const S = window.AGRIPEC_STATE;
  const D = window.AGRIPEC_DATA;
  const AI = window.AGRIPEC_AI;
  const PUB = window.AGRIPEC_PUBLIC;
  const OPS = window.AGRIPEC_OPS;
  const GOV = window.AGRIPEC_GOV;

  let modalAtual = null;
  let dockMinimizado = false;
  let paginaAnterior = "";

  function abrirModal(m) { modalAtual = m; render(); }
  function fecharModal() { if (!modalAtual) return; modalAtual = null; render(); }

  const icon = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    panel: icon('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>'),
    grid: icon('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    users: icon('<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1m0-15a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 4 5v1"/>'),
    down: icon('<path d="m6 9 6 6 6-6"/>'),
    bell: icon('<path d="M18.4 9a6.4 6.4 0 1 0-12.8 0c0 5-2.6 6-2.6 7.5q0 1 1 1h16q1 0 1-1C21 15 18.4 14 18.4 9ZM10 21q2 1 4 0"/>'),
    check: icon('<path d="m4 12 5 5L20 6"/>'),
    folder: icon('<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    plus: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    close: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  };

  const MENU_CONFIG = [
    { id: "inicio", label: "Visão Geral", secao: "Operação", perfis: ["diretoria", "coordenador", "equipe"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>` },
    { id: "acompanhamento", label: "Acompanhamento", secao: "Operação", perfis: ["diretoria", "coordenador", "equipe"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="11" rx="1"/><rect x="17" y="4" width="4" height="14" rx="1"/></svg>` },
    { id: "documentos", label: "Dossiês e Documentos", secao: "Operação", perfis: ["diretoria", "coordenador", "equipe"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>` },
    { id: "central", label: "Central & Chatbot IA", secao: "Atendimento IA", perfis: ["diretoria", "coordenador", "equipe"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>` },
    { id: "checklists", label: "Checklists por Serviço", secao: "Gestão & BI", perfis: ["diretoria"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>` },
    { id: "automacoes", label: "Automações (Fluxos 1–3)", secao: "Gestão & BI", perfis: ["diretoria", "coordenador"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>` },
    { id: "powerbi", label: "Painel Power BI", secao: "Gestão & BI", perfis: ["diretoria", "coordenador"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>` },
    { id: "seguranca", label: "Segurança & LGPD", secao: "Governança", perfis: ["diretoria"], icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
  ];

  const PAGE_META = {
    acompanhamento: { crumb: "Operação", titulo: "Acompanhamento de processos", sub: "Funil de 7 etapas com filtros por setor, escritório e alerta de processos parados" },
    documentos: { crumb: "Operação", titulo: "Dossiês e documentos", sub: "8 bibliotecas isoladas, 6 subpastas fixas, triagem da pasta 06 e Lixeira de 93 dias" },
    central: { crumb: "Atendimento IA", titulo: "Central de atendimento", sub: "Caixa de entrada omnichannel, FAQ aprovada e transferência IA → Humano com histórico" },
    checklists: { crumb: "Gestão & BI", titulo: "Checklists por serviço", sub: "Altere documentos obrigatórios e responsáveis (Cliente / Vendedor / Agripec) sem código" },
    automacoes: { crumb: "Gestão & BI", titulo: "Automações", sub: "Provisionamento de pastas, avisos de entrega na 06 e lembrete semanal de segunda-feira às 8h" },
    powerbi: { crumb: "Gestão & BI", titulo: "Painel Power BI", sub: "Vinculação via HTML (iframe) com governança LGPD e os 4 visuais estratégicos" },
    seguranca: { crumb: "Governança", titulo: "Segurança e LGPD", sub: "2FA, Botão de Emergência, auditoria em tempo real e checklist de 10 regras obrigatórias" },
  };

  function iniciais(nome) {
    const p = String(nome || "AG").trim().split(/\s+/);
    return (p[0][0] + (p[p.length - 1]?.[0] || "")).toUpperCase();
  }

  const atalhos = {
    inicio: "Início", acompanhamento: "Processos", documentos: "Dossiês", central: "Central",
    checklists: "Checklists", automacoes: "Fluxos", powerbi: "Power BI", seguranca: "Segurança",
  };
  const menuPermitido = () => MENU_CONFIG.filter((m) => m.perfis.includes(S.state.perfilId));

  function botaoModulo(m, lateral = false) {
    const ativo = S.state.pagina === m.id ? 'aria-current="page"' : "";
    return `<button class="${lateral ? "nav-item" : "dock-item"}" data-nav="${m.id}" ${ativo}
      aria-label="${S.esc(m.label)}" data-tip="${S.esc(m.label)}">
      ${m.icone}<span>${S.esc(lateral ? m.label : atalhos[m.id])}</span>
    </button>`;
  }

  function renderLinuxDock() {
    const perfis = [
      { id: "diretoria", label: "Diretoria", icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
      { id: "coordenador", label: "Coordenador", icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>` },
      { id: "equipe", label: "Equipe", icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>` },
      { id: "cliente", label: "Cliente (OTP)", icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>` },
      { id: "site", label: "Site agripec.org", icone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>` },
    ];
    const atual = perfis.find((x) => x.id === S.state.perfilId) || perfis[0];

    const menu = menuPermitido();
    const interno = menu.length > 0;
    return `
      <nav class="linux-dock-wrap" aria-label="Painel central">
        <div class="linux-dock" ${dockMinimizado ? "hidden" : ""}>
          ${interno ? `
            ${menu.map((item) => botaoModulo(item)).join("")}
            <span class="dock-sep"></span>
          ` : ""}
          ${AI.renderAtalho()}
          <button class="dock-item profile-launch" popovertarget="perfis" aria-label="Trocar perfil, atual ${atual.label}" data-tip="Perfil · ${atual.label}">
            ${ICONS.users}<span>Perfis</span>
          </button>
          <button class="dock-mini-btn" data-action="toggle-dock" aria-label="Recolher dock" title="Recolher dock">${ICONS.down}</button>
        </div>
        <button class="dock-pill-reopen" data-action="toggle-dock" aria-label="Expandir dock" ${dockMinimizado ? "" : "hidden"}>
          ${ICONS.grid}
        </button>
      </nav>
      <section id="perfis" class="flyout profiles" popover aria-label="Trocar perfil">
        <h3>Trocar perfil</h3>
        ${perfis.map(pf => `<button class="nav-item" data-perfil="${pf.id}" aria-pressed="${pf.id === atual.id}">
          ${pf.icone}<span>${pf.label}</span>${pf.id === atual.id ? ICONS.check : ""}
        </button>`).join("")}
      </section>
    `;
  }

  function renderTopo(p) {
    const menu = menuPermitido();
    const fila = S.arquivosNa06().filter(x => !x.arquivo.classificado);
    const conversas = S.state.conversas.filter(cv => cv.status === "Aguardando humano" && S.podeVerBiblioteca(cv.setor, p));
    const alertas = S.clientesVisiveis().filter(S.emAtraso);
    const pendencias = fila.length + conversas.length + alertas.length;
    const logo = `<img src="assets/logo-agripec.png" alt=""><span>Agripec<small>Consultoria</small></span>`;
    return `
      <header class="topbar">
        <div class="bar-inner">
          <button class="brand-logo" data-nav="inicio" aria-label="Agripec Consultoria, início">${logo}</button>
          <button class="panel-launch" popovertarget="menu-completo" aria-label="Abrir painel central">
            ${ICONS.panel}<span>Painel central</span>
          </button>
          <button class="search-launch" popovertarget="menu-completo" aria-label="Buscar no menu">
            ${ICONS.search}<span>Buscar no menu</span><kbd>Ctrl K</kbd>
          </button>
          <button class="bell" popovertarget="pendencias" aria-label="Notificações, ${pendencias} pendências">
            ${ICONS.bell}${pendencias ? "<i></i>" : ""}
          </button>
          <button class="account" popovertarget="perfis" aria-label="Trocar perfil de ${S.esc(p.nome)}">
            <span class="avatar">${iniciais(p.nome)}</span>
            <span class="account-info">${S.esc(p.nome.split(" ").slice(0,2).join(" "))}<small>${S.esc(p.cargo.split("·")[0])}</small></span>
            ${ICONS.down}
          </button>
        </div>
      </header>
      <section popover id="pendencias" class="flyout notifications" aria-label="Notificações">
        <h3>Notificações</h3>
        ${fila.length ? `<button class="nav-item" data-action="ver-triagem">${ICONS.folder}Triagem de documentos <b>${fila.length}</b></button>` : ""}
        ${alertas.length ? `<button class="nav-item" data-action="ir-parados-15">Processos em atraso <b>${alertas.length}</b></button>` : ""}
        ${conversas.length ? `<button class="nav-item" data-nav="central">Fila de atendimento <b>${conversas.length}</b></button>` : ""}
        ${pendencias ? "" : "<p>Nenhuma pendência no momento.</p>"}
      </section>
      <aside class="sidebar" id="menu-completo" popover aria-label="Menu completo">
        <div class="brand-logo">${logo}<button popovertarget="menu-completo" aria-label="Fechar menu">${ICONS.close}</button></div>
        <label class="nav-search">${ICONS.search}<input autofocus type="search" id="input-busca-menu" placeholder="Buscar no menu" autocomplete="off"></label>
        <nav aria-label="Módulos">
          ${[...new Set(menu.map(m => m.secao))].map(sec => `
            <section><h3>${S.esc(sec)}</h3>
              ${menu.filter(m => m.secao === sec).map(m => botaoModulo(m, true)).join("")}
            </section>`).join("")}
          <p hidden>Nenhum módulo encontrado.</p>
        </nav>
        <footer><strong>${S.esc(p.nome)}</strong><br>${S.esc(p.nivel)} · 2FA ativo</footer>
      </aside>
    `;
  }

  function renderInternalApp() {
    const p = S.perfilAtual();
    if (!menuPermitido().some(m => m.id === S.state.pagina)) S.state.pagina = "inicio";
    const pag = S.state.pagina;
    const meta = PAGE_META[pag];

    let bodyHtml = "";
    if (pag === "inicio") bodyHtml = OPS.renderInicio();
    else if (pag === "acompanhamento") bodyHtml = OPS.renderAcompanhamento();
    else if (pag === "documentos") bodyHtml = OPS.renderDocumentos();
    else if (pag === "central") bodyHtml = GOV.renderCentralIa();
    else if (pag === "checklists") bodyHtml = GOV.renderChecklists();
    else if (pag === "automacoes") bodyHtml = GOV.renderAutomacoes();
    else if (pag === "powerbi") bodyHtml = GOV.renderPowerBi();
    else if (pag === "seguranca") bodyHtml = GOV.renderSeguranca();

    return `
      ${renderTopo(p)}
      <main class="page-body">
        ${pag === "inicio" ? "" : `
          <div class="page-heading">
            <div><h1>${S.esc(meta.titulo)}</h1><p>${S.esc(meta.sub)}</p></div>
            <button class="btn btn-primary" data-action="modal-novo-cliente">${ICONS.plus} Novo cliente</button>
          </div>`}
        ${bodyHtml}
      </main>
    `;
  }

  function renderModal() {
    if (!modalAtual) return "";
    const { tipo } = modalAtual;
    const closeBtn = `<button type="button" class="modal-close" data-close-modal-btn aria-label="Fechar janela">${ICONS.close}</button>`;

    if (tipo === "novo-cliente") {
      const setores = D.BIBLIOTECAS.filter((b) => b.tipo === "setor" && S.podeVerBiblioteca(b.id));
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Novo cliente</h3>
              ${closeBtn}
            </div>
            <form id="form-modal-novo-cliente">
              <div class="modal-body">
                <div class="callout brand">
                  O cadastro cria a pasta <strong>Nome completo – Município – Ano</strong> com as seis subpastas. O cliente recebe o checklist e o link de acesso, válido por 30 dias.
                </div>
                <div class="grid-2">
                  <div class="field"><label>Nome completo *</label><input class="input" name="nome" required placeholder="Ex.: Carlos Eduardo Rezende"></div>
                  <div class="field"><label>E-mail (recebe link OTP) *</label><input class="input" type="email" name="email" required placeholder="carlos.rezende@gmail.com"></div>
                </div>
                <div class="grid-2">
                  <div class="field"><label>WhatsApp *</label><input class="input" name="whatsapp" required placeholder="(62) 99900-1234"></div>
                  <div class="field"><label>Município e estado *</label><input class="input" name="municipio" required placeholder="Goianésia - GO"></div>
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label>Escritório mais próximo *</label>
                    <select class="select" name="escritorio">
                      ${D.ESCRITORIOS.map((e) => `<option value="${S.esc(e.id)}">${S.esc(e.nome)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label>Serviço / Biblioteca *</label>
                    <select class="select" name="servico">
                      ${setores.map((s) => `<option value="${s.id}">${S.esc(s.nome)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <label style="display:flex;gap:9px;align-items:flex-start;font-size:12.5px;background:var(--surface-2);border:1px solid var(--line);border-radius:8px;padding:10px 12px;cursor:pointer;">
                  <input type="checkbox" name="aceite" checked required style="margin-top:3px;">
                  <span><strong>Aceite LGPD:</strong> "Autorizo a Agripec a guardar meus documentos para a prestação do serviço, conforme a Política de Privacidade."</span>
                </label>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn" data-close-modal-btn>Cancelar</button>
                <button type="submit" class="btn btn-primary">Criar pasta e enviar checklist</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (tipo === "upload-cliente") {
      const c = S.state.clientes.find((x) => x.id === modalAtual.clienteId);
      const itens = S.state.checklists[c.servico] || [];
      const itemSel = itens.find((i) => i.id === modalAtual.ckId);
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Enviar documento para Subpasta 06</h3>
              ${closeBtn}
            </div>
            <form id="form-upload-cliente" data-cliente="${c.id}">
              <div class="modal-body">
                <div class="field">
                  <label>Item do checklist</label>
                  <select class="select" name="checklistId">
                    <option value="">Envio avulso (a equipe classifica)</option>
                    ${itens.map((i) => `<option value="${i.id}" ${i.id === modalAtual.ckId ? "selected" : ""}>${S.esc(i.documento)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label>Selecionar arquivo real do computador/celular (opcional na demo)</label>
                  <input class="input" type="file" name="arquivoReal" id="input-file-real">
                </div>
                <div class="field">
                  <label>Nome do arquivo</label>
                  <input class="input mono" name="nomeArquivo" id="input-nome-sim" value="${S.esc((itemSel ? itemSel.documento.split(" ")[0].toLowerCase() : "documento") + "_enviado_cliente.pdf")}" required>
                </div>
                <div class="callout">Validação automática de integridade (Magic Bytes) e disparo imediato do <strong>Fluxo 2</strong> para a equipe do setor.</div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn" data-close-modal-btn>Cancelar</button>
                <button type="submit" class="btn btn-primary">Enviar para subpasta 06</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (tipo === "triagem") {
      const c = S.state.clientes.find((x) => x.id === modalAtual.clienteId);
      const a = c.arquivos.find((x) => x.id === modalAtual.arqId);
      const itens = S.state.checklists[c.servico] || [];
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Conferir e Copiar da Subpasta 06</h3>
              ${closeBtn}
            </div>
            <form id="form-triagem" data-cliente="${c.id}" data-arq="${a.id}">
              <div class="modal-body">
                <div class="callout brand">
                  <div><strong>Original na 06:</strong> <span class="mono">${S.esc(a.nome)}</span></div>
                  ${a.notaIa ? `<div style="margin-top:4px;"><strong>Sugestão do Copiloto IA:</strong> ${S.esc(a.notaIa)}</div>` : ""}
                </div>
                <div class="field">
                  <label>Subpasta destino (01 a 05)</label>
                  <select class="select" name="subpasta">
                    ${D.SUBPASTAS.filter((sp) => !sp.quarentena).map((sp) => `<option value="${sp.codigo}" ${(a.sugestaoSubpasta || "01") === sp.codigo ? "selected" : ""}>${S.esc(sp.nome)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label>Nome oficial padronizado (Documento – Nome do cliente – Data)</label>
                  <input class="input mono" name="nomePadrao" value="${S.esc(a.sugestaoNome || `Documento – ${c.nome} – ${S.dataHoje()}.pdf`)}" required>
                </div>
                <div class="field">
                  <label>Marcar item como conferido no checklist</label>
                  <select class="select" name="checklistId">
                    <option value="">Não vincular a item específico</option>
                    ${itens.map((i) => `<option value="${i.id}" ${i.id === a.sugestaoChecklistId ? "selected" : ""}>${S.esc(i.documento)}</option>`).join("")}
                  </select>
                </div>
                <div style="font-size:12px;color:var(--ink-3);">O arquivo é <strong>copiado</strong> para a pasta oficial (compatível com <em>Colaborar sem excluir</em>); a limpeza da subpasta 06 é feita periodicamente pela coordenação.</div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn" data-close-modal-btn>Cancelar</button>
                <button type="submit" class="btn btn-primary">Confirmar e copiar para pasta oficial</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (tipo === "digitalizar") {
      const c = S.state.clientes.find((x) => x.id === modalAtual.clienteId);
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Digitalizar Documento Físico no Escritório</h3>
              ${closeBtn}
            </div>
            <form id="form-digitalizar" data-cliente="${c.id}">
              <div class="modal-body">
                <div class="callout">Documentos entregues em papel no balcão são escaneados em PDF e salvos diretamente nas subpastas <strong>01 a 05</strong> no padrão oficial.</div>
                <div class="grid-2">
                  <div class="field">
                    <label>Escritório de origem</label>
                    <select class="select" name="escritorio">
                      ${D.ESCRITORIOS.map((e) => `<option value="${S.esc(e.id)}" ${e.id === c.escritorio ? "selected" : ""}>${S.esc(e.nome)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label>Subpasta destino (01 a 05)</label>
                    <select class="select" name="subpasta">
                      ${D.SUBPASTAS.filter((sp) => !sp.quarentena).map((sp) => `<option value="${sp.codigo}">${S.esc(sp.nome)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="field">
                  <label>Tipo do documento</label>
                  <input class="input" name="tipoDoc" required placeholder="Ex.: RG, Matrícula, CCIR" value="RG e CPF">
                </div>
                <div class="callout brand mono">Padrão final: [Tipo] – ${S.esc(c.nome)} – ${S.dataHoje()}.pdf</div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn" data-close-modal-btn>Cancelar</button>
                <button type="submit" class="btn btn-primary">Salvar PDF digitalizado</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (tipo === "compartilhar") {
      const c = S.state.clientes.find((x) => x.id === modalAtual.clienteId);
      const a = c.arquivos.find((x) => x.id === modalAtual.arqId);
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Compartilhar Documento com Cliente (LGPD)</h3>
              ${closeBtn}
            </div>
            <form id="form-compartilhar" data-cliente="${c.id}" data-arq="${a.id}">
              <div class="modal-body">
                <div style="font-weight:700;">${S.esc(a.nome)}</div>
                <div class="callout warn">Link padrão: <strong>Pessoas específicas</strong> (nunca "Qualquer pessoa"). Expira automaticamente em <strong>30 dias</strong> e exige código OTP no e-mail informado.</div>
                <div class="field">
                  <label>E-mail nominal autorizado *</label>
                  <input class="input" type="email" name="email" value="${S.esc(c.email)}" required>
                </div>
                <label style="display:flex;gap:9px;align-items:center;font-size:13px;font-weight:600;background:var(--surface-2);padding:10px 12px;border:1px solid var(--line);border-radius:8px;cursor:pointer;">
                  <input type="checkbox" name="bloquearDownload" checked>
                  <span>Bloquear download (somente visualização protegida no navegador)</span>
                </label>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn" data-close-modal-btn>Cancelar</button>
                <button type="submit" class="btn btn-primary">Gerar link nominal (30 dias)</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (tipo === "versoes") {
      const c = S.state.clientes.find((x) => x.id === modalAtual.clienteId);
      const a = c.arquivos.find((x) => x.id === modalAtual.arqId);
      const hist = a.historico || [{ v: a.versao || 1, data: a.data, autor: a.enviadoPor, obs: "Versão registrada no dossiê" }];
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Histórico de Versões</h3>
              ${closeBtn}
            </div>
            <div class="modal-body">
              <div style="font-weight:700;">${S.esc(a.nome)}</div>
              <div class="stack" style="gap:8px;">
                ${hist.slice().reverse().map((h) => `
                  <div style="border:1px solid var(--line);border-radius:9px;padding:11px 13px;background:var(--surface-2);">
                    <div style="display:flex;justify-content:space-between;">
                      <span class="badge badge-brand">Versão ${h.v}</span>
                      <span class="mono" style="font-size:11.5px;color:var(--ink-3);">${S.esc(h.data)}</span>
                    </div>
                    <div style="font-size:13px;margin-top:5px;"><strong>${S.esc(h.autor)}:</strong> ${S.esc(h.obs)}</div>
                  </div>
                `).join("")}
              </div>
            </div>
            <div class="modal-foot"><button type="button" class="btn btn-primary" data-close-modal-btn>Fechar</button></div>
          </div>
        </div>
      `;
    }

    if (tipo === "doc-protegido") {
      const c = S.state.clientes.find((x) => x.id === modalAtual.clienteId);
      const a = c.arquivos.find((x) => x.id === modalAtual.arqId);
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" style="width:680px;" role="dialog" aria-modal="true">
            <div class="modal-head" style="background:var(--brand-deep);color:#FFF;">
              <div>
                <h3 style="color:#FFF;">Visualizador Protegido · Agripec</h3>
                <div style="font-size:11.5px;color:#CBE0D4;">${S.esc(a.nome)} · ${a.compartilhado?.bloquearDownload ? "Download bloqueado" : "Exibição autorizada"}</div>
              </div>
              <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.12);color:#FFF;border-color:rgba(255,255,255,0.2);" data-close-modal-btn>Fechar</button>
            </div>
            <div class="modal-body" style="background:#EAE6DC;">
              <div style="background:#FFF;border:1px solid var(--line-2);border-radius:9px;padding:28px;position:relative;overflow:hidden;min-height:260px;">
                <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;transform:rotate(-20deg);font-size:22px;font-weight:800;color:rgba(31,77,58,0.08);text-align:center;">
                  AGRIPEC CONSULTORIA · USO RESTRITO<br>${S.esc(c.email)}
                </div>
                <div style="display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:16px;">
                  <img src="assets/logo-agripec.png" alt="Agripec" style="width:38px;height:38px;">
                  <div>
                    <div style="font-weight:800;font-family:var(--font-display);">Agripec Consultoria</div>
                    <div style="font-size:11.5px;color:var(--ink-3);">Documento oficial vinculado ao processo de ${S.esc(c.nome)}</div>
                  </div>
                </div>
                <p style="font-size:13.5px;color:var(--ink-2);">Prévia protegida em modo <strong>${a.compartilhado?.permissao || "Pode exibir"}</strong>. Acesso autenticado por código OTP para <strong>${S.esc(c.email)}</strong> com validade até <strong>${S.esc(a.compartilhado?.expiraEm || "30 dias")}</strong> e registrado no log de auditoria LGPD.</p>
              </div>
            </div>
            <div class="modal-foot">
              ${a.compartilhado?.bloquearDownload ? `<span class="badge badge-warn">Download desabilitado pela Agripec</span>` : `<button type="button" class="btn" onclick="alert('Download auditado registrado no log LGPD.')">Baixar PDF</button>`}
              <button type="button" class="btn btn-primary" data-close-modal-btn>Fechar</button>
            </div>
          </div>
        </div>
      `;
    }

    if (tipo === "novo-item-ck") {
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Adicionar Documento ao Checklist (${S.esc(S.bibliotecaPorId(modalAtual.servico)?.nome)})</h3>
              ${closeBtn}
            </div>
            <form id="form-novo-item-ck" data-servico="${modalAtual.servico}">
              <div class="modal-body">
                <div class="field"><label>Nome do documento *</label><input class="input" name="documento" required placeholder="Ex.: Certidão negativa ambiental estadual"></div>
                <div class="grid-3">
                  <div class="field"><label>Grupo</label><input class="input" name="grupo" value="Geral"></div>
                  <div class="field">
                    <label>Quem fornece</label>
                    <select class="select" name="quemFornece"><option>Cliente</option><option>Vendedor</option><option>Agripec</option></select>
                  </div>
                  <div class="field">
                    <label>Subpasta destino</label>
                    <select class="select" name="subpasta">
                      ${D.SUBPASTAS.filter((sp) => !sp.quarentena).map((sp) => `<option value="${sp.codigo}">${sp.codigo}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <label style="display:flex;gap:8px;align-items:center;font-size:13px;"><input type="checkbox" name="obrigatorio" checked> Documento obrigatório</label>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn" data-close-modal-btn>Cancelar</button>
                <button type="submit" class="btn btn-primary">Salvar no checklist</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (tipo === "nova-faq") {
      return `
        <div class="modal-backdrop" data-modal-backdrop>
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head">
              <h3>Adicionar Conhecimento à FAQ da IA</h3>
              ${closeBtn}
            </div>
            <form id="form-nova-faq">
              <div class="modal-body">
                <div class="field"><label>Categoria</label><input class="input" name="categoria" value="Crédito Rural" required></div>
                <div class="field"><label>Pergunta / Tópico *</label><input class="input" name="pergunta" required placeholder="Ex.: Qual o prazo do custeio pecuário?"></div>
                <div class="field"><label>Resposta aprovada pela diretoria *</label><textarea class="textarea" name="resposta" rows="4" required placeholder="Escreva a orientação oficial que o Chatbot IA deverá usar..."></textarea></div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn" data-close-modal-btn>Cancelar</button>
                <button type="submit" class="btn btn-primary">Publicar na base da IA</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    return "";
  }

  function render() {
    const root = document.getElementById("app-root");
    if (!root) return;
    let content = "";
    if (S.state.perfilId === "site") content = PUB.renderSitePublico();
    else if (S.state.perfilId === "cliente") content = PUB.renderPortalCliente();
    else content = renderInternalApp();

    const banner = `
      ${S.state.emergencia.linksTravados ? `
        <div class="emergency-banner">
          <span>MODO DE EMERGÊNCIA ATIVO: Links externos de clientes, uploads na subpasta 06 e novos compartilhamentos estão bloqueados.</span>
          ${S.perfilAtual().podeConfigurar ? `<button class="btn btn-sm" data-action="toggle-trava-links">Desativar bloqueio</button>` : ""}
        </div>
      ` : ""}
    `;
    root.innerHTML = banner + content + renderLinuxDock() + AI.renderWidget() + renderModal();
    const pagina = [S.state.perfilId, S.state.pagina, S.state.siteSecao].join("/");
    if (pagina !== paginaAnterior) window.scrollTo(0, 0);
    paginaAnterior = pagina;
    if (modalAtual) {
      const titulo = root.querySelector(".modal h3");
      titulo.id = "titulo-modal";
      root.querySelector(".modal").setAttribute("aria-labelledby", titulo.id);
      for (const el of root.children) el.inert = !el.matches(".modal-backdrop");
      root.querySelector(".modal [data-close-modal-btn]")?.focus({preventScroll:true});
    }
  }

  function filtrarMenu(input) {
    const normalizar = txt => txt.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const termo = normalizar(input.value.trim());
    const menu = input.closest(".sidebar");
    for (const secao of menu.querySelectorAll("section")) {
      for (const btn of secao.querySelectorAll("[data-nav]")) {
        btn.hidden = !normalizar([btn.textContent, atalhos[btn.dataset.nav], secao.querySelector("h3").textContent].join(" ")).includes(termo);
      }
      secao.hidden = !secao.querySelector("button:not([hidden])");
    }
    menu.querySelector("p").hidden = Boolean(menu.querySelector("section:not([hidden])"));
  }

  document.addEventListener("beforetoggle", ev => {
    if (ev.newState !== "open") return;
    if (ev.target.id === "menu-completo") {
      const input = document.getElementById("input-busca-menu");
      input.value = "";
      filtrarMenu(input);
    }
    if (ev.target.id === "perfis") {
      const origem = ev.source || document.activeElement;
      ev.target.classList.toggle("from-header", origem.matches(".account"));
    }
  }, true);

  document.addEventListener("keydown", ev => {
    if (document.querySelector(":popover-open")) {
      if (ev.key === "Enter" && ev.target.id === "input-busca-menu")
        document.querySelector(".sidebar [data-nav]:not([hidden])")?.click();
      if (ev.key === "[" && ev.target.id === "input-busca-menu") {
        ev.preventDefault();
        document.getElementById("menu-completo").hidePopover();
      }
      return;
    }
    if (ev.key === "Escape") {
      if (modalAtual) fecharModal();
      else if (S.state.aiAberto) { S.state.aiAberto = false; S.notify(); }
    } else if (!modalAtual && ((ev.key === "[" && !ev.target.matches("input,textarea,select")) ||
        (ev.key.toLowerCase() === "k" && (ev.ctrlKey || ev.metaKey)))) {
      const menu = document.getElementById("menu-completo");
      if (menu) { ev.preventDefault(); menu.showPopover(); }
    }
  });

  function filtrarProcessos(atrasados, escritorio = S.state.escritorioHome) {
    S.state.filtros = { setor: "", escritorio, situacao: "", busca: "", apenasParados15: atrasados };
  }

  /* ---- Event Delegation (Clean, zero blocked close buttons!) ---- */
  document.addEventListener("click", (ev) => {
    const t = ev.target;

    // Close modal cleanly via close button OR clicking directly on backdrop
    if (t.closest("[data-close-modal-btn]") || (t.hasAttribute && t.hasAttribute("data-modal-backdrop"))) {
      fecharModal();
      return;
    }

    const perfBtn = t.closest("[data-perfil]");
    if (perfBtn) {
      modalAtual = null;
      S.trocarPerfil(perfBtn.dataset.perfil);
      return;
    }

    const navBtn = t.closest("[data-nav]");
    if (navBtn) {
      const pagina = navBtn.dataset.nav;
      if (!menuPermitido().some(m => m.id === pagina)) return;
      if (pagina === "acompanhamento" && navBtn.matches(".metric-card")) filtrarProcessos(false);
      if (pagina === "central" && !navBtn.closest("nav")) {
        S.state.inboxTab = "caixa";
        const fila = S.state.conversas.find(cv => cv.status === "Aguardando humano" && S.podeVerBiblioteca(cv.setor) &&
          (!navBtn.matches(".metric-card") || !S.state.escritorioHome || cv.escritorio === S.state.escritorioHome));
        if (fila) S.state.conversaAtivaId = fila.id;
      }
      S.state.aiAberto = false;
      S.state.pagina = pagina;
      S.notify();
      return;
    }

    if (t.closest("#btn-toggle-ai")) { S.state.aiAberto = !S.state.aiAberto; S.notify(); return; }
    if (t.closest("#btn-close-ai")) { S.state.aiAberto = false; S.notify(); return; }

    const chip = t.closest("[data-ai-chip]");
    if (chip) { AI.enviarPergunta(chip.dataset.aiChip); return; }

    const actEl = t.closest("[data-action]");
    if (!actEl) return;
    const act = actEl.dataset.action;

    if (act === "toggle-dock") {
      dockMinimizado = !dockMinimizado;
      document.querySelector(".linux-dock").hidden = dockMinimizado;
      document.querySelector(".dock-pill-reopen").hidden = !dockMinimizado;
      document.querySelector(dockMinimizado ? ".dock-pill-reopen" : ".dock-mini-btn").focus({preventScroll:true});
    } else if (act === "ver-triagem") {
      if (actEl.closest(".notifications")) S.state.escritorioHome = "";
      S.state.pagina = "inicio";
      S.notify();
      document.getElementById("triagem")?.scrollIntoView({block:"start"});
    }
    else if (act === "home-escritorio") { S.state.escritorioHome = actEl.dataset.esc; S.notify(); }
    else if (act === "ir-parados-15") {
      filtrarProcessos(true, actEl.closest(".notifications") ? "" : S.state.escritorioHome);
      S.state.modoAcompanhamento = "tabela";
      S.state.pagina = "acompanhamento";
      S.notify();
    } else if (act === "abrir-ai-widget") { S.state.aiAberto = true; S.notify(); }
    else if (act === "perguntar-ai") { S.state.aiAberto = true; AI.enviarPergunta(actEl.dataset.pergunta); }
    else if (act === "site-ir-cadastro") {
      S.state.siteSecao = "cadastro";
      S.notify();
      if (actEl.dataset.servico) {
        const sel = document.getElementById("site-cad-servico");
        if (sel) sel.value = actEl.dataset.servico;
      }
    } else if (act === "site-voltar-vitrine") { S.state.siteSecao = "vitrine"; S.notify(); }
    else if (act === "entrar-area-equipe") S.trocarPerfil("diretoria");
    else if (act === "abrir-portal-cliente-demo" || act === "ir-portal-cliente-teste") S.trocarPerfil("cliente");
    else if (act === "simular-tela-otp") { S.state.clienteOtpValidado = false; S.notify(); }
    else if (act === "validar-otp-cliente") {
      S.state.clienteOtpValidado = true;
      S.registrarAuditoria("Login externo validado (OTP)", S.perfilAtual().nome, "Código de 6 dígitos confirmado");
      S.toast("Código OTP validado com sucesso!", "ok");
      S.notify();
    } else if (act === "modo-acomp") { S.state.modoAcompanhamento = actEl.dataset.modo; S.notify(); }
    else if (act === "abrir-dossie") {
      const c = S.state.clientes.find((x) => x.id === actEl.dataset.cliente);
      if (c) {
        S.state.clienteSelecionadoId = c.id;
        S.state.bibliotecaAtiva = c.servico;
        S.state.pagina = "documentos";
        S.state.subpastaAtiva = c.arquivos.some((a) => a.subpasta === "06" && !a.classificado) ? "06" : "01";
        S.notify();
      }
    } else if (act === "sel-biblioteca") {
      S.state.bibliotecaAtiva = actEl.dataset.bib;
      const daBib = S.state.clientes.filter((c) => c.servico === actEl.dataset.bib);
      if (daBib.length) S.state.clienteSelecionadoId = daBib[0].id;
      S.notify();
    } else if (act === "sel-subpasta") { S.state.subpastaAtiva = actEl.dataset.sub; S.notify(); }
    else if (act === "modal-novo-cliente") abrirModal({ tipo: "novo-cliente" });
    else if (act === "modal-upload-cliente") abrirModal({ tipo: "upload-cliente", clienteId: actEl.dataset.cliente, ckId: actEl.dataset.ck });
    else if (act === "modal-triagem") abrirModal({ tipo: "triagem", clienteId: actEl.dataset.cliente, arqId: actEl.dataset.arq });
    else if (act === "modal-digitalizar") abrirModal({ tipo: "digitalizar", clienteId: actEl.dataset.cliente });
    else if (act === "modal-compartilhar") {
      if (!S.perfilAtual().podeCompartilhar) {
        S.toast("<strong>Ação bloqueada:</strong> somente Coordenação e Diretoria podem compartilhar arquivos externamente.", "danger");
        return;
      }
      abrirModal({ tipo: "compartilhar", clienteId: actEl.dataset.cliente, arqId: actEl.dataset.arq });
    } else if (act === "modal-versoes") abrirModal({ tipo: "versoes", clienteId: actEl.dataset.cliente, arqId: actEl.dataset.arq });
    else if (act === "ver-doc-protegido") {
      S.registrarAuditoria("Visualização de documento compartilhado", actEl.dataset.arq, "Modo somente exibição");
      abrirModal({ tipo: "doc-protegido", clienteId: actEl.dataset.cliente, arqId: actEl.dataset.arq });
    } else if (act === "excluir-arquivo") S.excluirArquivo(actEl.dataset.cliente, actEl.dataset.arq);
    else if (act === "restaurar-lixeira") S.restaurarDaLixeira(actEl.dataset.id);
    else if (act === "inbox-tab") { S.state.inboxTab = actEl.dataset.tab; S.notify(); }
    else if (act === "sel-conversa") {
      S.state.conversaAtivaId = actEl.dataset.id;
      const cv = S.state.conversas.find((x) => x.id === actEl.dataset.id);
      if (cv) cv.naoLidas = 0;
      S.notify();
    } else if (act === "assumir-conversa") {
      const cv = S.state.conversas.find((x) => x.id === actEl.dataset.id);
      if (cv) {
        cv.status = "Em atendimento";
        cv.atendente = S.perfilAtual().nome;
        cv.naoLidas = 0;
        cv.mensagens.push({ de: "sistema", hora: S.horaAgora(), texto: `${S.perfilAtual().nome} assumiu a conversa (histórico do Chatbot IA preservado).` });
        S.registrarAuditoria("Central IA · Assumiu conversa", cv.clienteNome, S.perfilAtual().nome);
        S.notify();
      }
    } else if (act === "usar-rapida") {
      const inp = document.getElementById("input-inbox-msg");
      if (inp) { inp.value = actEl.dataset.texto; inp.focus(); }
    } else if (act === "salvar-nota-interna") {
      const inp = document.getElementById("input-inbox-msg");
      const cv = S.state.conversas.find((x) => x.id === actEl.dataset.id);
      if (inp && inp.value.trim() && cv) {
        cv.notasInternas.push({ autor: S.perfilAtual().nome, data: `Hoje ${S.horaAgora()}`, texto: inp.value.trim() });
        inp.value = "";
        S.toast("Nota interna salva (invisível ao cliente).", "info");
        S.notify();
      }
    } else if (act === "toggle-faq") {
      const f = S.state.faqIa.find((x) => x.id === actEl.dataset.id);
      if (f) { f.ativa = !f.ativa; S.notify(); }
    } else if (act === "modal-nova-faq") abrirModal({ tipo: "nova-faq" });
    else if (act === "sel-ck-setor") { S.state.checklistSetorAtivo = actEl.dataset.servico; S.notify(); }
    else if (act === "modal-novo-item-ck") abrirModal({ tipo: "novo-item-ck", servico: actEl.dataset.servico });
    else if (act === "toggle-obrig-ck") {
      const it = (S.state.checklists[actEl.dataset.servico] || []).find((x) => x.id === actEl.dataset.id);
      if (it) { it.obrigatorio = !it.obrigatorio; S.notify(); }
    } else if (act === "remover-item-ck") {
      const arr = S.state.checklists[actEl.dataset.servico] || [];
      S.state.checklists[actEl.dataset.servico] = arr.filter((x) => x.id !== actEl.dataset.id);
      S.toast("Item removido do checklist padrão.", "info");
      S.notify();
    } else if (act === "disparar-fluxo-3") S.dispararLembreteSemanal();
    else if (act === "pbi-modo") { S.state.pbiModo = actEl.dataset.modo; S.notify(); }
    else if (act === "toggle-trava-links") {
      S.state.emergencia.linksTravados = !S.state.emergencia.linksTravados;
      S.registrarAuditoria("Botão de Emergência", S.state.emergencia.linksTravados ? "Links externos e uploads TRAVADOS" : "Links externos REATIVADOS", "Ação da Diretoria");
      S.toast(S.state.emergencia.linksTravados ? "Links externos e uploads bloqueados imediatamente!" : "Operação externa reativada.", S.state.emergencia.linksTravados ? "danger" : "ok");
      S.notify();
    } else if (act === "encerrar-sessoes") {
      S.state.emergencia.sessoesEncerradasEm = `${S.dataHoje()} ${S.horaAgora()}`;
      S.registrarAuditoria("Botão de Emergência", "Todas as sessões encerradas (token_versao + 1)", "Reautenticação 2FA exigida para toda a equipe");
      S.toast("Todas as sessões ativas foram invalidadas (token_versao + 1).", "danger");
      S.notify();
    }
  });

  document.addEventListener("change", (ev) => {
    const t = ev.target;
    if (t.id === "flt-setor") { S.state.filtros.setor = t.value; S.notify(); }
    else if (t.id === "flt-escritorio") { S.state.filtros.escritorio = t.value; S.notify(); }
    else if (t.id === "flt-parados") { S.state.filtros.apenasParados15 = t.checked; S.notify(); }
    else if (t.id === "sel-cliente-dossie") { S.state.clienteSelecionadoId = t.value; S.notify(); }
    else if (t.id === "sel-status-dossie") {
      const c = S.state.clientes.find((x) => x.id === S.state.clienteSelecionadoId);
      if (c) {
        c.situacao = t.value;
        S.registrarAuditoria("Alteração de situação no funil", c.nome, `Nova situação: ${t.value}`);
        S.toast(`Situação atualizada para <strong>${S.esc(t.value)}</strong>.`, "ok");
        S.notify();
      }
    } else if (t.id === "pbi-flt-esc") { S.state.pbiFiltroEscritorio = t.value; S.notify(); }
    else if (t.id === "pbi-flt-set") { S.state.pbiFiltroSetor = t.value; S.notify(); }
    else if (t.id === "input-file-real" && t.files && t.files[0]) {
      const sim = document.getElementById("input-nome-sim");
      if (sim) sim.value = t.files[0].name;
    } else if (t.dataset.action === "toggle-ck") {
      const c = S.state.clientes.find((x) => x.id === t.dataset.cliente);
      if (c) {
        c.checklistStatus[t.dataset.ck] = t.checked ? "conferido" : "pendente";
        S.registrarAuditoria("Conferência de checklist", c.nome, `${t.dataset.ck} → ${t.checked ? "conferido" : "pendente"}`);
        S.notify();
      }
    }
  });

  document.addEventListener("input", (ev) => {
    if (ev.target.id === "flt-busca") {
      S.state.filtros.busca = ev.target.value;
      S.notify();
      const el = document.getElementById("flt-busca");
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    } else if (ev.target.id === "input-busca-menu") {
      filtrarMenu(ev.target);
    }
  });

  document.addEventListener("submit", (ev) => {
    const f = ev.target;
    if (f.id === "form-ai-chat") {
      ev.preventDefault();
      const inp = document.getElementById("input-ai-msg");
      if (inp && inp.value.trim()) {
        AI.enviarPergunta(inp.value);
        const inp2 = document.getElementById("input-ai-msg");
        if (inp2) inp2.focus();
      }
    } else if (f.id === "form-site-cadastro" || f.id === "form-modal-novo-cliente") {
      ev.preventDefault();
      const fd = new FormData(f);
      const novo = S.cadastrarNovoCliente({
        nome: fd.get("nome"),
        email: fd.get("email"),
        whatsapp: fd.get("whatsapp"),
        municipio: fd.get("municipio"),
        escritorio: fd.get("escritorio"),
        servico: fd.get("servico"),
        aceite: fd.get("aceite"),
      });
      fecharModal();
      if (f.id === "form-site-cadastro") {
        S.state.clienteSelecionadoId = novo.id;
        S.state.perfilId = "cliente";
        S.state.clienteOtpValidado = true;
        S.notify();
      } else {
        S.state.clienteSelecionadoId = novo.id;
        S.state.bibliotecaAtiva = novo.servico;
        S.state.pagina = "documentos";
        S.notify();
      }
    } else if (f.id === "form-upload-cliente") {
      ev.preventDefault();
      const fd = new FormData(f);
      S.enviarArquivoCliente(f.dataset.cliente, fd.get("nomeArquivo"), fd.get("checklistId"));
      fecharModal();
    } else if (f.id === "form-triagem") {
      ev.preventDefault();
      const fd = new FormData(f);
      S.classificarArquivoDa06(f.dataset.cliente, f.dataset.arq, fd.get("subpasta"), fd.get("nomePadrao"), fd.get("checklistId"));
      fecharModal();
    } else if (f.id === "form-digitalizar") {
      ev.preventDefault();
      const fd = new FormData(f);
      S.digitalizarEscritorio(f.dataset.cliente, fd.get("subpasta"), fd.get("tipoDoc"), fd.get("escritorio"));
      fecharModal();
    } else if (f.id === "form-compartilhar") {
      ev.preventDefault();
      const fd = new FormData(f);
      S.compartilharArquivo(f.dataset.cliente, f.dataset.arq, fd.get("email"), !!fd.get("bloquearDownload"));
      fecharModal();
    } else if (f.id === "form-inbox-resp") {
      ev.preventDefault();
      const inp = document.getElementById("input-inbox-msg");
      const cv = S.state.conversas.find((x) => x.id === f.dataset.id);
      if (inp && inp.value.trim() && cv) {
        cv.status = "Em atendimento";
        cv.atendente = S.perfilAtual().nome;
        cv.mensagens.push({ de: "equipe", autor: S.perfilAtual().nome, hora: S.horaAgora(), texto: inp.value.trim() });
        cv.ultimaAtividade = "Agora · " + S.horaAgora();
        S.notify();
      }
    } else if (f.id === "form-pbi-url") {
      ev.preventDefault();
      const inp = document.getElementById("input-pbi-url");
      S.state.pbiUrl = (inp ? inp.value : "").trim();
      S.notify();
    } else if (f.id === "form-novo-item-ck") {
      ev.preventDefault();
      const fd = new FormData(f);
      const serv = f.dataset.servico;
      S.state.checklists[serv] = S.state.checklists[serv] || [];
      S.state.checklists[serv].push({
        id: "ck-" + Date.now(),
        grupo: fd.get("grupo") || "Geral",
        documento: fd.get("documento"),
        quemFornece: fd.get("quemFornece"),
        obrigatorio: !!fd.get("obrigatorio"),
        subpasta: fd.get("subpasta"),
      });
      S.toast("Novo documento adicionado ao checklist!", "ok");
      fecharModal();
    } else if (f.id === "form-nova-faq") {
      ev.preventDefault();
      const fd = new FormData(f);
      S.state.faqIa.unshift({
        id: "faq-" + Date.now(),
        categoria: fd.get("categoria"),
        pergunta: fd.get("pergunta"),
        resposta: fd.get("resposta"),
        ativa: true,
      });
      S.toast("Conhecimento publicado na base da IA!", "ok");
      fecharModal();
    }
  });

  // Os links da apresentação abrem somente telas de demonstração já disponíveis.
  const tela = new URLSearchParams(location.search).get("tela");
  if (tela === "cliente" || tela === "site") S.trocarPerfil(tela);
  else if (menuPermitido().some(item => item.id === tela)) S.state.pagina = tela;
  else if (tela === "triagem") {
    const envio = S.arquivosNa06().find(item => !item.arquivo.classificado);
    if (envio) modalAtual = { tipo: "triagem", clienteId: envio.cliente.id, arqId: envio.arquivo.id };
  }

  S.subscribe(render);
  render();
})();
