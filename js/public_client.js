/* ============================================================================
   Agripec · Site Público (Integração agripec.org) + Portal do Cliente (OTP)
   ============================================================================ */
window.AGRIPEC_PUBLIC = (() => {
  const S = window.AGRIPEC_STATE;
  const D = window.AGRIPEC_DATA;

  function renderSitePublico() {
    const secao = S.state.siteSecao;
    const setores = D.BIBLIOTECAS.filter((b) => b.tipo === "setor");

    return `
      <header class="pub-header">
        <div class="pub-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="assets/logo-agripec.png" alt="Logo Agripec Consultoria" style="width:52px;height:52px;object-fit:contain;">
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:21px;line-height:1.05;color:var(--ink);">
                Agripec <span style="font-weight:600;color:var(--ink-2);">Consultoria</span>
              </div>
              <div style="font-size:12px;color:var(--ink-3);">Goianésia · Minaçu · Paraíso do Tocantins</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-action="site-ir-cadastro">Área do cliente</button>
            <button class="btn" data-action="entrar-area-equipe">Área da equipe</button>
            <a class="btn btn-gold" href="https://wa.me/5562986212814" target="_blank" rel="noopener">WhatsApp (62) 98621-2814</a>
          </div>
        </div>
      </header>

      <main class="pub-wrap" >
        ${secao === "vitrine" ? `
          <section class="pub-hero">
            <div class="stack" style="gap:16px;">
              <div class="badge badge-gold" style="align-self:flex-start;">Portal do cliente</div>
              <h1>Acompanhe seu projeto com a Agripec.</h1>
              <p style="color:#D8E7DF;font-size:15px;">
                Envie os documentos do seu projeto de Crédito Rural, Crédito Fundiário (PNCF), GoiásFomento, Habitacional BB, Consultoria Ambiental ou Cerrado em Pé com segurança LGPD — sem precisar instalar aplicativos ou criar senha.
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn btn-gold" data-action="site-ir-cadastro">Enviar documentos</button>
                <button class="btn" style="background:rgba(255,255,255,0.12);color:#FFF;border-color:rgba(255,255,255,0.28);" data-action="abrir-ai-widget">Falar com a assistente</button>
                <button class="btn" style="background:transparent;color:#F4CE79;border-color:rgba(244,206,121,0.4);" data-action="abrir-portal-cliente-demo">Já tenho um link de acesso</button>
              </div>
            </div>
            <div class="card card-pad" style="background:rgba(246,244,238,0.97);color:var(--ink);">
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--brand);margin-bottom:10px;">Como funciona em 3 passos</div>
              <div class="stack" style="gap:13px;">
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span class="step-num">1</span>
                  <div>
                    <div style="font-weight:700;">Preencha seu cadastro rápido</div>
                    <div style="font-size:12.5px;color:var(--ink-2);">Informe seus dados, o escritório mais próximo e o serviço contratado com aceite LGPD.</div>
                  </div>
                </div>
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span class="step-num">2</span>
                  <div>
                    <div style="font-weight:700;">Receba sua pasta e o checklist</div>
                    <div style="font-size:12.5px;color:var(--ink-2);">Na hora, o sistema cria sua pasta exclusiva e envia o link com código de acesso no e-mail (válido por 30 dias).</div>
                  </div>
                </div>
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span class="step-num">3</span>
                  <div>
                    <div style="font-weight:700;">Envie fotos ou PDFs pelo celular</div>
                    <div style="font-size:12.5px;color:var(--ink-2);">Nossa equipe recebe o aviso, confere cada item e acompanha seu processo até a aprovação. Dúvidas? WhatsApp <strong>(62) 98621-2814</strong> ou Chatbot IA.</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section style="margin-top:26px;">
            <div style="display:flex;align-items:end;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
              <div>
                <h2 style="font-size:22px;">Serviços atendidos no portal</h2>
                <p style="color:var(--ink-3);font-size:13.5px;">Cada setor possui biblioteca própria, checklist atualizado e equipe técnica dedicada em GO e TO.</p>
              </div>
              <span class="badge badge-brand">Piloto inicial: Crédito Fundiário (PNCF)</span>
            </div>
            <div class="grid-3">
              ${setores.map((s) => `
                <div class="card card-pad" style="display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;">
                    <span class="badge badge-brand">${S.esc(s.sigla)}</span>
                    ${s.piloto ? `<span class="badge badge-gold">Setor Piloto</span>` : ""}
                  </div>
                  <h3 style="font-size:17px;">${S.esc(s.nome)}</h3>
                  <p style="font-size:13px;color:var(--ink-2);flex:1;">${S.esc(s.descricao)}</p>
                  <div style="display:flex;gap:8px;padding-top:6px;">
                    <button class="btn btn-sm btn-primary" data-action="site-ir-cadastro" data-servico="${s.id}">Enviar documentos</button>
                    <button class="btn btn-sm" data-action="perguntar-ai" data-pergunta="Quais as condições de ${S.esc(s.nome)}?">Perguntar à IA</button>
                  </div>
                </div>
              `).join("")}
            </div>
          </section>

          <section style="margin-top:24px;" class="grid-3">
            ${D.ESCRITORIOS.map((e) => `
              <div class="card card-pad">
                <div class="badge badge-neutral" style="margin-bottom:6px;">${S.esc(e.papel)}</div>
                <h3 style="font-size:16px;">${S.esc(e.nome)}</h3>
                <p style="font-size:12.5px;color:var(--ink-2);margin-top:4px;">${S.esc(e.endereco)}</p>
                <p style="font-size:12.5px;color:var(--brand);font-weight:600;margin-top:6px;">WhatsApp: ${S.esc(e.whatsapp)}</p>
              </div>
            `).join("")}
          </section>
        ` : `
          <div style="max-width:740px;margin:0 auto;">
            <button class="btn btn-ghost btn-sm" data-action="site-voltar-vitrine" style="margin-bottom:12px;">← Voltar para apresentação da Área do cliente</button>
            <div class="card">
              <div class="card-head" style="background:var(--brand-deep);color:#FFF;">
                <div>
                  <h2 style="color:#FFF;font-size:20px;">Cadastro na Área do Cliente · Fluxo 1 Automático</h2>
                  <div style="font-size:12.5px;color:#CBE0D4;margin-top:2px;">Após o envio, o sistema cria sua pasta (sem CPF no nome), libera acesso OTP por 30 dias e envia seu checklist.</div>
                </div>
              </div>
              <form id="form-site-cadastro" class="card-pad stack">
                <div class="grid-2">
                  <div class="field">
                    <label>1. Nome completo *</label>
                    <input class="input" name="nome" required placeholder="Ex.: José Carlos da Silva">
                  </div>
                  <div class="field">
                    <label>2. E-mail (obrigatório — recebe o acesso à pasta) *</label>
                    <input class="input" type="email" name="email" required placeholder="ex.: jose.silva@gmail.com">
                  </div>
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label>3. WhatsApp *</label>
                    <input class="input" name="whatsapp" required placeholder="(62) 99999-0000">
                  </div>
                  <div class="field">
                    <label>4. Município e estado *</label>
                    <input class="input" name="municipio" required placeholder="Ex.: Goianésia - GO">
                  </div>
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label>5. Escritório mais próximo *</label>
                    <select class="select" name="escritorio" required>
                      ${D.ESCRITORIOS.map((e) => `<option value="${S.esc(e.id)}">${S.esc(e.nome)} (${S.esc(e.papel)})</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label>6. Serviço *</label>
                    <select class="select" name="servico" id="site-cad-servico" required>
                      ${setores.map((s) => `<option value="${s.id}">${S.esc(s.nome)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <label style="display:flex;gap:10px;align-items:flex-start;background:var(--surface-2);border:1px solid var(--line);border-radius:8px;padding:12px;cursor:pointer;">
                  <input type="checkbox" name="aceite" required checked style="margin-top:3px;">
                  <span style="font-size:13px;color:var(--ink-2);">
                    <strong>7. Aceite LGPD:</strong> Autorizo a Agripec Consultoria a guardar meus documentos para a prestação do serviço, conforme a Política de Privacidade.
                  </span>
                </label>
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                  <span style="font-size:12px;color:var(--ink-3);">Dúvidas? WhatsApp (62) 98621-2814 ou clique no Chatbot IA</span>
                  <button class="btn btn-primary" type="submit">Criar minha pasta e abrir checklist →</button>
                </div>
              </form>
            </div>
          </div>
        `}
      </main>
    `;
  }

  function renderPortalCliente() {
    const cliente = S.state.clientes.find((c) => c.id === S.state.clienteSelecionadoId) || S.state.clientes[0];
    const bib = S.bibliotecaPorId(cliente.servico);
    const resumo = S.resumoChecklist(cliente);
    const itens = S.state.checklists[cliente.servico] || [];
    const grupos = [...new Set(itens.map((i) => i.grupo))];
    const enviados06 = cliente.arquivos.filter((a) => a.subpasta === "06");
    const compartilhados = cliente.arquivos.filter((a) => a.compartilhado);

    if (!S.state.clienteOtpValidado) {
      return `
        <div class="otp-screen">
          <div class="card card-pad" style="max-width:440px;width:100%;text-align:center;">
            <img src="assets/logo-agripec.png" alt="Agripec" style="width:64px;height:64px;margin:0 auto 10px;">
            <h2 style="font-size:21px;">Acesso seguro sem senha</h2>
            <p style="font-size:13px;color:var(--ink-2);margin-top:6px;">
              Enviamos um código de 6 dígitos para <strong>${S.esc(cliente.email)}</strong>. O link é pessoal e vence em 30 dias (${S.esc(cliente.linkOtp.expiraEm)}).
            </p>
            <div style="margin:18px 0;">
              <input class="input mono" id="otp-input" value="${S.esc(cliente.linkOtp.codigoDemo)}" style="text-align:center;font-size:22px;letter-spacing:0.25em;font-weight:700;">
            </div>
            <button class="btn btn-primary" style="width:100%;" data-action="validar-otp-cliente">Confirmar código e acessar minha pasta</button>
          </div>
        </div>
      `;
    }

    return `
      <header class="pub-header">
        <div class="pub-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="assets/logo-agripec.png" alt="Agripec" style="width:46px;height:46px;">
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:18px;">Área do Cliente · Agripec</div>
              <div style="font-size:12px;color:var(--ink-3);">${S.esc(cliente.nome)} · ${S.esc(cliente.municipio)} · Acesso OTP válido até ${S.esc(cliente.linkOtp.expiraEm)}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" data-action="simular-tela-otp">Ver tela de código OTP</button>
            <button class="btn btn-sm btn-gold" data-action="abrir-ai-widget">Tirar dúvida com a IA</button>
          </div>
        </div>
      </header>

      <main class="pub-wrap" >
        ${S.state.emergencia.linksTravados ? `
          <div class="callout danger" style="margin-bottom:16px;">
            <strong>Acesso externo temporariamente suspenso</strong> pelo plano de contingência da diretoria Agripec.
          </div>
        ` : ""}

        <div class="grid-2-1" style="margin-bottom:18px;">
          <div class="card card-pad">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                  <span class="badge badge-brand">${S.esc(bib?.nome)}</span>
                  <span class="badge badge-gold">${S.esc(cliente.situacao)}</span>
                  <span class="badge badge-neutral">Escritório: ${S.esc(cliente.escritorio)}</span>
                </div>
                <h2 style="font-size:21px;">${S.esc(cliente.linha || bib?.nome)}</h2>
                <p style="font-size:12.5px;color:var(--ink-3);margin-top:3px;">Responsável na Agripec: <strong>${S.esc(cliente.responsavel)}</strong> · Aceite LGPD registrado em ${S.esc(cliente.aceiteLgpd.data)}</p>
              </div>
              <div style="text-align:right;">
                <div style="font-family:var(--font-display);font-size:28px;font-weight:800;color:var(--brand);">${resumo.pct}%</div>
                <div style="font-size:12px;color:var(--ink-3);">${resumo.conferidos} de ${resumo.total} conferidos</div>
              </div>
            </div>
            <div class="progress-track" style="margin-top:12px;">
              <div class="progress-fill" style="width:${resumo.pct}%;"></div>
            </div>
            <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;">
              ${D.SITUACOES.slice(0, 6).map((st) => {
                const atual = st.id === cliente.situacao;
                const passado = st.ordem < (D.SITUACOES.find((x) => x.id === cliente.situacao)?.ordem || 1);
                return `<span class="badge ${atual ? "badge-gold" : passado ? "badge-ok" : "badge-neutral"}">${passado ? "✓ " : ""}${S.esc(st.id)}</span>`;
              }).join("")}
            </div>
          </div>

          <div class="card card-pad" style="background:var(--brand-deep);color:#FFF;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <div class="badge badge-gold" style="margin-bottom:8px;">Pasta de envio exclusiva · Subpasta 06</div>
              <h3 style="color:#FFF;font-size:17px;">Envie foto do celular ou PDF</h3>
              <p style="font-size:12.5px;color:#CBE0D4;margin-top:5px;">
                Cada arquivo enviado entra protegido na subpasta <strong>06 Enviados pelo cliente</strong>, passa por verificação de segurança e notifica automaticamente a equipe da Agripec.
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-gold btn-sm" data-action="modal-upload-cliente" data-cliente="${cliente.id}" data-ck="">+ Enviar arquivo avulso</button>
              <a class="btn btn-sm" style="background:rgba(255,255,255,0.12);color:#FFF;border-color:rgba(255,255,255,0.22);" href="https://wa.me/5562986212814" target="_blank" rel="noopener">WhatsApp (62) 98621-2814</a>
            </div>
          </div>
        </div>

        <div class="grid-2-1">
          <div class="card">
            <div class="card-head">
              <div>
                <h3>Seu Checklist de Documentos</h3>
                <div class="card-sub">Envie cada item diretamente ou clique na IA se tiver dúvida sobre onde emitir.</div>
              </div>
              <span class="badge badge-warn">${resumo.pendentes} pendente(s)</span>
            </div>
            <div class="card-pad stack" style="gap:18px;">
              ${grupos.map((g) => `
                <div>
                  <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:var(--brand);margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:4px;">${S.esc(g)}</div>
                  <div class="stack" style="gap:7px;">
                    ${itens.filter((i) => i.grupo === g).map((it) => {
                      const st = cliente.checklistStatus[it.id] || "pendente";
                      if (st === "nao_aplicavel") return "";
                      const badge = st === "conferido"
                        ? `<span class="badge badge-ok">✓ Conferido</span>`
                        : st === "em_triagem"
                        ? `<span class="badge badge-info">Em conferência (Pasta 06)</span>`
                        : `<span class="badge badge-warn">Pendente</span>`;
                      return `
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border:1px solid var(--line);border-radius:8px;background:${st === "conferido" ? "#F7FBF8" : "#FFF"};flex-wrap:wrap;">
                          <div style="min-width:200px;flex:1;">
                            <div style="font-weight:600;font-size:13px;">${S.esc(it.documento)}</div>
                            <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">
                              Quem fornece: <strong>${S.esc(it.quemFornece)}</strong> · ${it.obrigatorio ? "Obrigatório" : "Opcional"}
                            </div>
                          </div>
                          <div style="display:flex;align-items:center;gap:6px;">
                            ${badge}
                            ${st !== "conferido" && it.quemFornece !== "Agripec" ? `
                              <button class="btn btn-sm btn-primary" data-action="modal-upload-cliente" data-cliente="${cliente.id}" data-ck="${it.id}">Enviar</button>
                            ` : ""}
                          </div>
                        </div>
                      `;
                    }).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="stack">
            <div class="card">
              <div class="card-head">
                <div>
                  <h3>Seus envios na subpasta 06</h3>
                  <div class="card-sub">Área segura de entrada para conferência da equipe</div>
                </div>
                <span class="badge badge-neutral">${enviados06.length}</span>
              </div>
              <div class="card-pad stack" style="gap:8px;">
                ${enviados06.length ? enviados06.map((a) => `
                  <div style="padding:9px 11px;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);">
                    <div style="font-weight:600;font-size:12.5px;word-break:break-word;">${S.esc(a.nome)}</div>
                    <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--ink-3);margin-top:4px;">
                      <span>${S.esc(a.data)} · ${S.esc(a.tamanho)}</span>
                      <span class="badge ${a.classificado ? "badge-ok" : "badge-info"}">${a.classificado ? "✓ Conferido pela equipe" : "Aguardando conferência"}</span>
                    </div>
                  </div>
                `).join("") : `<div style="font-size:13px;color:var(--ink-3);">Nenhum arquivo pendente na pasta 06.</div>`}
              </div>
            </div>

            <div class="card">
              <div class="card-head">
                <div>
                  <h3>Documentos compartilhados pela Agripec</h3>
                  <div class="card-sub">Links nominais (expiram em 30 dias)</div>
                </div>
              </div>
              <div class="card-pad stack" style="gap:8px;">
                ${compartilhados.length ? compartilhados.map((a) => `
                  <div style="padding:10px 12px;border:1px solid var(--brand-line);border-radius:8px;background:var(--brand-wash);">
                    <div style="font-weight:700;font-size:13px;">${S.esc(a.nome)}</div>
                    <div style="font-size:11.5px;color:var(--ink-2);margin-top:3px;">
                      Expira em ${S.esc(a.compartilhado.expiraEm)} · ${a.compartilhado.bloquearDownload ? "🔒 Somente visualização (download bloqueado)" : "Visualização e download liberados"}
                    </div>
                    <div style="margin-top:8px;">
                      <button class="btn btn-sm btn-primary" data-action="ver-doc-protegido" data-cliente="${cliente.id}" data-arq="${a.id}">Abrir documento</button>
                    </div>
                  </div>
                `).join("") : `<div style="font-size:13px;color:var(--ink-3);">Nenhum documento compartilhado ainda.</div>`}
              </div>
            </div>
          </div>
        </div>
      </main>
    `;
  }

  return { renderSitePublico, renderPortalCliente };
})();
