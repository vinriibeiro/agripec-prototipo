/* ============================================================================
   Agripec · Motor do Chatbot com IA (Cliente / Site) e Copiloto Interno (Equipe)
   Inspirado na arquitetura de central-atendimento (FAQ aprovada + transferência
   para equipe humana preservando todo o histórico).
   ============================================================================ */
window.AGRIPEC_AI = (() => {
  const S = window.AGRIPEC_STATE;
  const D = window.AGRIPEC_DATA;

  const norm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function modoAtual() {
    if (S.state.perfilId === "site") return "site";
    if (S.state.perfilId === "cliente") return "cliente";
    return "equipe";
  }

  function chipsDoModo(modo) {
    if (modo === "site") {
      return [
        "Como sei se sou Pronaf ou Pronamp?",
        "Quais as linhas do PNCF em Goiás?",
        "Simular 40 ha no Cerrado em Pé",
        "Condições da GoiásFomento",
        "Quero iniciar meu cadastro",
      ];
    }
    if (modo === "cliente") {
      return [
        "O que ainda falta no meu checklist?",
        "O que é CNIS dos últimos 90 dias?",
        "Como funciona a cadeia dominial de 20 anos?",
        "Transferir para a equipe humana",
      ];
    }
    return [
      "Quem está parado há mais de 15 dias?",
      "Quais arquivos aguardam triagem na 06?",
      "Gerar cobrança WhatsApp do João Batista",
      "Resumo por escritório (GO e TO)",
      "Quais pendências de LGPD temos?",
    ];
  }

  function responderSiteOuCliente(pergunta, modo) {
    const q = norm(pergunta);
    const cliente = modo === "cliente" ? S.state.clientes.find((c) => c.id === S.state.clienteSelecionadoId) || S.state.clientes[0] : null;

    // Transferência para humano preservando histórico (DNA central-atendimento)
    if (q.includes("atendente") || q.includes("humano") || q.includes("camila") || q.includes("transferir") || q.includes("falar com")) {
      const setor = cliente ? cliente.servico : "credito-fundiario";
      const convExistente = cliente ? S.state.conversas.find((cv) => cv.clienteId === cliente.id) : null;
      const hist = S.state.aiMensagens[modo].slice(-3).map((m) => ({
        de: m.de === "user" ? "cliente" : "ia",
        hora: m.hora,
        texto: m.texto,
      }));
      if (convExistente) {
        convExistente.status = "Aguardando humano";
        convExistente.naoLidas += 1;
        convExistente.ultimaAtividade = "Agora · " + S.horaAgora();
        convExistente.mensagens.push({ de: "cliente", hora: S.horaAgora(), texto: pergunta });
        convExistente.mensagens.push({ de: "sistema", hora: S.horaAgora(), texto: "Chatbot IA transferiu para a fila do setor preservando o histórico do Portal." });
      } else {
        S.state.conversas.unshift({
          id: "conv-" + Date.now(),
          clienteId: cliente ? cliente.id : null,
          clienteNome: cliente ? cliente.nome : "Visitante do Site (Lead)",
          canal: modo === "cliente" ? "Portal do Cliente" : "Widget agripec.org",
          setor,
          escritorio: cliente ? cliente.escritorio : "Goianésia",
          status: "Aguardando humano",
          atendente: null,
          naoLidas: 1,
          ultimaAtividade: "Agora · " + S.horaAgora(),
          resumoIa: "Solicitou atendimento humano via Chatbot IA.",
          notasInternas: [],
          mensagens: [...hist, { de: "sistema", hora: S.horaAgora(), texto: "Transferido pelo Chatbot IA com histórico completo." }],
        });
      }
      S.registrarAuditoria("Chatbot IA · Transferência humana", cliente ? cliente.nome : "Visitante Site", "Enviado para fila da Central de Atendimento");
      return "Perfeito! **Transferi sua conversa para a fila da equipe da Agripec** preservando todo o nosso histórico para você não precisar repetir nada.\n\nSe preferir falar direto pelo WhatsApp, nosso canal oficial é **(62) 98621-2814**. *(Dica de demonstração: troque para o perfil Diretoria ou Coordenador e abra a Central de Atendimento para ver a transferência ao vivo!)*";
    }

    // Status exato do checklist do cliente logado
    if (cliente && (q.includes("falta") || q.includes("pendente") || q.includes("checklist") || q.includes("meu processo") || q.includes("andamento"))) {
      const r = S.resumoChecklist(cliente);
      const na06 = cliente.arquivos.filter((a) => a.subpasta === "06" && !a.classificado);
      const lista = r.faltantes.slice(0, 6).map((it) => `• **${it.documento}** *(${it.quemFornece})*`).join("\n");
      return `Seu processo de **${S.bibliotecaPorId(cliente.servico)?.nome}** está em **${cliente.situacao}** (${r.conferidos} de ${r.total} itens conferidos · ${r.pct}%).\n\n${na06.length ? `📥 Você tem **${na06.length} arquivo(s)** na subpasta **06 Enviados pelo cliente** aguardando conferência da equipe.\n\n` : ""}**Principais itens pendentes:**\n${lista || "Nenhum item obrigatório pendente!"}\n\nVocê pode enviar os arquivos diretamente nos botões ao lado de cada item aqui no Portal.`;
    }

    // Explicação de documentos específicos do campo
    if (q.includes("cnis")) {
      return "O **CNIS (Cadastro Nacional de Informações Sociais)** é o extrato previdenciário emitido gratuitamente pelo aplicativo ou site **Meu INSS** (com conta Gov.br).\n\nNo Crédito Fundiário (PNCF), ele precisa ser o **extrato completo emitido nos últimos 90 dias** para comprovar tempo de atividade rural e enquadramento de renda.";
    }
    if (q.includes("cadeia dominial") || q.includes("20 anos") || q.includes("matricula")) {
      return "A **cadeia dominial de 20 anos** é o histórico de proprietários do imóvel rural emitido pelo **Cartório de Registro de Imóveis**, acompanhado da **matrícula atualizada** e da **certidão negativa de ônus**.\n\nNo PNCF, quem providencia esses documentos é o **vendedor do imóvel**, mas você pode enviá-los juntos na sua pasta segura.";
    }
    if (q.includes("caf") || q.includes("dap")) {
      return "O **CAF (Cadastro Nacional da Agricultura Familiar)** substituiu a antiga DAP. Ele é obrigatório para acessar o **Pronaf** e também ajuda a comprovar experiência rural no **Crédito Fundiário (PNCF)**.\n\nSe ainda não possui CAF ativo, a equipe da Agripec orienta onde emitir no seu município.";
    }
    if (q.includes("car") || q.includes("ccir") || q.includes("itr") || q.includes("ambiental") || q.includes("outorga")) {
      return "**CAR, CCIR e ITR** são os três documentos básicos de regularidade do imóvel rural:\n• **CAR:** Cadastro Ambiental Rural — exigido pelos bancos e dá até **0,5 p.p. de desconto** nos juros de custeio rural.\n• **CCIR:** Certificado de Cadastro de Imóvel Rural (INCRA) quitado.\n• **ITR:** Certidão de regularidade do Imposto Territorial Rural.\n\nA Agripec elabora CAR, outorgas de água (barramento/pivô), licenciamento e PRAD em Goiás e Tocantins.";
    }

    // Simulador Cerrado em Pé com cálculo dinâmico
    if (q.includes("cerrado") || q.includes("hectare") || q.includes(" ha") || q.includes("nascente")) {
      const m = q.match(/(\d+(?:[.,]\d+)?)\s*(?:ha|hectare)/);
      if (m) {
        const ha = Math.min(100, Math.max(2, parseFloat(m[1].replace(",", "."))));
        const base = (ha * 498.18).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
        const nasc = (ha * 664.25).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
        return `**Simulação Cerrado em Pé (SEMAD-GO) para ${ha} ha de vegetação nativa excedente:**\n• Só conservação (R$ 498,18/ha): **${base}/ano**\n• Conservação + recuperação de nascente (R$ 664,25/ha): **${nasc}/ano**\n\n*Lembrando: entra apenas vegetação nativa além da Reserva Legal (20%), APP e áreas > 25°, entre 2 e 100 ha.*`;
      }
      const f = S.state.faqIa.find((x) => x.categoria === "Cerrado em Pé");
      return f ? `**${f.pergunta}**\n${f.resposta}\n\nSe quiser, me diga quantos hectares excedentes você possui (ex.: *"simular 40 ha no Cerrado em Pé"*) que eu calculo na hora!` : "";
    }

    // Pronaf / Pronamp / Crédito Rural
    if (q.includes("pronaf") || q.includes("pronamp") || q.includes("rural") || q.includes("fco") || q.includes("fno") || q.includes("posseiro")) {
      const f = S.state.faqIa.find((x) => x.categoria === "Crédito Rural");
      return `**Enquadramento · Crédito Rural (Safra 2026/27)**\n${f ? f.resposta : ""}\n\nOperamos **Pronaf (A, A/C, B, Mais Alimentos)**, **Custeio**, **FCO (Goiás)** e **FNO (Tocantins — Basa e BB)** nos escritórios de Goianésia, Minaçu e Paraíso do Tocantins.`;
    }

    // PNCF / Fundiário
    if (q.includes("pncf") || q.includes("fundiario") || q.includes("terra") || q.includes("juventude")) {
      const f = S.state.faqIa.find((x) => x.categoria === "Crédito Fundiário");
      return `**Crédito Fundiário (PNCF) em todo o estado de Goiás**\n${f ? f.resposta : ""}\n\nRequisitos principais: 18 a 70 anos com pelo menos 5 anos de experiência rural nos últimos 15 anos (ou jovens de 16 emancipados a 19 anos com 2 anos em agricultura familiar/escola agrotécnica).`;
    }

    // GoiásFomento / Empresarial
    if (q.includes("goiasfomento") || q.includes("empresarial") || q.includes("mei") || q.includes("giro") || q.includes("empresa")) {
      const f = S.state.faqIa.find((x) => x.categoria === "Crédito Empresarial");
      return `**Crédito Empresarial · GoiásFomento**\n${f ? f.resposta : ""}`;
    }

    // Habitacional / Banco do Brasil
    if (q.includes("habitacional") || q.includes("casa") || q.includes("mcmv") || q.includes("sbpe") || q.includes("fgts")) {
      const f = S.state.faqIa.find((x) => x.categoria === "Crédito Habitacional");
      return `**Crédito Habitacional · Banco do Brasil**\n${f ? f.resposta : ""}`;
    }

    // Cadastro / envio de documentos
    if (q.includes("cadastro") || q.includes("iniciar") || q.includes("enviar documento") || q.includes("pasta")) {
      if (modo === "site") {
        S.state.siteSecao = "cadastro";
        S.notify();
        return "Abri o formulário da **Área do Cliente** na tela ao lado!\n\nBasta preencher os **7 campos** (Nome, E-mail, WhatsApp, Município/UF, Escritório mais próximo, Serviço e Aceite LGPD). Em segundos o sistema cria sua pasta segura (subpastas 01 a 06) e libera o checklist completo do seu serviço.";
      }
      return "Para enviar seus documentos, clique em **Enviar documento** ao lado de qualquer item do seu checklist aqui no Portal. Ele entra na subpasta segura **06 Enviados pelo cliente** e avisa automaticamente nossa equipe.";
    }

    return "Entendi! Posso te ajudar com:\n• **Enquadramento de Crédito Rural** (Pronaf, Pronamp, FCO e FNO)\n• **Crédito Fundiário (PNCF)** em Goiás\n• **GoiásFomento** (Empresarial) e **Habitacional BB**\n• **Consultoria Ambiental** (CAR, Outorga, PRAD) e **Simulação Cerrado em Pé**\n• **Dúvidas sobre documentos do checklist** ou **transferência para um técnico da equipe**\n\nQual assunto você gostaria de consultar?";
  }

  function responderCopilotoEquipe(pergunta) {
    const q = norm(pergunta);
    const vis = S.clientesVisiveis();
    const p = S.perfilAtual();

    if (q.includes("15 dias") || q.includes("parado") || q.includes("atrasad") || q.includes("cobranca em lote")) {
      const parados = vis.filter(S.emAtraso);
      if (!parados.length) return `Nenhum cliente visível no seu perfil (${p.cargo}) está parado há mais de 15 dias em **Aguardando documentos**.`;
      const linhas = parados.map((c) => {
        const r = S.resumoChecklist(c);
        return `• **${c.nome}** (${S.bibliotecaPorId(c.servico)?.sigla} · ${c.escritorio}) — **${c.diasParado} dias parado** · ${r.pendentes} pendência(s)`;
      }).join("\n");
      return `Encontrei **${parados.length} cliente(s) parado(s) há mais de 15 dias** em *Aguardando documentos*:\n\n${linhas}\n\nSugestão: acesse **Automações** para disparar o **Fluxo 3 (Lembrete semanal)** ou peça para eu gerar a mensagem individual de WhatsApp.`;
    }

    if (q.includes("06") || q.includes("triagem") || q.includes("recebido") || q.includes("conferir")) {
      const fila06 = S.arquivosNa06(vis).filter((x) => !x.arquivo.classificado);
      if (!fila06.length) return "Todos os arquivos da subpasta **06 Enviados pelo cliente** nos seus setores já foram conferidos e classificados!";
      const linhas = fila06.map((x) => `• **${x.cliente.nome}** → \`${x.arquivo.nome}\` *(sugestão: subpasta ${x.arquivo.sugestaoSubpasta || "01"})*`).join("\n");
      return `Há **${fila06.length} arquivo(s) aguardando conferência** na subpasta **06**:\n\n${linhas}\n\nAbra **Dossiês e Documentos** para classificar em 1 clique com renomeação automática (\`Documento – Cliente – Data\`).`;
    }

    if (q.includes("whatsapp") || q.includes("mensagem") || q.includes("cobrar") || q.includes("joao")) {
      const alvo = vis.find((c) => q.includes(norm(c.nome.split(" ")[0]))) || vis.find((c) => c.situacao === "Aguardando documentos") || vis[0];
      if (!alvo) return "Nenhum cliente disponível no seu escopo para gerar rascunho.";
      const r = S.resumoChecklist(alvo);
      const pend = r.faltantes.slice(0, 5).map((i) => `- ${i.documento} (${i.quemFornece})`).join("\n");
      return `**Rascunho pronto para WhatsApp (${alvo.nome} · ${alvo.whatsapp}):**\n\n"Olá ${alvo.nome.split(" ")[0]}, tudo bem? Aqui é da **Agripec Consultoria (${alvo.escritorio})**. Para avançarmos com seu processo de **${S.bibliotecaPorId(alvo.servico)?.nome}**, faltam apenas estes itens no seu checklist:\n${pend || "- Tudo conferido!"}\n\nVocê pode enviar direto pelo seu link seguro da Área do Cliente (código por e-mail). Qualquer dúvida, estamos à disposição!"`;
    }

    if (q.includes("escritorio") || q.includes("goianesia") || q.includes("minacu") || q.includes("paraiso") || q.includes("resumo")) {
      const porEsc = D.ESCRITORIOS.map((e) => {
        const list = vis.filter((c) => c.escritorio === e.id);
        const ag = list.filter((c) => c.situacao === "Aguardando documentos").length;
        return `• **${e.nome}:** ${list.length} cliente(s) (${ag} aguardando docs)`;
      }).join("\n");
      return `**Resumo operacional (escopo ${p.nome}):**\n${porEsc}\n\nTotal de clientes visíveis: **${vis.length}** · Arquivos pendentes na 06: **${S.arquivosNa06(vis).filter((x) => !x.arquivo.classificado).length}**.`;
    }

    if (q.includes("lgpd") || q.includes("privacidade") || q.includes("seguranca") || q.includes("pendente")) {
      const pend = S.state.lgpd.filter((x) => x.status !== "implementado");
      return `**Status de Segurança & LGPD:**\n✅ ${S.state.lgpd.length - pend.length} de ${S.state.lgpd.length} controles técnicos ativos (2FA, Magic Bytes, OTP 30d, Auditoria, Vigia e Botão de Emergência).\n\n⚠️ **Pendências de decisão da Diretoria:**\n${pend.map((x) => `• ${x.item}`).join("\n")}`;
    }

    // Fallback: consulta a FAQ técnica (Safra, PNCF, GoiásFomento)
    return responderSiteOuCliente(pergunta, "site");
  }

  function enviarPergunta(texto) {
    const clean = String(texto || "").trim();
    if (!clean) return;
    const modo = modoAtual();
    const hora = S.horaAgora();
    S.state.aiMensagens[modo].push({ de: "user", hora, texto: clean });

    const resp = modo === "equipe" ? responderCopilotoEquipe(clean) : responderSiteOuCliente(clean, modo);
    S.state.aiMensagens[modo].push({ de: "ia", hora: S.horaAgora(), texto: resp });
    S.notify();

    setTimeout(() => {
      const body = document.getElementById("ai-drawer-body");
      if (body) body.scrollTop = body.scrollHeight;
    }, 30);
  }

  function renderAtalho() {
    const label = modoAtual() === "equipe" ? "Copiloto IA" : "Chatbot IA";
    return `
      <button class="dock-item ai-fab" id="btn-toggle-ai" aria-label="${label}" data-tip="${label}" aria-expanded="${S.state.aiAberto}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <path d="M10 4c1.4 6.2 2.8 7.6 9 9-6.2 1.4-7.6 2.8-9 9-1.4-6.2-2.8-7.6-9-9 6.2-1.4 7.6-2.8 9-9Z M19 2v6m-3-3h6"/>
        </svg>
        <span>${label}</span>
      </button>
    `;
  }

  function renderWidget() {
    if (!S.state.aiAberto) return "";
    const modo = modoAtual();
    const titulo = modo === "equipe" ? "Copiloto IA · Equipe Agripec" : "Assistente IA · Agripec Consultoria";
    const sub = modo === "equipe"
      ? "Consulta funil, triagem da pasta 06 e base técnica"
      : modo === "cliente"
      ? "Dúvidas do checklist, documentos e atendimento"
      : "Enquadramento rural, PNCF, ambiental e pré-cadastro";

    const msgs = S.state.aiMensagens[modo] || [];
    const chips = chipsDoModo(modo);

    return `
      <section class="ai-drawer" aria-label="${S.esc(titulo)}">
        <div class="ai-drawer-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:#F6F4EE;padding:2px;flex-shrink:0;">
              <img src="assets/logo-agripec.png" alt="Agripec" style="width:100%;height:100%;object-fit:contain;">
            </div>
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:14.5px;line-height:1.15;">${S.esc(titulo)}</div>
              <div style="font-size:11px;color:#CBE0D4;">${S.esc(sub)}</div>
            </div>
          </div>
          <button class="btn btn-sm" id="btn-close-ai" style="background:rgba(255,255,255,0.12);color:#FFF;border-color:rgba(255,255,255,0.2);">Fechar</button>
        </div>
        <div class="ai-drawer-body" id="ai-drawer-body">
          ${msgs.map((m) => `
            <div class="msg-bubble ${m.de === "user" ? "msg-equipe" : "msg-cliente"}" style="${m.de === "ia" ? "border-left:3px solid var(--gold);" : ""}">
              <div style="font-size:10.5px;font-weight:700;opacity:0.7;margin-bottom:3px;">${m.de === "user" ? "Você" : "Agripec IA"} · ${S.esc(m.hora)}</div>
              <div>${S.mdSimple(m.texto)}</div>
            </div>
          `).join("")}
        </div>
        <div class="ai-chips">
          ${chips.map((c) => `<button type="button" class="ai-chip" data-ai-chip="${S.esc(c)}">${S.esc(c)}</button>`).join("")}
        </div>
        <form class="ai-drawer-foot" id="form-ai-chat">
          <input class="input" id="input-ai-msg" placeholder="Digite sua pergunta..." autocomplete="off">
          <button class="btn btn-primary btn-sm" type="submit">Enviar</button>
        </form>
      </section>
    `;
  }

  return { renderAtalho, renderWidget, enviarPergunta, responderSiteOuCliente, responderCopilotoEquipe };
})();
