/* ============================================================================
   Agripec · Central IA, Checklists Dinâmicos, Automações, Power BI e Segurança
   ============================================================================ */
window.AGRIPEC_GOV = (() => {
  const S = window.AGRIPEC_STATE;
  const D = window.AGRIPEC_DATA;

  /* ---- 4. CENTRAL DE ATENDIMENTO & CHATBOT IA ---- */
  function renderCentralIa() {
    const tab = S.state.inboxTab;
    const p = S.perfilAtual();
    const convs = S.state.conversas.filter((cv) => S.podeVerBiblioteca(cv.setor, p));
    const ativa = convs.find((c) => c.id === S.state.conversaAtivaId) || convs[0] || null;
    const cliVinculado = ativa && ativa.clienteId ? S.state.clientes.find((x) => x.id === ativa.clienteId) : null;

    return `
      <div class="stack">
        <div class="tabs">
          <button class="tab-btn ${tab === "caixa" ? "active" : ""}" data-action="inbox-tab" data-tab="caixa">Caixa de Entrada Omnichannel (${convs.length})</button>
          <button class="tab-btn ${tab === "base-ia" ? "active" : ""}" data-action="inbox-tab" data-tab="base-ia">Base de Conhecimento IA (FAQ Aprovada)</button>
          <button class="tab-btn ${tab === "horarios" ? "active" : ""}" data-action="inbox-tab" data-tab="horarios">Regras, Horário e Limites de IA</button>
        </div>

        ${tab === "caixa" ? `
          <div class="inbox-grid">
            <div class="inbox-list">
              <div style="padding:12px 15px;border-bottom:1px solid var(--line);" class="sec-label">Filas liberadas · Site &amp; WhatsApp</div>
              ${convs.map((cv) => `
                <div class="inbox-conv ${ativa && ativa.id === cv.id ? "active" : ""}" data-action="sel-conversa" data-id="${cv.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="font-size:13px;">${S.esc(cv.clienteNome)}</strong>
                    ${cv.naoLidas ? `<span class="badge badge-gold tnum">${cv.naoLidas}</span>` : ""}
                  </div>
                  <div style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap;">
                    <span class="badge badge-brand">${S.esc(S.bibliotecaPorId(cv.setor)?.sigla)}</span>
                    <span class="badge ${cv.status === "Aguardando humano" ? "badge-danger" : cv.status === "Bot IA ativo" ? "badge-info" : "badge-ok"}"><span class="dot"></span>${S.esc(cv.status)}</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--ink-3);margin-top:5px;">${S.esc(cv.canal)} · ${S.esc(cv.ultimaAtividade)}</div>
                </div>
              `).join("")}
            </div>

            ${ativa ? `
              <div class="inbox-chat">
                <div class="card-head">
                  <div>
                    <h3>${S.esc(ativa.clienteNome)}</h3>
                    <div class="card-sub">${S.esc(ativa.canal)} · ${S.esc(S.bibliotecaPorId(ativa.setor)?.nome)} · ${S.esc(ativa.escritorio)}</div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    ${ativa.status !== "Em atendimento" ? `<button class="btn btn-sm btn-primary" data-action="assumir-conversa" data-id="${ativa.id}">Assumir atendimento</button>` : `<span class="badge badge-ok">Com ${S.esc(ativa.atendente)}</span>`}
                    ${cliVinculado ? `<button class="btn btn-sm" data-action="abrir-dossie" data-cliente="${cliVinculado.id}">Abrir dossiê</button>` : ""}
                  </div>
                </div>

                <div class="inbox-msgs" id="inbox-msgs-box">
                  <div class="msg-bubble msg-sistema">Resumo automático IA: ${S.esc(ativa.resumoIa)}</div>
                  ${ativa.mensagens.map((m) => `
                    <div class="msg-bubble ${m.de === "cliente" ? "msg-cliente" : m.de === "ia" ? "msg-ia" : m.de === "sistema" ? "msg-sistema" : "msg-equipe"}">
                      ${m.de !== "sistema" ? `<div style="font-size:10.5px;font-weight:700;opacity:0.72;margin-bottom:3px;">${m.de === "cliente" ? S.esc(ativa.clienteNome) : m.de === "ia" ? "Chatbot IA Agripec" : S.esc(m.autor || p.nome)} · ${S.esc(m.hora)}</div>` : ""}
                      <div>${S.mdSimple(m.texto)}</div>
                    </div>
                  `).join("")}
                  ${ativa.notasInternas.map((n) => `
                    <div class="msg-bubble msg-nota">
                      <strong>Nota interna (${S.esc(n.autor)} · ${S.esc(n.data)} — invisível ao cliente):</strong><br>${S.esc(n.texto)}
                    </div>
                  `).join("")}
                </div>

                <div style="padding:11px 14px;border-top:1px solid var(--line);background:var(--surface-2);">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                    ${D.RESPOSTAS_RAPIDAS.map((rr) => `<button type="button" class="ai-chip" data-action="usar-rapida" data-texto="${S.esc(rr.texto)}">${S.esc(rr.titulo)}</button>`).join("")}
                  </div>
                  <form id="form-inbox-resp" data-id="${ativa.id}" style="display:flex;gap:8px;flex-wrap:wrap;">
                    <input class="input" id="input-inbox-msg" placeholder="Responder ao cliente ou registrar nota interna..." style="flex:1;min-width:200px;">
                    <button class="btn btn-sm" type="button" data-action="salvar-nota-interna" data-id="${ativa.id}">+ Nota interna</button>
                    <button class="btn btn-sm btn-primary" type="submit">Enviar resposta</button>
                  </form>
                </div>
              </div>

              <div class="inbox-side stack" style="gap:12px;">
                <div class="sec-label">Contexto do Cliente</div>
                ${cliVinculado ? (() => {
                  const r = S.resumoChecklist(cliVinculado);
                  return `
                    <div class="card card-pad" style="padding:13px;">
                      <div style="font-weight:700;">${S.esc(cliVinculado.nome)}</div>
                      <div style="font-size:12px;color:var(--ink-3);margin-top:2px;">${S.esc(cliVinculado.linha)}</div>
                      <div style="margin-top:8px;"><span class="badge badge-gold">${S.esc(cliVinculado.situacao)}</span></div>
                      <div class="progress-track" style="margin-top:10px;height:7px;"><div class="progress-fill" style="width:${r.pct}%;"></div></div>
                      <div style="font-size:12px;margin-top:5px;" class="tnum"><strong>${r.conferidos}/${r.total}</strong> conferidos · <strong>${r.pendentes}</strong> pendentes</div>
                      <div style="margin-top:11px;font-size:11.5px;color:var(--ink-2);">
                        <strong>Faltantes principais:</strong>
                        ${r.faltantes.slice(0, 4).map((x) => `<div style="margin-top:4px;">• ${S.esc(x.documento)}</div>`).join("")}
                      </div>
                    </div>
                  `;
                })() : `
                  <div class="card card-pad" style="padding:13px;font-size:12.5px;color:var(--ink-2);">
                    Lead ainda não cadastrado no Portal. Converta em cliente para disparar o Fluxo 1 automaticamente.
                    <button class="btn btn-sm btn-primary" style="margin-top:10px;width:100%;" data-action="modal-novo-cliente">Converter em cliente (Fluxo 1)</button>
                  </div>
                `}
              </div>
            ` : `<div style="padding:24px;color:var(--ink-3);">Nenhuma conversa nas suas filas.</div>`}
          </div>
        ` : tab === "base-ia" ? `
          <div class="card">
            <div class="card-head">
              <div>
                <h3>FAQ Aprovada · Fonte de Verdade do Chatbot IA</h3>
                <div class="card-sub">A IA responde apenas com base neste conteúdo homologado pela diretoria — sem inventar taxas ou regras.</div>
              </div>
              <button class="btn btn-sm btn-primary" data-action="modal-nova-faq">+ Adicionar conhecimento</button>
            </div>
            <div class="card-pad stack" style="gap:10px;">
              ${S.state.faqIa.map((f) => `
                <div style="border:1px solid var(--line);border-radius:10px;padding:13px 15px;background:${f.ativa ? "#FFF" : "var(--surface-2)"};opacity:${f.ativa ? 1 : 0.6};">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                    <div>
                      <span class="badge badge-brand">${S.esc(f.categoria)}</span>
                      <strong style="margin-left:7px;">${S.esc(f.pergunta)}</strong>
                    </div>
                    <button class="btn btn-sm" data-action="toggle-faq" data-id="${f.id}">${f.ativa ? "Ativa" : "Pausada"}</button>
                  </div>
                  <p style="font-size:13px;color:var(--ink-2);margin-top:7px;">${S.esc(f.resposta)}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : `
          <div class="grid-2">
            <div class="card card-pad stack">
              <h3>Horário de Atendimento Humano</h3>
              <p style="font-size:13px;color:var(--ink-2);">Fora do expediente comercial, o Chatbot IA continua respondendo dúvidas, fazendo enquadramento e liberando a Área do Cliente; solicitações humanas entram agendadas na fila das 8h.</p>
              <div class="callout">
                <div><strong>Segunda a Sexta:</strong> 08:00 às 18:00 (Horário de Brasília)</div>
                <div style="margin-top:4px;"><strong>Sábado, Domingo e Feriados:</strong> Somente Chatbot IA + Portal 24h</div>
                <div style="margin-top:4px;"><strong>Escritórios:</strong> Goianésia · Minaçu · Paraíso do Tocantins</div>
              </div>
            </div>
            <div class="card card-pad stack">
              <h3>Governança e Limites de Consumo da IA</h3>
              <p style="font-size:13px;color:var(--ink-2);">Controle de custos herdado da arquitetura da Central de Atendimento: freio anti-loop, limite por conversa e transferência automática após 3 dúvidas não resolvidas.</p>
              <div class="grid-2">
                <div class="kpi brand"><div class="kpi-label">Respostas IA (mês)</div><div class="kpi-val">418</div><div class="kpi-meta">74% resolvidas sem humano</div></div>
                <div class="kpi gold"><div class="kpi-label">Custo estimado IA</div><div class="kpi-val">R$ 28</div><div class="kpi-meta">Teto mensal: R$ 150</div></div>
              </div>
            </div>
          </div>
        `}
      </div>
    `;
  }

  /* ---- 5. CHECKLISTS POR SERVIÇO ---- */
  function renderChecklists() {
    const setores = D.BIBLIOTECAS.filter((b) => b.tipo === "setor");
    const servAtivo = S.state.checklistSetorAtivo || "credito-fundiario";
    const itens = S.state.checklists[servAtivo] || [];

    return `
      <div class="stack">
        <div class="callout brand callout-row">
          <div>
            <strong>Gestão dinâmica de checklists (sem mexer em código)</strong>
            <div style="font-size:12.5px;margin-top:2px;">Alterações feitas pela Diretoria passam a valer imediatamente no Fluxo 1 e no Portal do Cliente.</div>
          </div>
          <button class="btn btn-sm btn-primary" data-action="modal-novo-item-ck" data-servico="${servAtivo}">+ Adicionar documento</button>
        </div>

        <div class="tabs">
          ${setores.map((s) => `
            <button class="tab-btn ${servAtivo === s.id ? "active" : ""}" data-action="sel-ck-setor" data-servico="${s.id}">
              ${S.esc(s.nome)} <span class="badge badge-neutral tnum">${(S.state.checklists[s.id] || []).length}</span>
            </button>
          `).join("")}
        </div>

        <div class="card table-wrap">
          <table class="tbl">
            <thead>
              <tr><th>Grupo</th><th>Documento exigido</th><th>Quem fornece</th><th>Subpasta destino</th><th>Obrigatório</th><th>Ação</th></tr>
            </thead>
            <tbody>
              ${itens.map((it) => `
                <tr>
                  <td><span class="badge badge-neutral">${S.esc(it.grupo)}</span></td>
                  <td style="font-weight:600;">${S.esc(it.documento)}</td>
                  <td><span class="badge ${it.quemFornece === "Agripec" ? "badge-brand" : it.quemFornece === "Vendedor" ? "badge-gold" : "badge-info"}">${S.esc(it.quemFornece)}</span></td>
                  <td class="mono">${S.esc(D.SUBPASTAS.find((sp) => sp.codigo === it.subpasta)?.nome || it.subpasta)}</td>
                  <td><button class="btn btn-sm" data-action="toggle-obrig-ck" data-servico="${servAtivo}" data-id="${it.id}">${it.obrigatorio ? "Sim (Obrigatório)" : "Não (Opcional)"}</button></td>
                  <td><button class="btn btn-sm btn-ghost" style="color:var(--danger);" data-action="remover-item-ck" data-servico="${servAtivo}" data-id="${it.id}">Remover</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---- 6. AUTOMAÇÕES (FLUXOS 1, 2 E 3) ---- */
  function renderAutomacoes() {
    const aguardando = S.state.clientes.filter((c) => c.situacao === "Aguardando documentos");
    return `
      <div class="stack">
        <div class="grid-3">
          <div class="card card-pad stack" style="gap:10px;">
            <span class="badge badge-brand" style="align-self:flex-start;">Fluxo 1 · Automático</span>
            <h3>Novo cliente cadastrado</h3>
            <p style="font-size:13px;color:var(--ink-2);">Identifica o setor, cria a pasta <code class="mono">Nome – Município – Ano</code> com subpastas 01–06, registra no Acompanhamento, gera link OTP (30 dias) e envia o checklist por <strong>atendimento@agripec.org</strong>.</p>
            <button class="btn btn-sm btn-primary" style="margin-top:auto;" data-action="modal-novo-cliente">Testar Fluxo 1 agora</button>
          </div>
          <div class="card card-pad stack" style="gap:10px;">
            <span class="badge badge-info" style="align-self:flex-start;">Fluxo 2 · Tempo real</span>
            <h3>Arquivo recebido na subpasta 06</h3>
            <p style="font-size:13px;color:var(--ink-2);">Ao detectar novo arquivo na quarentena <code class="mono">06 Enviados pelo cliente</code>, valida Magic Bytes, avisa a equipe do setor e atualiza a data de <strong>Última entrega</strong>.</p>
            <button class="btn btn-sm" style="margin-top:auto;" data-action="ir-portal-cliente-teste">Testar upload como cliente</button>
          </div>
          <div class="card card-pad stack" style="gap:10px;">
            <span class="badge badge-gold" style="align-self:flex-start;">Fluxo 3 · Segunda-feira 8h</span>
            <h3>Lembrete semanal de pendências</h3>
            <p style="font-size:13px;color:var(--ink-2);">Consulta todos os processos em <strong>Aguardando documentos</strong> (${aguardando.length} ativo(s) agora) e envia ao cliente a lista exata do que ainda falta + link da pasta.</p>
            <button class="btn btn-sm btn-gold" style="margin-top:auto;" data-action="disparar-fluxo-3">Simular disparo de segunda 8h</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <div>
              <h3>Histórico de Execuções dos Fluxos</h3>
              <div class="card-sub">Automações nativas executadas diretamente no backend do sistema Agripec (sem Power Automate).</div>
            </div>
          </div>
          <div class="table-wrap">
            <table class="tbl">
              <thead><tr><th>Fluxo</th><th>Data / Hora</th><th>Alvo</th><th>Resultado</th></tr></thead>
              <tbody>
                ${S.state.disparosFluxo.map((d) => `
                  <tr>
                    <td><strong>${S.esc(d.fluxo)}</strong></td>
                    <td class="mono">${S.esc(d.data)}</td>
                    <td>${S.esc(d.alvo)}</td>
                    <td><span class="badge badge-ok">${S.esc(d.status)}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 7. PAINEL POWER BI (VINCULADO VIA HTML / IFRAME) ---- */
  function renderPowerBi() {
    const modo = S.state.pbiModo;
    const escFlt = S.state.pbiFiltroEscritorio;
    const setFlt = S.state.pbiFiltroSetor;

    let base = S.state.clientes.slice();
    if (escFlt) base = base.filter((c) => c.escritorio === escFlt);
    if (setFlt) base = base.filter((c) => c.servico === setFlt);

    const maxSit = Math.max(1, ...D.SITUACOES.map((st) => base.filter((c) => c.situacao === st.id).length));
    const setores = D.BIBLIOTECAS.filter((b) => b.tipo === "setor");
    const maxSet = Math.max(1, ...setores.map((s) => base.filter((c) => c.servico === s.id).length));
    const parados15 = base.filter(S.emAtraso);
    const maxMes = Math.max(...D.ENTRADAS_MES.map((m) => m.qtd));

    return `
      <div class="stack">
        <div class="callout warn callout-row">
          <div style="max-width:780px;">
            <strong>Integração Power BI via HTML (&lt;iframe&gt;) · Governança LGPD</strong>
            <div style="font-size:12.5px;margin-top:2px;">
              O sistema opera de forma 100% própria (sem Microsoft 365) e incorpora os painéis do Power BI diretamente nesta tela via HTML. Por conter dados pessoais de clientes, usar <strong>Embed Seguro autenticado</strong> — nunca link público aberto como o Cerrado em Pé.
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm ${modo === "demo" ? "btn-primary" : ""}" data-action="pbi-modo" data-modo="demo">Preview Power BI</button>
            <button class="btn btn-sm ${modo === "embed" ? "btn-primary" : ""}" data-action="pbi-modo" data-modo="embed">Vincular URL HTML</button>
          </div>
        </div>

        <div class="pbi-frame">
          <div class="pbi-chrome">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span class="pbi-tag">Power BI</span>
              <strong>Agripec · Painel Executivo de Acompanhamento</strong>
              <span style="opacity:0.7;">| Conectado à base de dados Agripec</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <select class="select" id="pbi-flt-esc" style="width:auto;padding:4px 9px;font-size:12px;">
                <option value="">Escritório: Todos (GO e TO)</option>
                ${D.ESCRITORIOS.map((e) => `<option value="${e.id}" ${escFlt === e.id ? "selected" : ""}>${S.esc(e.nome)}</option>`).join("")}
              </select>
              <select class="select" id="pbi-flt-set" style="width:auto;padding:4px 9px;font-size:12px;">
                <option value="">Setor: Todos (6)</option>
                ${setores.map((s) => `<option value="${s.id}" ${setFlt === s.id ? "selected" : ""}>${S.esc(s.nome)}</option>`).join("")}
              </select>
            </div>
          </div>

          ${modo === "embed" ? `
            <div class="card-pad stack">
              <form id="form-pbi-url" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;">
                <div class="field" style="flex:1;min-width:min(280px,100%);">
                  <label>URL do relatório Power BI para incorporação HTML (&lt;iframe&gt;)</label>
                  <input class="input mono" id="input-pbi-url" value="${S.esc(S.state.pbiUrl)}" placeholder="https://app.powerbi.com/reportEmbed?reportId=...&autoAuth=true">
                </div>
                <button class="btn btn-primary" type="submit">Carregar no iframe</button>
              </form>
              ${S.state.pbiUrl ? `
                <iframe title="Relatório Power BI Agripec" src="${S.esc(S.state.pbiUrl)}" style="width:100%;height:560px;border:1px solid var(--line);border-radius:8px;"></iframe>
              ` : `
                <div style="border:2px dashed var(--line-2);border-radius:10px;padding:34px 20px;text-align:center;background:var(--surface-2);">
                  <div style="font-family:var(--font-display);font-size:18px;font-weight:700;">Espaço pronto para o Embed HTML do Power BI</div>
                  <p style="font-size:13px;color:var(--ink-2);max-width:560px;margin:8px auto 14px;">
                    Cole acima o link de incorporação do Power BI para renderizar seu painel real aqui dentro, ou volte ao modo <strong>Preview Power BI</strong> para apresentar os 4 visuais obrigatórios do roteiro.
                  </p>
                  <pre class="mono" style="text-align:left;max-width:640px;margin:0 auto;padding:12px;background:#11241B;color:#E7EFEA;border-radius:8px;overflow-x:auto;">&lt;iframe title="Agripec BI"
  src="https://app.powerbi.com/reportEmbed?reportId=SEU_ID&amp;autoAuth=true"
  width="100%" height="620" frameborder="0" allowfullscreen&gt;&lt;/iframe&gt;</pre>
                </div>
              `}
            </div>
          ` : `
            <div class="card-pad stack" style="background:#FAF8F3;">
              <div class="grid-4">
                <div class="kpi brand"><div class="kpi-label">Total de processos</div><div class="kpi-val">${base.length}</div><div class="kpi-meta">Filtro aplicado em tempo real</div></div>
                <div class="kpi gold"><div class="kpi-label">Aguardando documentos</div><div class="kpi-val">${base.filter((c) => c.situacao === "Aguardando documentos").length}</div><div class="kpi-meta">Foco do lembrete semanal</div></div>
                <div class="kpi danger"><div class="kpi-label">Parados &gt; 15 dias</div><div class="kpi-val">${parados15.length}</div><div class="kpi-meta">Risco de perda de prazo</div></div>
                <div class="kpi info"><div class="kpi-label">Aprovados / Contratados</div><div class="kpi-val">${base.filter((c) => c.situacao === "Aprovado" || c.situacao === "Contratado").length}</div><div class="kpi-meta">Conversão concluída</div></div>
              </div>

              <div class="grid-2">
                <div class="card card-pad">
                  <h3 style="margin-bottom:13px;">1. Funil do Atendimento (Clientes por Situação)</h3>
                  ${D.SITUACOES.map((st) => {
                    const qtd = base.filter((c) => c.situacao === st.id).length;
                    const w = Math.max(qtd ? 14 : 0, Math.round((qtd / maxSit) * 100));
                    return `
                      <div class="bar-row">
                        <div class="bar-label">${S.esc(st.id)}</div>
                        <div class="bar-track"><div class="bar-val-fill tnum" style="width:${w}%;background:${st.cor};">${qtd || ""}</div></div>
                      </div>
                    `;
                  }).join("")}
                </div>

                <div class="card card-pad">
                  <h3 style="margin-bottom:13px;">2. Clientes por Setor e por Escritório</h3>
                  ${setores.map((s) => {
                    const qtd = base.filter((c) => c.servico === s.id).length;
                    const w = Math.max(qtd ? 14 : 0, Math.round((qtd / maxSet) * 100));
                    return `
                      <div class="bar-row">
                        <div class="bar-label">${S.esc(s.nome)}</div>
                        <div class="bar-track"><div class="bar-val-fill tnum" style="width:${w}%;background:${s.cor};">${qtd || ""}</div></div>
                      </div>
                    `;
                  }).join("")}
                  <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--line);">
                    ${D.ESCRITORIOS.map((e) => `<span class="badge badge-neutral">${S.esc(e.id)}: <strong class="tnum">${base.filter((c) => c.escritorio === e.id).length}</strong></span>`).join("")}
                  </div>
                </div>
              </div>

              <div class="grid-2">
                <div class="card card-pad">
                  <h3 style="margin-bottom:10px;">3. Alerta · Parados há mais de 15 dias</h3>
                  ${parados15.length ? `
                    <div class="table-wrap"><table class="tbl">
                      <thead><tr><th>Cliente</th><th>Setor / Escritório</th><th>Dias</th><th>Pendências</th></tr></thead>
                      <tbody>
                        ${parados15.map((c) => `
                          <tr class="clickable" data-action="abrir-dossie" data-cliente="${c.id}">
                            <td><strong>${S.esc(c.nome)}</strong></td>
                            <td>${S.esc(S.bibliotecaPorId(c.servico)?.sigla)} · ${S.esc(c.escritorio)}</td>
                            <td><span class="badge badge-danger tnum">${c.diasParado} dias</span></td>
                            <td class="tnum">${S.resumoChecklist(c).pendentes}</td>
                          </tr>
                        `).join("")}
                      </tbody>
                    </table></div>
                  ` : `<div class="callout brand">Nenhum cliente parado acima de 15 dias no filtro atual.</div>`}
                </div>

                <div class="card card-pad">
                  <h3 style="margin-bottom:10px;">4. Entradas de Novos Clientes por Mês</h3>
                  <div class="col-chart">
                    ${D.ENTRADAS_MES.map((m) => `
                      <div class="col-bar-wrap">
                        <div class="col-bar" style="height:${Math.round((m.qtd / maxMes) * 125)}px;"><span class="tnum">${m.qtd}</span></div>
                        <div style="font-size:11.5px;color:var(--ink-3);font-weight:600;">${S.esc(m.mes)}</div>
                      </div>
                    `).join("")}
                  </div>
                </div>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  }

  /* ---- 8. SEGURANÇA, VIGIA & LGPD ---- */
  function renderSeguranca() {
    const em = S.state.emergencia;
    return `
      <div class="stack">
        <div class="grid-2">
          <div class="card card-pad stack" >
            <div>
              <span class="badge badge-danger">Plano de Contingência</span>
              <h3 style="margin-top:8px;">Botão de Emergência (Resposta a Incidentes LGPD)</h3>
            </div>
            <p style="font-size:13px;color:var(--ink-2);">Em caso de suspeita de vazamento, dispositivo roubado ou desligamento crítico de funcionário, a diretoria age em 1 clique:</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn ${em.linksTravados ? "btn-primary" : "btn-danger"}" data-action="toggle-trava-links">
                ${em.linksTravados ? "Reativar links externos e downloads" : "Travar links externos e uploads"}
              </button>
              <button class="btn btn-danger" data-action="encerrar-sessoes">Encerrar todas as sessões ativas</button>
            </div>
            ${em.sessoesEncerradasEm ? `<div style="font-size:12px;color:var(--danger);font-weight:600;">Última derrubada global de tokens: ${S.esc(em.sessoesEncerradasEm)} (token_versao + 1).</div>` : ""}
          </div>

          <div class="card card-pad stack" >
            <div>
              <span class="badge badge-gold">Vigia Automático</span>
              <h3 style="margin-top:8px;">Alertas de Segurança e Pré-lançamento</h3>
            </div>
            ${S.state.vigia.map((v) => `
              <div class="callout ${v.severidade === "alta" ? "danger" : v.severidade === "media" ? "warn" : "brand"}" style="padding:10px 12px;">
                <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                  <strong style="font-size:12.5px;">${S.esc(v.titulo)}</strong>
                  <span class="badge ${v.severidade === "alta" ? "badge-danger" : v.severidade === "media" ? "badge-warn" : "badge-ok"}">${S.esc(v.data)}</span>
                </div>
                <div style="font-size:12px;margin-top:3px;">${S.esc(v.detalhe)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card-head">
              <div>
                <h3>Checklist Obrigatório de Segurança e LGPD (10 itens)</h3>
                <div class="card-sub">Conformidade direta com as regras obrigatórias da implantação</div>
              </div>
            </div>
            <div class="card-pad stack" style="gap:7px;">
              ${S.state.lgpd.map((it) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 11px;border:1px solid var(--line);border-radius:8px;">
                  <span style="font-size:12.5px;">${S.esc(it.item)}</span>
                  <span class="badge ${it.status === "implementado" ? "badge-ok" : "badge-warn"}">${it.status === "implementado" ? "Ativo" : "Decisão Bruno"}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h3>Log de Auditoria em Tempo Real</h3>
                <div class="card-sub">Rastreia quem abriu, enviou, classificou, baixou ou compartilhou cada arquivo</div>
              </div>
              <span class="badge badge-neutral tnum">${S.state.auditoria.length} eventos</span>
            </div>
            <div class="table-wrap" style="max-height:430px;overflow-y:auto;">
              <table class="tbl">
                <thead><tr><th>Quando</th><th>Usuário</th><th>Ação</th><th>Alvo</th></tr></thead>
                <tbody>
                  ${S.state.auditoria.map((a) => `
                    <tr>
                      <td class="mono" style="font-size:11px;white-space:nowrap;">${S.esc(a.data)}</td>
                      <td><div style="font-weight:600;font-size:12.5px;">${S.esc(a.usuario)}</div><div style="font-size:11px;color:var(--ink-3);">${S.esc(a.perfil)}</div></td>
                      <td><span class="badge badge-neutral">${S.esc(a.acao)}</span></td>
                      <td><div style="font-size:12px;font-weight:600;">${S.esc(a.alvo)}</div><div style="font-size:11px;color:var(--ink-3);">${S.esc(a.detalhe)}</div></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return { renderCentralIa, renderChecklists, renderAutomacoes, renderPowerBi, renderSeguranca };
})();
