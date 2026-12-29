/* ============================================================================
   Agripec · Telas Operacionais Internas (Layout Executivo)
   1. Visão Geral (Hero com filtro de escritório, KPIs clicáveis, Triagem 06)
   2. Acompanhamento (Funil 7 estágios · Kanban & Tabela)
   3. Dossiês e Documentos (8 Bibliotecas, 6 Subpastas, Triagem 06, Lixeira 93d)
   ============================================================================ */
window.AGRIPEC_OPS = (() => {
  const S = window.AGRIPEC_STATE;
  const D = window.AGRIPEC_DATA;

  const I = {
    users: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    inbox: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
    clock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    chat: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    folder: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
    lock: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    trash: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`,
    camera: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    share: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    spark: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>`,
    check: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    file: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    building: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  };

  function badgeSituacao(sit) {
    const cfg = D.SITUACOES.find((x) => x.id === sit) || { cor: "#4A5F55", bg: "#EFEFEF" };
    return `<span class="badge" style="background:${cfg.bg};color:${cfg.cor};border-color:${cfg.cor}33;"><span class="dot"></span>${S.esc(sit)}</span>`;
  }

  function fileExt(nome) {
    const ext = (String(nome || "").split(".").pop() || "PDF").toUpperCase().slice(0, 4);
    const cls = ext === "JPG" || ext === "JPEG" || ext === "PNG" ? "jpg" : ext === "KML" ? "kml" : "";
    return `<span class="file-chip ${cls}">${S.esc(ext)}</span>`;
  }

  /* ---- 1. VISÃO GERAL EXECUTIVA ---- */
  function renderInicio() {
    const p = S.perfilAtual();
    const escAtivo = S.state.escritorioHome || "";
    const todosVis = S.clientesVisiveis();
    const vis = escAtivo ? todosVis.filter((c) => c.escritorio === escAtivo) : todosVis;

    const aguardando = vis.filter((c) => c.situacao === "Aguardando documentos");
    const parados15 = vis.filter(S.emAtraso);
    const fila06 = S.arquivosNa06(vis).filter((x) => !x.arquivo.classificado);
    const convHumano = S.state.conversas.filter(
      (cv) => cv.status === "Aguardando humano" && S.podeVerBiblioteca(cv.setor, p) && (!escAtivo || cv.escritorio === escAtivo)
    );
    const data = new Date(S.dataHoje() + "T12:00:00").toLocaleDateString("pt-BR", { dateStyle: "full" });
    const seta = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>`;
    const indicador = (classe, icone, titulo, valor, detalhe, destino) => `
      <button class="metric-card ${classe}" ${destino}>
        <span class="metric-head"><span>${icone}</span>${titulo}${seta}</span>
        <span class="metric-val">${valor}</span>
        <span class="metric-foot">${detalhe}</span>
      </button>`;
    return `
      <div class="overview-header">
        <div>
          <h1>Visão geral</h1>
          <time datetime="${S.dataHoje()}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18"/>
            </svg>
            ${data[0].toUpperCase() + data.slice(1)}
          </time>
        </div>
        <div class="segmented" role="group" aria-label="Filtrar por escritório">
          ${["", ...D.ESCRITORIOS.map(e => e.id)].map(id => `
            <button class="seg-btn" aria-pressed="${escAtivo === id}" data-action="home-escritorio" data-esc="${S.esc(id)}">
              ${S.esc(id || "Todos os escritórios")}
            </button>`).join("")}
        </div>
        <button class="btn btn-primary" data-action="modal-novo-cliente">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>
          Novo cliente
        </button>
      </div>
      <section class="metric-grid" aria-label="Indicadores principais">
        ${indicador("processes", I.users, "Total de processos", vis.length, `${aguardando.length} aguardando documentos`, 'data-nav="acompanhamento"')}
        ${indicador("incoming", I.inbox, "Para triagem", fila06.length, "Arquivos enviados por clientes", 'data-action="ver-triagem"')}
        ${indicador("late", I.clock, "Processos parados", parados15.length, "Há mais de 15 dias", 'data-action="ir-parados-15"')}
        ${indicador("support", I.chat, "Fila de atendimento", convHumano.length, "Aguardando atendimento humano", 'data-nav="central"')}
      </section>
      <div class="overview-grid">
        <section class="card" id="triagem">
          <div class="card-head">
            <h3>Triagem de documentos <span class="total">${fila06.length}</span></h3>
            <button class="text-link" data-nav="documentos">Ver dossiês ${seta}</button>
          </div>
          ${fila06.length ? fila06.map(({cliente, arquivo}) => {
            const ext = arquivo.nome.split(".").pop().toUpperCase().slice(0,4);
            const classe = ["JPG","JPEG","PNG"].includes(ext) ? "jpg" : ext === "KML" ? "kml" : "pdf";
            const setor = S.bibliotecaPorId(cliente.servico);
            return `
              <div class="document-row">
                <span class="file-tag ${classe}">${S.esc(ext)}</span>
                <div class="file-info">
                  <button data-action="abrir-dossie" data-cliente="${cliente.id}" title="Abrir dossiê">${S.esc(cliente.nome)}</button>
                  <small class="mono" title="${S.esc(arquivo.nome)} · ${S.esc(arquivo.tamanho)} · ${S.esc(arquivo.data)}">${S.esc(arquivo.nome)}</small>
                </div>
                <div class="office-info">${S.esc(setor.nome)}<small>${S.esc(cliente.escritorio)}</small></div>
                <button class="btn review" data-action="modal-triagem" data-cliente="${cliente.id}" data-arq="${arquivo.id}">Conferir
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
                </button>
              </div>`;
          }).join("") : '<p class="card-pad">Todos os arquivos recebidos já foram conferidos.</p>'}
        </section>
        <section class="card overdue">
          <div class="card-head">
            <h3>Processos em alerta</h3>
            <button class="text-link" data-action="ir-parados-15">Ver todos ${seta}</button>
          </div>
          ${parados15.length ? parados15.sort((a,b) => b.diasParado-a.diasParado).map(c => {
            const resumo = S.resumoChecklist(c);
            return `
            <button class="alert-row" data-action="abrir-dossie" data-cliente="${c.id}">
              <span class="avatar">${S.esc(c.nome.split(" ").map(n => n[0]).slice(0,2).join(""))}</span>
              <span>
                ${S.esc(c.nome)}
                <small>${S.esc(S.bibliotecaPorId(c.servico)?.nome)} · ${S.esc(c.escritorio)}</small>
                <span class="alert-progress">
                  <span class="progress-track"><span class="progress-fill" style="width:${resumo.pct}%"></span></span>
                  ${resumo.conferidos} de ${resumo.total} conferidos
                </span>
              </span>
              <span class="days">${I.clock} ${c.diasParado} dias</span>
            </button>`;
          }).join("") : '<p class="card-pad">Nenhum processo parado há mais de 15 dias.</p>'}
        </section>
      </div>
      <section class="card by-office">
        <div class="card-head"><h3>Carteira por escritório</h3></div>
        <div class="card-pad office-columns">
          ${D.ESCRITORIOS.map(e => {
            const total = todosVis.filter(c => c.escritorio === e.id).length;
            const pct = todosVis.length ? Math.round(total * 100 / todosVis.length) : 0;
            return `<div>
              <div class="office-label">${S.esc(e.nome)} <span>${total} · ${pct}%</span></div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>`;
          }).join("")}
        </div>
      </section>
    `;
  }

  /* ---- 2. ACOMPANHAMENTO (FUNIL 7 ESTÁGIOS) ---- */
  function renderAcompanhamento() {
    const p = S.perfilAtual();
    const f = S.state.filtros;
    const setoresVis = D.BIBLIOTECAS.filter((b) => b.tipo === "setor" && S.podeVerBiblioteca(b.id, p));

    let lista = S.clientesVisiveis();
    if (f.setor) lista = lista.filter((c) => c.servico === f.setor);
    if (f.escritorio) lista = lista.filter((c) => c.escritorio === f.escritorio);
    if (f.situacao) lista = lista.filter((c) => c.situacao === f.situacao);
    if (f.apenasParados15) lista = lista.filter(S.emAtraso);
    if (f.busca.trim()) {
      const q = f.busca.toLowerCase();
      lista = lista.filter((c) => c.nome.toLowerCase().includes(q) || c.municipio.toLowerCase().includes(q) || (c.linha || "").toLowerCase().includes(q));
    }

    return `
      <div class="stack">
        <div class="card card-pad">
          <div class="toolbar" style="justify-content:space-between;">
            <div class="toolbar">
              <input class="input" id="flt-busca" placeholder="Buscar cliente, município ou linha..." value="${S.esc(f.busca)}">
              <select class="select" id="flt-setor">
                <option value="">Todos os setores liberados</option>
                ${setoresVis.map((s) => `<option value="${s.id}" ${f.setor === s.id ? "selected" : ""}>${S.esc(s.nome)}</option>`).join("")}
              </select>
              <select class="select" id="flt-escritorio">
                <option value="">Todos os escritórios</option>
                ${D.ESCRITORIOS.map((e) => `<option value="${e.id}" ${f.escritorio === e.id ? "selected" : ""}>${S.esc(e.nome)}</option>`).join("")}
              </select>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--danger);cursor:pointer;">
                <input type="checkbox" id="flt-parados" ${f.apenasParados15 ? "checked" : ""}> Parados &gt; 15 dias
              </label>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sm ${S.state.modoAcompanhamento === "kanban" ? "btn-primary" : ""}" data-action="modo-acomp" data-modo="kanban">Funil (Kanban)</button>
              <button class="btn btn-sm ${S.state.modoAcompanhamento === "tabela" ? "btn-primary" : ""}" data-action="modo-acomp" data-modo="tabela">Tabela</button>

            </div>
          </div>
        </div>

        ${S.state.modoAcompanhamento === "kanban" ? `
          <div class="kanban">
            ${D.SITUACOES.map((st) => {
              const cards = lista.filter((c) => c.situacao === st.id);
              return `
                <div class="kanban-col">
                  <div class="kanban-head">
                    <span style="display:inline-flex;align-items:center;gap:6px;color:${st.cor};"><span class="dot" style="background:${st.cor};"></span>${S.esc(st.id)}</span>
                    <span class="badge badge-neutral tnum">${cards.length}</span>
                  </div>
                  ${cards.length ? cards.map((c) => {
                    const r = S.resumoChecklist(c);
                    const na06 = c.arquivos.filter((a) => a.subpasta === "06" && !a.classificado).length;
                    const atrasado = S.emAtraso(c);
                    return `
                      <div class="kanban-card ${atrasado ? "overdue" : ""}" data-action="abrir-dossie" data-cliente="${c.id}">
                        <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;">
                          <span class="badge badge-brand">${S.esc(S.bibliotecaPorId(c.servico)?.sigla)}</span>
                          ${atrasado ? `<span class="badge badge-danger">${c.diasParado}d parado</span>` : `<span style="font-size:11px;color:var(--ink-3);">${S.esc(c.escritorio)}</span>`}
                        </div>
                        <div style="font-weight:700;font-size:13.5px;line-height:1.25;">${S.esc(c.nome)}</div>
                        <div style="font-size:11.5px;color:var(--ink-3);">${S.esc(c.municipio)} · ${S.esc(c.linha || "")}</div>
                        <div class="progress-track" style="height:6px;"><div class="progress-fill" style="width:${r.pct}%;"></div></div>
                        <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--ink-2);">
                          <span>${r.pendentes} pendência(s)</span>
                          ${na06 ? `<span style="color:var(--gold-ink);font-weight:700;">${na06} na pasta 06</span>` : `<span>${S.esc(c.responsavel.split(" ")[0])}</span>`}
                        </div>
                      </div>
                    `;
                  }).join("") : `<div style="font-size:12px;color:var(--ink-3);padding:16px 6px;text-align:center;">Sem processos nesta etapa</div>`}
                </div>
              `;
            }).join("")}
          </div>
        ` : `
          <div class="card table-wrap">
            <table class="tbl">
              <thead>
                <tr>
                  <th>Cliente (Pasta sem CPF)</th>
                  <th>Serviço</th>
                  <th>Escritório / Município</th>
                  <th>Responsável</th>
                  <th>Situação</th>
                  <th>Pendências</th>
                  <th>Entrada / Últ. entrega</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                ${lista.map((c) => {
                  const r = S.resumoChecklist(c);
                  const atrasado = S.emAtraso(c);
                  return `
                    <tr class="clickable" data-action="abrir-dossie" data-cliente="${c.id}">
                      <td>
                        <div style="font-weight:700;">${S.esc(c.nome)}</div>
                        <div class="mono" style="font-size:11px;color:var(--ink-3);">${S.esc(S.nomePastaCliente(c))}</div>
                      </td>
                      <td><span class="badge badge-brand">${S.esc(S.bibliotecaPorId(c.servico)?.nome)}</span></td>
                      <td><div>${S.esc(c.escritorio)}</div><div style="font-size:11.5px;color:var(--ink-3);">${S.esc(c.municipio)}</div></td>
                      <td>${S.esc(c.responsavel)}</td>
                      <td>${badgeSituacao(c.situacao)} ${atrasado ? `<span class="badge badge-danger" style="margin-top:4px;">${c.diasParado}d</span>` : ""}</td>
                      <td class="tnum"><strong>${r.pendentes}</strong> <span style="font-size:11.5px;color:var(--ink-3);">(${r.pct}%)</span></td>
                      <td class="mono" style="font-size:11.5px;">${S.esc(c.dataEntrada)}<br>${S.esc(c.ultimaEntrega)}</td>
                      <td><button class="btn btn-sm" data-action="abrir-dossie" data-cliente="${c.id}">Abrir dossiê</button></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  /* ---- 3. DOSSIÊS E DOCUMENTOS ---- */
  function renderDocumentos() {
    const p = S.perfilAtual();
    const bibAtiva = S.state.bibliotecaAtiva;
    const isLixeira = bibAtiva === "__lixeira__";
    const isInterna = bibAtiva === "administrativo" || bibAtiva === "modelos";

    const clientesDaBib = S.state.clientes.filter((c) => c.servico === bibAtiva);
    let cliente = clientesDaBib.find((c) => c.id === S.state.clienteSelecionadoId) || clientesDaBib[0] || null;

    return `
      <div class="doc-layout">
        <aside class="card card-pad">
          <div class="sec-label" style="margin-bottom:8px;">6 Bibliotecas de Setores</div>
          ${D.BIBLIOTECAS.filter((b) => b.tipo === "setor").map((b) => {
            const ok = S.podeVerBiblioteca(b.id, p);
            const qtd = S.state.clientes.filter((c) => c.servico === b.id).length;
            return `
              <button class="lib-item ${bibAtiva === b.id ? "active" : ""} ${!ok ? "locked" : ""}" ${ok ? `data-action="sel-biblioteca" data-bib="${b.id}"` : `disabled title="Acesso restrito a membros deste setor"`}>
                <span style="display:flex;align-items:center;gap:8px;min-width:0;">
                  ${ok ? I.folder : I.lock}
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${S.esc(b.nome)}</span>
                </span>
                <span class="badge badge-neutral tnum">${ok ? qtd : "Restrito"}</span>
              </button>
            `;
          }).join("")}

          <div class="sec-label" style="margin:16px 0 8px;">2 Bibliotecas Internas</div>
          ${D.BIBLIOTECAS.filter((b) => b.tipo === "interno").map((b) => {
            const ok = S.podeVerBiblioteca(b.id, p);
            return `
              <button class="lib-item ${bibAtiva === b.id ? "active" : ""} ${!ok ? "locked" : ""}" ${ok ? `data-action="sel-biblioteca" data-bib="${b.id}"` : `disabled title="Acesso exclusivo da Diretoria"`}>
                <span style="display:flex;align-items:center;gap:8px;">${ok ? I.folder : I.lock} ${S.esc(b.nome)}</span>
                ${b.apenasDiretoria ? `<span class="badge badge-gold">Diretoria</span>` : ""}
              </button>
            `;
          }).join("")}

          <div style="border-top:1px solid var(--line);margin-top:14px;padding-top:12px;">
            <button class="lib-item ${isLixeira ? "active" : ""}" data-action="sel-biblioteca" data-bib="__lixeira__">
              <span style="display:flex;align-items:center;gap:8px;">${I.trash} Lixeira (93 dias)</span>
              <span class="badge badge-neutral tnum">${S.state.lixeira.length}</span>
            </button>
            <div class="callout" style="margin-top:12px;font-size:11.75px;padding:10px 11px;">
              <strong>Nível de acesso:</strong> ${S.esc(p.nivel)}<br>
              ${p.podeExcluir ? "Pode limpar a subpasta 06 (retenção de 93 dias na Lixeira)." : "Exclusão bloqueada (Colaborar sem excluir)."}
            </div>
          </div>
        </aside>

        <div class="stack">
          ${isLixeira ? renderLixeira(p) : isInterna ? renderBibliotecaInterna(bibAtiva) : renderBibliotecaSetor(bibAtiva, clientesDaBib, cliente, p)}
        </div>
      </div>
    `;
  }

  function renderLixeira(p) {
    return `
      <div class="card">
        <div class="card-head">
          <div>
            <h3>${I.trash} Lixeira de Governança · Retenção de 93 dias</h3>
            <div class="card-sub">Qualquer arquivo limpo da subpasta 06 pela coordenação permanece recuperável por 93 dias.</div>
          </div>
        </div>
        <div class="table-wrap">
          <table class="tbl">
            <thead>
              <tr><th>Arquivo</th><th>Pasta do cliente</th><th>Origem</th><th>Excluído por</th><th>Retenção</th><th>Ação</th></tr>
            </thead>
            <tbody>
              ${S.state.lixeira.length ? S.state.lixeira.map((l) => `
                <tr>
                  <td class="mono">${S.esc(l.nome)}</td>
                  <td>${S.esc(l.cliente)}</td>
                  <td>${S.esc(l.subpasta)}</td>
                  <td>${S.esc(l.excluidoPor)} <span style="color:var(--ink-3);">(${S.esc(l.dataExclusao)})</span></td>
                  <td><span class="badge badge-warn">${l.diasRestantes} dias restantes</span></td>
                  <td>
                    ${p.podeExcluir ? `<button class="btn btn-sm btn-primary" data-action="restaurar-lixeira" data-id="${l.id}">Restaurar</button>` : `<span class="badge badge-neutral">Somente coord./diretoria</span>`}
                  </td>
                </tr>
              `).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--ink-3);padding:26px;">Lixeira vazia.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderBibliotecaInterna(bibId) {
    const bib = S.bibliotecaPorId(bibId);
    const arqs = S.state.arquivosInternos[bibId] || [];
    return `
      <div class="card">
        <div class="card-head">
          <div>
            <h3>${I.folder} Biblioteca Interna · ${S.esc(bib?.nome)}</h3>
            <div class="card-sub">${S.esc(bib?.descricao)}</div>
          </div>
          <span class="badge badge-gold">${bib?.apenasDiretoria ? "Acesso exclusivo Diretoria" : "Base padrão da equipe"}</span>
        </div>
        <div class="table-wrap">
          <table class="tbl">
            <thead><tr><th>Arquivo</th><th>Categoria</th><th>Tamanho</th><th>Atualizado</th><th>Autor</th></tr></thead>
            <tbody>
              ${arqs.map((a) => `
                <tr>
                  <td style="font-weight:600;display:flex;align-items:center;gap:8px;">${I.file} ${S.esc(a.nome)}</td>
                  <td><span class="badge badge-neutral">${S.esc(a.categoria)}</span></td>
                  <td class="mono">${S.esc(a.tamanho)}</td>
                  <td class="mono">${S.esc(a.atualizado)}</td>
                  <td>${S.esc(a.autor)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderBibliotecaSetor(bibId, clientesDaBib, cliente, p) {
    const bib = S.bibliotecaPorId(bibId);
    if (!cliente) return `<div class="card card-pad">Nenhum cliente cadastrado nesta biblioteca ainda.</div>`;

    const subAtiva = S.state.subpastaAtiva;
    const arqsSub = cliente.arquivos.filter((a) => a.subpasta === subAtiva);
    const resumo = S.resumoChecklist(cliente);
    const itensCk = S.state.checklists[cliente.servico] || [];

    return `
      <div class="card card-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="sec-label">Pasta do cliente</span>
            <select class="select" id="sel-cliente-dossie" style="min-width:min(295px,100%);font-weight:700;">
              ${clientesDaBib.map((c) => `<option value="${c.id}" ${c.id === cliente.id ? "selected" : ""}>${S.esc(S.nomePastaCliente(c))}</option>`).join("")}
            </select>
            <span class="badge badge-ok">${I.check} Sem CPF no nome</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <select class="select" id="sel-status-dossie" style="width:auto;font-size:12.5px;font-weight:600;">
              ${D.SITUACOES.map((st) => `<option value="${S.esc(st.id)}" ${cliente.situacao === st.id ? "selected" : ""}>Situação: ${S.esc(st.id)}</option>`).join("")}
            </select>
            <button class="btn btn-sm btn-primary" data-action="modal-digitalizar" data-cliente="${cliente.id}">${I.camera} Digitalizar no escritório</button>
          </div>
        </div>

        <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;color:var(--ink-2);padding-bottom:13px;border-bottom:1px solid var(--line);">
          <span><strong>Setor:</strong> ${S.esc(bib?.nome)}</span>
          <span><strong>Escritório:</strong> ${S.esc(cliente.escritorio)}</span>
          <span><strong>Responsável:</strong> ${S.esc(cliente.responsavel)}</span>
          <span><strong>WhatsApp:</strong> ${S.esc(cliente.whatsapp)}</span>
          <span><strong>Checklist:</strong> ${resumo.conferidos}/${resumo.total} (${resumo.pct}%)</span>
          <span><strong>Link OTP 06:</strong> expira em ${S.esc(cliente.linkOtp.expiraEm)}</span>
        </div>

        <div class="subfolder-grid" style="margin-top:14px;">
          ${D.SUBPASTAS.map((sp) => {
            const qtd = cliente.arquivos.filter((a) => a.subpasta === sp.codigo).length;
            const pend06 = sp.codigo === "06" ? cliente.arquivos.filter((a) => a.subpasta === "06" && !a.classificado).length : 0;
            return `
              <button class="subfolder-card ${subAtiva === sp.codigo ? "active" : ""} ${sp.quarentena ? "quarantine" : ""}" data-action="sel-subpasta" data-sub="${sp.codigo}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong style="font-size:13px;display:flex;align-items:center;gap:6px;">${sp.quarentena ? I.inbox : I.folder} ${S.esc(sp.nome)}</strong>
                  <span class="badge ${pend06 ? "badge-gold" : "badge-neutral"} tnum">${qtd}</span>
                </div>
                <div style="font-size:11.5px;color:var(--ink-3);margin-top:5px;">${S.esc(sp.desc)}</div>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div>
            <h3>${S.esc(D.SUBPASTAS.find((s) => s.codigo === subAtiva)?.nome)}</h3>
            <div class="card-sub">
              ${subAtiva === "06"
                ? "Única subpasta liberada ao cliente. A equipe confere e copia para 01–05; somente Coordenação/Diretoria pode limpar."
                : "Padrão oficial de arquivo: Documento – Nome do cliente – AAAA-MM-DD · Histórico de versões ativo."}
            </div>
          </div>
          ${subAtiva === "06" ? `<span class="badge badge-gold">Quarentena · Magic Bytes OK</span>` : `<span class="badge badge-brand">Pasta oficial</span>`}
        </div>
        <div class="table-wrap">
          <table class="tbl">
            <thead>
              <tr><th>Arquivo</th><th>Origem / Data</th><th>Versão</th><th>Ações</th></tr>
            </thead>
            <tbody>
              ${arqsSub.length ? arqsSub.map((a) => `
                <tr>
                  <td>
                    <div style="display:flex;align-items:flex-start;gap:10px;">
                      ${fileExt(a.nome)}
                      <div>
                        <div style="font-weight:700;">${S.esc(a.nome)}</div>
                        <div style="font-size:11.5px;color:var(--ink-3);">${S.esc(a.tamanho)} · ${S.esc(a.tipo)}</div>
                        ${a.notaIa ? `<div style="font-size:11.5px;color:var(--brand);margin-top:3px;">${I.spark} ${S.esc(a.notaIa)}</div>` : ""}
                        ${a.classificado ? `<div style="font-size:11.5px;color:var(--ok);margin-top:3px;">✓ Copiado para ${S.esc(a.classificadoEm)}</div>` : ""}
                        ${a.compartilhado ? `<div style="font-size:11.5px;color:var(--info);margin-top:3px;">Compartilhado c/ ${S.esc(a.compartilhado.email)} (vence ${S.esc(a.compartilhado.expiraEm)} · ${a.compartilhado.bloquearDownload ? "Download bloqueado" : "Exibir"})</div>` : ""}
                      </div>
                    </div>
                  </td>
                  <td><div>${S.esc(a.enviadoPor)}</div><div class="mono" style="font-size:11.5px;color:var(--ink-3);">${S.esc(a.data)}</div></td>
                  <td><button class="btn btn-sm btn-ghost" data-action="modal-versoes" data-cliente="${cliente.id}" data-arq="${a.id}">v${a.versao || 1} · Histórico</button></td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      ${subAtiva === "06" && !a.classificado ? `<button class="btn btn-sm btn-primary" data-action="modal-triagem" data-cliente="${cliente.id}" data-arq="${a.id}">Conferir e copiar</button>` : ""}
                      ${subAtiva !== "06" ? `<button class="btn btn-sm" data-action="modal-compartilhar" data-cliente="${cliente.id}" data-arq="${a.id}">${p.podeCompartilhar ? I.share : I.lock} Compartilhar</button>` : ""}
                      <button class="btn btn-sm ${p.podeExcluir ? "btn-danger" : ""}" data-action="excluir-arquivo" data-cliente="${cliente.id}" data-arq="${a.id}">${p.podeExcluir ? (subAtiva === "06" ? "Limpar (Lixeira)" : "Excluir") : `${I.lock} Sem exclusão`}</button>
                    </div>
                  </td>
                </tr>
              `).join("") : `<tr><td colspan="4" style="text-align:center;color:var(--ink-3);padding:24px;">Nenhum arquivo nesta subpasta ainda.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div>
            <h3>Checklist de Conferência do Dossiê</h3>
            <div class="card-sub">Marque itens conferidos; quando 100% completo, o cliente avança automaticamente para Em análise.</div>
          </div>
          <span class="badge badge-brand tnum">${resumo.conferidos}/${resumo.total} conferidos</span>
        </div>
        <div class="card-pad" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(310px,100%),1fr));gap:8px;">
          ${itensCk.map((it) => {
            const st = cliente.checklistStatus[it.id] || "pendente";
            return `
              <label style="display:flex;align-items:flex-start;gap:9px;padding:9px 11px;border:1px solid var(--line);border-radius:9px;background:${st === "conferido" ? "#F7FBF8" : "#FFF"};cursor:pointer;">
                <input type="checkbox" data-action="toggle-ck" data-cliente="${cliente.id}" data-ck="${it.id}" ${st === "conferido" ? "checked" : ""} style="margin-top:3px;">
                <div style="font-size:12.5px;">
                  <div style="font-weight:600;">${S.esc(it.documento)}</div>
                  <div style="font-size:11px;color:var(--ink-3);">${S.esc(it.grupo)} · ${S.esc(it.quemFornece)} · Pasta ${S.esc(it.subpasta)}</div>
                </div>
              </label>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  return { renderInicio, renderAcompanhamento, renderDocumentos };
})();
