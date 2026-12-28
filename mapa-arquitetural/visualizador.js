/* ==========================================================================
   Visualizador Didático + Código-Fonte (100% offline em file:/// e web)
   Mostra:
   - Explicação em português simples para leigos
   - Prévia esquemática da tela (quando for View, Widget ou Dialog)
   - Código-fonte real .dart com numeração de linhas, destaque, busca e cópia
   ========================================================================== */
(() => {
  const isEn = () => localStorage.getItem("nous_site_lang") === "en";
  const tr = (pt, en) => (isEn() ? en : pt);

  const PAPEL_DIDATICO = {
    views: {
      titulo: "Tela do aplicativo",
      tituloEn: "App screen",
      badge: "VISUAL",
      explicacao: "Esta é uma tela que aparece diretamente para quem usa o Nous. Ela organiza os blocos, textos e botões que você vê e clica.",
      explicacaoEn: "This is a screen shown directly to Nous users. It arranges the blocks, labels, and buttons you see and tap."
    },
    widgets: {
      titulo: "Peça visual reutilizável",
      tituloEn: "Reusable UI component",
      badge: "COMPONENTE",
      explicacao: "Este arquivo é um bloco visual menor (como um card, botão, barra ou lista) que é encaixado dentro de uma ou mais telas do app.",
      explicacaoEn: "This file is a smaller visual piece (card, button, bar, or list) composed inside one or more screens."
    },
    dialogs: {
      titulo: "Janela / Diálogo",
      tituloEn: "Dialog / Modal",
      badge: "POPUP",
      explicacao: "Esta é uma janela centralizada que se abre por cima da tela atual para pedir uma confirmação, preencher dados ou mostrar detalhes.",
      explicacaoEn: "A centered modal dialog opened over the current screen to confirm an action, enter data, or show details."
    },
    state: {
      titulo: "Memória e controle de estado",
      tituloEn: "State & memory controller",
      badge: "CÉREBRO",
      explicacao: "Este arquivo guarda o estado vivo da tela (o que está carregado, aberto ou alterado) e avisa a interface para atualizar na hora.",
      explicacaoEn: "Holds the live state of the screen and notifies the UI to rebuild immediately when data changes."
    },
    services: {
      titulo: "Serviço de bastidores",
      tituloEn: "Background service",
      badge: "MOTOR",
      explicacao: "Este arquivo trabalha nos bastidores: salva no banco local (SQLite), conversa pela rede Wi-Fi, sincroniza dados ou faz cálculos.",
      explicacaoEn: "Works behind the scenes: persists to local SQLite, talks over Wi-Fi, syncs data, or runs business rules."
    },
    models: {
      titulo: "Molde de dados",
      tituloEn: "Data model",
      badge: "ESTRUTURA",
      explicacao: "Este arquivo define o formato de uma informação do sistema (como Cliente, Pedido, Mensagem ou Loja) e como ela é gravada e lida.",
      explicacaoEn: "Defines the shape of a system record (Customer, Order, Message, Store) and how it is serialized and loaded."
    },
    outros: {
      titulo: "Arquivo de apoio",
      tituloEn: "Support file",
      badge: "APOIO",
      explicacao: "Este arquivo reúne funções auxiliares, constantes ou regras de apoio usadas por outras partes do módulo.",
      explicacaoEn: "Collects helper functions, constants, or shared rules used by other parts of the module."
    }
  };

  const carregandoMods = new Set();
  const modsCarregados = new Set();
  let modalEl = null;
  let arquivoAtual = null;
  let abaAtual = "didatico";
  let termoBuscaCodigo = "";
  let callbacks = { onIrParaArquivo: null };

  function escaparHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function destacarDart(linha) {
    // Tokenizador leve e seguro para leitura agradável no tema preto editorial
    const escaped = escaparHtml(linha);
    const trimmed = linha.trimStart();
    if (trimmed.startsWith("//")) {
      return `<span class="tk-com">${escaped}</span>`;
    }

    const tokens = [];
    const guardar = (cls, txt) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${txt}</span>`);
      return `\u0000T${idx}\u0000`;
    };

    let s = escaped;
    // Strings
    s = s.replace(/(&quot;[^&]*?&quot;|'[^'\\]*(?:\\.[^'\\]*)*')/g, m => guardar("tk-str", m));
    // Comentários no fim da linha
    s = s.replace(/(\/\/.*)$/g, m => guardar("tk-com", m));
    // Annotations (@override etc.)
    s = s.replace(/@[A-Za-z_][A-Za-z0-9_]*/g, m => guardar("tk-ann", m));
    // Palavras-chave Dart
    s = s.replace(
      /\b(import|export|part|of|library|class|enum|mixin|extension|extends|implements|with|abstract|sealed|final|const|var|late|static|void|dynamic|Future|Stream|async|await|return|if|else|for|while|switch|case|default|break|continue|try|catch|finally|throw|new|this|super|true|false|null|required|get|set|bool|int|double|num|String|List|Map|Set|Widget|BuildContext|State|StatefulWidget|StatelessWidget)\b/g,
      m => guardar("tk-kw", m)
    );
    // Tipos/Classes em PascalCase
    s = s.replace(/\b([A-Z][A-Za-z0-9_]{2,})\b/g, m => guardar("tk-type", m));
    // Números
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, m => guardar("tk-num", m));

    s = s.replace(/\u0000T(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
    return s;
  }

  function carregarCodigoModulo(modId) {
    return new Promise((resolve, reject) => {
      if (modsCarregados.has(modId)) {
        resolve();
        return;
      }
      if (carregandoMods.has(modId)) {
        const timer = setInterval(() => {
          if (modsCarregados.has(modId)) {
            clearInterval(timer);
            resolve();
          }
        }, 60);
        setTimeout(() => { clearInterval(timer); reject(new Error("tempo esgotado")); }, 10000);
        return;
      }
      carregandoMods.add(modId);
      const slug = modId.replace(/\//g, "__");
      const script = document.createElement("script");
      const base = window.NOUS_MAPA_BASE || "";
      script.src = `${base}codigos/${slug}.js`;
      script.onload = () => {
        modsCarregados.add(modId);
        carregandoMods.delete(modId);
        resolve();
      };
      script.onerror = () => {
        carregandoMods.delete(modId);
        reject(new Error(`Pacote codigos/${slug}.js não encontrado.`));
      };
      document.head.appendChild(script);
    });
  }

  function garantirModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.id = "nousCodeModal";
    modalEl.className = "modal-overlay";
    modalEl.setAttribute("aria-hidden", "true");
    modalEl.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalArqTitulo">
        <div class="modal-header">
          <div class="modal-head-info">
            <div id="modalArqKicker" class="insp-kicker">—</div>
            <h2 id="modalArqTitulo" class="modal-title">—</h2>
            <div id="modalArqCaminho" class="modal-path">—</div>
          </div>
          <div class="modal-head-actions">
            <a id="modalLinkGithub" class="modal-action-btn" href="#" target="_blank" rel="noopener noreferrer">Abrir no GitHub ↗</a>
            <button id="modalBtnFechar" class="stage-icon-btn" type="button" title="Fechar (Esc)">×</button>
          </div>
        </div>

        <div class="modal-tabs">
          <button class="modal-tab ativo" data-tab="didatico" type="button">Visão didática (leigos)</button>
          <button class="modal-tab" data-tab="codigo" type="button">Código-fonte (.dart)</button>
        </div>

        <div id="modalBody" class="modal-body scroll-oculto"></div>
      </div>
    `;
    document.body.appendChild(modalEl);

    modalEl.addEventListener("click", e => {
      if (e.target === modalEl) fechar();
    });
    modalEl.querySelector("#modalBtnFechar").onclick = fechar;
    modalEl.querySelectorAll(".modal-tab").forEach(btn => {
      btn.onclick = () => {
        abaAtual = btn.dataset.tab;
        modalEl.querySelectorAll(".modal-tab").forEach(b => b.classList.toggle("ativo", b === btn));
        renderizarConteudo();
      };
    });

    window.addEventListener("keydown", e => {
      if (e.key === "Escape" && modalEl.classList.contains("aberto")) {
        e.stopPropagation();
        fechar();
      }
    }, true);

    return modalEl;
  }

  function gerarResumoAmigavel(a, papel) {
    if (a.summary && a.summary.trim().length > 0) {
      return a.summary;
    }
    const nomeLimpo = a.name
      .replace(/_/g, " ")
      .replace(/\b(view|dialog|widget|service|provider|controller|helper|model)\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();
    const alvo = nomeLimpo || a.name.replace(/_/g, " ");
    if (a.layer === "views") return `Tela responsável por exibir e organizar “${alvo}” dentro do módulo ${a.mod}.`;
    if (a.layer === "dialogs") return `Janela flutuante (diálogo) usada para ações e confirmações ligadas a “${alvo}”.`;
    if (a.layer === "widgets") return `Componente visual que desenha a parte de “${alvo}” dentro das telas do módulo ${a.mod}.`;
    if (a.layer === "state") return `Controlador que guarda e atualiza o estado de “${alvo}” enquanto você navega.`;
    if (a.layer === "services") return `Serviço de bastidores que executa regras, gravações e sincronizações de “${alvo}”.`;
    if (a.layer === "models") return `Definição dos dados (campos e formato JSON/SQLite) de “${alvo}”.`;
    return papel.explicacao;
  }

  function renderizarAbaDidatica(body) {
    const a = arquivoAtual;
    const papel = PAPEL_DIDATICO[a.layer] || PAPEL_DIDATICO.outros;
    const papelTitulo = isEn() ? papel.tituloEn : papel.titulo;
    const papelExp = isEn() ? papel.explicacaoEn : papel.explicacao;
    const resumo = gerarResumoAmigavel(a, papel);
    const resumoLongo = resumo.length > 200;
    const techDoc = (a.techDoc && a.techDoc.trim().length > 0) ? a.techDoc.trim() : "";
    const classes = Array.isArray(a.classes) ? a.classes : [];
    const metodos = Array.isArray(a.methods) ? a.methods : [];
    const textos = Array.isArray(a.texts) ? a.texts : [];
    const tabelas = Array.isArray(a.tables) ? a.tables : [];
    const endpoints = Array.isArray(a.endpoints) ? a.endpoints : [];
    const ehVisual = a.layer === "views" || a.layer === "widgets" || a.layer === "dialogs";

    const saudeTxt = a.lines > 800
      ? tr("Grande (acima de 800 linhas) — bom candidato para dividir em arquivos menores.", "Large (over 800 lines) — good candidate to split into smaller files.")
      : (a.lines > 500
        ? tr("Médio (500 a 800 linhas) — vale ficar atento ao crescimento.", "Medium (500 to 800 lines) — worth monitoring growth.")
        : tr("Saudável (até 500 linhas) — fácil de ler e manter.", "Healthy (up to 500 lines) — easy to read and maintain."));

    const origemBadge = a.curated
      ? `<span class="did-origin-badge">${tr("Guia para leigos", "Plain-language guide")}</span>`
      : (techDoc === "" && a.summary ? `<span class="did-origin-badge">${tr("Doc. do código", "Source doc")}</span>` : "");

    const previaTelaHtml = ehVisual ? `
      <div class="did-section">
        <div class="insp-sec-title"><span>${tr("Prévia esquemática da tela", "Schematic screen preview")}</span><span>${papel.badge}</span></div>
        <div class="screen-mock">
          <div class="screen-mock-bar">
            <span class="mock-dots"><i></i><i></i><i></i></span>
            <span class="mock-title">${escaparHtml(a.file)}</span>
          </div>
          <div class="screen-mock-content">
            ${textos.length ? `
              <p class="mock-hint">${tr("Textos e rótulos reais encontrados neste arquivo:", "Real labels found in this file:")}</p>
              <div class="mock-pills">
                ${textos.map(t => `<span class="mock-pill">${escaparHtml(t)}</span>`).join("")}
              </div>
            ` : `
              <p class="mock-hint">${tr("Este componente monta o layout visual usando dados dinâmicos e widgets filhos (sem textos fixos diretos neste arquivo).", "This component builds its layout dynamically from child widgets (no hardcoded text in this file).")}</p>
            `}
            <div class="mock-actions-row">
              <button type="button" class="pill-btn ativo" id="btnVerCodigoFromMock">${tr("Abrir código real desta tela →", "Open real source code →")}</button>
            </div>
          </div>
        </div>
      </div>
    ` : "";

    const techDocHtml = techDoc ? `
      <details class="did-accordion">
        <summary class="did-accordion-sum">
          <span>${tr("Documentação técnica original do arquivo (.dart)", "Original technical documentation (.dart)")}</span>
          <span class="did-accordion-hint">${tr("Expandir", "Expand")}</span>
        </summary>
        <div class="did-accordion-body">
          <p class="did-text-sub" style="margin-top:0;">${escaparHtml(techDoc)}</p>
        </div>
      </details>
    ` : "";

    const infraHtml = (tabelas.length || endpoints.length) ? `
      <div class="did-section">
        <div class="insp-sec-title"><span>${tr("Onde grava e como conversa", "Storage and network")}</span><span>${tabelas.length + endpoints.length}</span></div>
        <div class="did-infra-grid">
          ${tabelas.length ? `
            <div class="did-infra-box">
              <div class="stat-label">${tr("Tabelas SQLite", "SQLite tables")} (${tabelas.length})</div>
              <div class="layer-chips" style="margin-top:8px;">
                ${tabelas.map(t => `<span class="mock-pill mono">${escaparHtml(t)}</span>`).join("")}
              </div>
            </div>
          ` : ""}
          ${endpoints.length ? `
            <div class="did-infra-box">
              <div class="stat-label">${tr("Rotas da Rede Local", "Local network routes")} (${endpoints.length})</div>
              <div class="layer-chips" style="margin-top:8px;">
                ${endpoints.map(ep => `<span class="mock-pill mono">${escaparHtml(ep)}</span>`).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    ` : "";

    body.innerHTML = `
      <div class="did-grid">
        <div class="did-card did-card-destaque">
          <div class="did-label-row">
            <div class="did-label" style="margin-bottom:0;">${tr("Em português simples", "Plain language")} · ${papelTitulo}</div>
            ${origemBadge}
          </div>
          <p id="didResumoTexto" class="did-text-lg ${resumoLongo ? "recolhido" : ""}">${escaparHtml(resumo)}</p>
          ${resumoLongo ? `
            <button id="btnToggleDidResumo" class="btn-ler-mais" type="button" aria-expanded="false">
              ${tr("Ler descrição completa ↓", "Read full description ↓")}
            </button>
          ` : ""}
          <p class="did-text-sub">${escaparHtml(papelExp)}</p>
        </div>

        <div class="did-stats-row">
          <div class="stat-box">
            <div class="stat-label">${tr("Tamanho", "Size")}</div>
            <div class="stat-val">${a.lines.toLocaleString(isEn() ? "en-US" : "pt-BR")} ${tr("linhas", "lines")}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">${tr("Usa outros arquivos", "Imports")}</div>
            <div class="stat-val">${a.outDeps.length}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">${tr("Usado por", "Imported by")}</div>
            <div class="stat-val">${a.inDeps.length}</div>
          </div>
        </div>

        <div class="did-note ${a.lines > 800 ? "perigo" : ""}">
          <strong>${tr("Saúde modular:", "Modular health:")}</strong> ${escaparHtml(saudeTxt)}
        </div>

        ${techDocHtml}

        ${previaTelaHtml}

        ${infraHtml}

        ${classes.length ? `
          <div class="did-section">
            <div class="insp-sec-title"><span>${tr("Peças principais dentro deste arquivo", "Main classes inside this file")}</span><span>${classes.length}</span></div>
            <div class="layer-chips">
              ${classes.map(c => `<span class="mock-pill mono">${escaparHtml(c)}</span>`).join("")}
            </div>
          </div>
        ` : ""}

        ${metodos.length ? `
          <div class="did-section">
            <div class="insp-sec-title"><span>${tr("Principais funções públicas", "Main public functions")}</span><span>${metodos.length}</span></div>
            <div class="layer-chips">
              ${metodos.map(fn => `<span class="mock-pill mono">${escaparHtml(fn)}()</span>`).join("")}
            </div>
          </div>
        ` : ""}

        <div class="did-section">
          <div class="insp-sec-title"><span>${tr("Dica de leitura", "Reading tip")}</span></div>
          <p class="did-text-sub">
            ${isEn()
              ? `No coding knowledge required: switch to the <strong>Source code (.dart)</strong> tab above to inspect every real line with search, or click <strong>Open on GitHub</strong> to view its history.`
              : `Não precisa saber programar para explorar: use a aba <strong>Código-fonte (.dart)</strong> acima se quiser conferir cada linha real com cores e busca interna, ou clique em <strong>Abrir no GitHub</strong> para ver o histórico de alterações.`}
          </p>
        </div>
      </div>
    `;

    const btnToggle = body.querySelector("#btnToggleDidResumo");
    const resumoEl = body.querySelector("#didResumoTexto");
    if (btnToggle && resumoEl) {
      btnToggle.onclick = () => {
        const expandido = !resumoEl.classList.contains("recolhido");
        resumoEl.classList.toggle("recolhido", expandido);
        btnToggle.setAttribute("aria-expanded", String(!expandido));
        btnToggle.textContent = expandido ? tr("Ler descrição completa ↓", "Read full description ↓") : tr("Recolher texto ↑", "Show less ↑");
      };
    }

    const btnMock = body.querySelector("#btnVerCodigoFromMock");
    if (btnMock) {
      btnMock.onclick = () => {
        abaAtual = "codigo";
        modalEl.querySelectorAll(".modal-tab").forEach(b => b.classList.toggle("ativo", b.dataset.tab === "codigo"));
        renderizarConteudo();
      };
    }
  }

  async function renderizarAbaCodigo(body) {
    const a = arquivoAtual;
    body.innerHTML = `<div class="code-loading">Carregando código-fonte real de <span class="mono">${escaparHtml(a.file)}</span>...</div>`;

    try {
      await carregarCodigoModulo(a.mod);
    } catch (err) {
      body.innerHTML = `
        <div class="did-note perigo">
          Não foi possível carregar o pacote local de código (${escaparHtml(err.message)}).
          Rode <span class="mono">atualizar_mapa.ps1</span> ou use o botão <strong>Abrir no GitHub</strong> acima.
        </div>
      `;
      return;
    }

    const bruto = window.NOUS_MAPA_CODIGOS?.[a.id];
    if (typeof bruto !== "string") {
      body.innerHTML = `<div class="did-note perigo">Código não encontrado no pacote local. Rode <span class="mono">atualizar_mapa.ps1</span>.</div>`;
      return;
    }

    const linhas = bruto.split(/\r?\n/);

    body.innerHTML = `
      <div class="code-toolbar">
        <input id="codeSearchInput" type="text" class="code-search" placeholder="Buscar texto dentro deste arquivo..." value="${escaparHtml(termoBuscaCodigo)}" />
        <div class="code-toolbar-right">
          <span id="codeMatchInfo" class="code-meta">${linhas.length} linhas</span>
          <button id="btnCopiarCodigo" class="pill-btn" type="button">Copiar código</button>
        </div>
      </div>
      <div id="codeScrollBox" class="code-viewer scroll-oculto"></div>
    `;

    const scrollBox = body.querySelector("#codeScrollBox");
    const matchInfo = body.querySelector("#codeMatchInfo");
    const searchInput = body.querySelector("#codeSearchInput");
    const btnCopiar = body.querySelector("#btnCopiarCodigo");

    const desenharLinhas = () => {
      const q = termoBuscaCodigo.trim().toLowerCase();
      let matches = 0;
      const html = linhas.map((ln, idx) => {
        const hit = q.length > 0 && ln.toLowerCase().includes(q);
        if (hit) matches++;
        return `<div class="code-line ${hit ? "hit" : ""}"><span class="ln">${idx + 1}</span><span class="lc">${destacarDart(ln)}</span></div>`;
      }).join("");
      scrollBox.innerHTML = html;
      matchInfo.textContent = q
        ? `${matches} ocorrência(s) em ${linhas.length} linhas`
        : `${linhas.length} linhas`;
    };

    desenharLinhas();

    searchInput.addEventListener("input", () => {
      termoBuscaCodigo = searchInput.value;
      desenharLinhas();
    });

    btnCopiar.onclick = async () => {
      try {
        await navigator.clipboard.writeText(bruto);
        btnCopiar.textContent = "Copiado ✓";
        setTimeout(() => { btnCopiar.textContent = "Copiar código"; }, 1800);
      } catch (_) {
        btnCopiar.textContent = "Falha ao copiar";
        setTimeout(() => { btnCopiar.textContent = "Copiar código"; }, 1800);
      }
    };
  }

  function renderizarConteudo() {
    if (!modalEl || !arquivoAtual) return;
    const body = modalEl.querySelector("#modalBody");
    if (abaAtual === "didatico") {
      renderizarAbaDidatica(body);
    } else {
      renderizarAbaCodigo(body);
    }
  }

  function abrir(arquivo, tabInicial = "didatico") {
    if (!arquivo) return;
    garantirModal();
    arquivoAtual = arquivo;
    abaAtual = tabInicial;
    termoBuscaCodigo = "";

    const papel = PAPEL_DIDATICO[arquivo.layer] || PAPEL_DIDATICO.outros;
    modalEl.querySelector("#modalArqKicker").textContent = `${papel.badge} · ${isEn() ? papel.tituloEn : papel.titulo} · ${arquivo.mod}`;
    modalEl.querySelector("#modalArqTitulo").textContent = arquivo.file;
    modalEl.querySelector("#modalArqCaminho").textContent = `lib/src/${arquivo.id}`;
    modalEl.querySelector("#modalLinkGithub").textContent = tr("Abrir no GitHub ↗", "Open on GitHub ↗");
    modalEl.querySelector("#modalLinkGithub").href = `https://github.com/NousStudios/nous/blob/main/lib/src/${arquivo.id}`;

    const tabDid = modalEl.querySelector(".modal-tab[data-tab='didatico']");
    const tabCod = modalEl.querySelector(".modal-tab[data-tab='codigo']");
    if (tabDid) tabDid.textContent = tr("Visão didática (leigos)", "Plain-language view");
    if (tabCod) tabCod.textContent = tr("Código-fonte (.dart)", "Source code (.dart)");

    modalEl.querySelectorAll(".modal-tab").forEach(b => b.classList.toggle("ativo", b.dataset.tab === abaAtual));

    modalEl.classList.add("aberto");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    renderizarConteudo();
  }

  window.addEventListener("nous-lang-change", () => {
    if (modalEl && modalEl.classList.contains("aberto") && arquivoAtual) {
      abrir(arquivoAtual, abaAtual);
    }
  });

  function fechar() {
    if (!modalEl) return;
    modalEl.classList.remove("aberto");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  window.NousVisualizador = {
    abrir,
    fechar,
    estaAberto: () => Boolean(modalEl && modalEl.classList.contains("aberto")),
    configurar: opts => { callbacks = { ...callbacks, ...opts }; }
  };
})();
