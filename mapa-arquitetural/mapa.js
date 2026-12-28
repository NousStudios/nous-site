(() => {
  const META = window.NOUS_MAPA_META || {};
  const MODULOS = window.NOUS_MAPA_MODULOS || [];
  const ARQUIVOS = window.NOUS_MAPA_ARQUIVOS || [];

  const getLang = () => (localStorage.getItem("nous_site_lang") === "en" ? "en" : "pt");
  const isEn = () => getLang() === "en";
  const tr = (pt, en) => (isEn() ? en : pt);
  const fmtNum = (n) => Number(n || 0).toLocaleString(isEn() ? "en-US" : "pt-BR");

  const CAMADAS = {
    views:    { label: "Telas",     labelEn: "Screens",    curto: "VIEWS",    estilo: "solido" },
    widgets:  { label: "Widgets",   labelEn: "Widgets",    curto: "WIDGETS",  estilo: "anel" },
    dialogs:  { label: "Diálogos",  labelEn: "Dialogs",    curto: "DIALOGS",  estilo: "pontilhado" },
    state:    { label: "Estado",    labelEn: "State",      curto: "ESTADO",   estilo: "duplo" },
    services: { label: "Serviços",  labelEn: "Services",   curto: "SERVICES", estilo: "brilho" },
    models:   { label: "Modelos",   labelEn: "Models",     curto: "MODELS",   estilo: "anel-fino" },
    outros:   { label: "Outros",    labelEn: "Other",      curto: "OUTROS",   estilo: "sutil" }
  };
  const layerLabel = (k) => {
    const c = CAMADAS[k];
    if (!c) return k;
    return isEn() ? c.labelEn : c.label;
  };
  const ORDEM_CAMADAS = ["views", "widgets", "dialogs", "state", "services", "models", "outros"];

  // Indexação rápida
  const modMap = new Map();
  const arqMap = new Map();
  const arqsPorMod = new Map();
  const modArestas = [];

  MODULOS.forEach(m => {
    modMap.set(m.id, {
      ...m,
      x: 0, y: 0,
      r: Math.max(22, Math.min(48, 16 + Math.sqrt(m.files) * 1.55)),
      inEdges: [],
      outEdges: []
    });
    arqsPorMod.set(m.id, []);
  });

  MODULOS.forEach(m => {
    const src = modMap.get(m.id);
    Object.entries(m.deps || {}).forEach(([tgtId, peso]) => {
      const tgt = modMap.get(tgtId);
      if (!tgt) return;
      modArestas.push({ from: src.id, to: tgt.id, peso });
      src.outEdges.push({ id: tgt.id, name: tgt.name, peso });
      tgt.inEdges.push({ id: src.id, name: src.name, peso });
    });
  });

  ARQUIVOS.forEach(a => {
    const item = { ...a, inDeps: [], outDeps: Array.isArray(a.deps) ? a.deps : [] };
    arqMap.set(item.id, item);
    if (arqsPorMod.has(item.mod)) arqsPorMod.get(item.mod).push(item);
  });

  arqMap.forEach(a => {
    a.outDeps.forEach(tgtId => {
      const tgt = arqMap.get(tgtId);
      if (tgt) tgt.inDeps.push(a.id);
    });
  });

  // Posições orbitais do Nível 1 (Ecossistema)
  function layoutModulos() {
    const pdv = modMap.get("features/pdv");
    if (pdv) { pdv.x = 0; pdv.y = 0; }
    const feats = MODULOS.filter(m => m.group === "feature" && m.id !== "features/pdv");
    const cores = MODULOS.filter(m => m.group === "core");

    feats.forEach((m, i) => {
      const a = (i / Math.max(1, feats.length)) * Math.PI * 2 - Math.PI / 2;
      const n = modMap.get(m.id);
      n.x = Math.cos(a) * 185;
      n.y = Math.sin(a) * 165;
    });

    cores.forEach((m, i) => {
      const a = (i / Math.max(1, cores.length)) * Math.PI * 2 - Math.PI / 3.2;
      const n = modMap.get(m.id);
      n.x = Math.cos(a) * 315;
      n.y = Math.sin(a) * 245;
    });
  }
  layoutModulos();

  // Layout em constelação de clusters por camada para o Nível 2 (Arquivo por Arquivo)
  function calcularLayoutArquivos(modId) {
    const lista = arqsPorMod.get(modId) || [];
    const porCamada = new Map();
    ORDEM_CAMADAS.forEach(c => porCamada.set(c, []));
    lista.forEach(a => {
      const k = porCamada.has(a.layer) ? a.layer : "outros";
      porCamada.get(k).push(a);
    });

    const gruposAtivos = ORDEM_CAMADAS
      .map(k => ({ key: k, itens: porCamada.get(k) }))
      .filter(g => g.itens.length > 0);

    const nodes = [];
    const nodeMap = new Map();
    const clusters = [];

    // Calcula raio de cada cluster baseado na quantidade de arquivos (Phyllotaxis)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const specs = gruposAtivos.map(g => {
      const n = g.itens.length;
      const passo = n > 80 ? 19 : (n > 25 ? 23 : 29);
      const raio = Math.max(58, Math.sqrt(n) * passo + 28);
      return { ...g, passo, raio };
    });

    if (specs.length === 1) {
      specs[0].cx = 0;
      specs[0].cy = 0;
    } else {
      // Calcula perímetro mínimo para nenhum cluster encostar no vizinho
      const folga = 44;
      const perimetro = specs.reduce((acc, s) => acc + s.raio * 2 + folga, 0);
      const raioOrbita = Math.max(150, perimetro / (Math.PI * 2));
      let angAtual = -Math.PI / 2;
      specs.forEach(s => {
        const arco = (s.raio * 2 + folga) / raioOrbita;
        const angCentro = angAtual + arco / 2;
        s.cx = Math.cos(angCentro) * raioOrbita;
        s.cy = Math.sin(angCentro) * raioOrbita;
        angAtual += arco;
      });
    }

    specs.forEach(s => {
      clusters.push({
        key: s.key,
        label: CAMADAS[s.key]?.curto || s.key.toUpperCase(),
        count: s.itens.length,
        cx: s.cx,
        cy: s.cy,
        r: s.raio
      });

      // Ordena arquivos mais relevantes (mais conexões + linhas) para o centro do cluster
      const ordenados = [...s.itens].sort((a, b) => {
        const scoreA = (a.inDeps.length + a.outDeps.length) * 40 + a.lines;
        const scoreB = (b.inDeps.length + b.outDeps.length) * 40 + b.lines;
        return scoreB - scoreA;
      });

      ordenados.forEach((a, idx) => {
        const dist = idx === 0 ? 0 : Math.sqrt(idx) * s.passo * 0.92;
        const ang = idx * goldenAngle;
        const x = s.cx + Math.cos(ang) * dist;
        const y = s.cy + Math.sin(ang) * dist;
        const r = Math.max(4.5, Math.min(13.5, 4.2 + Math.sqrt(a.lines) * 0.31));
        const node = { ...a, x, y, r };
        nodes.push(node);
        nodeMap.set(a.id, node);
      });
    });

    const edges = [];
    nodes.forEach(src => {
      src.outDeps.forEach(tgtId => {
        if (nodeMap.has(tgtId)) {
          edges.push({ from: src.id, to: tgtId });
        }
      });
    });

    // Bounding box para auto-fit perfeito
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    clusters.forEach(c => {
      minX = Math.min(minX, c.cx - c.r - 30);
      maxX = Math.max(maxX, c.cx + c.r + 30);
      minY = Math.min(minY, c.cy - c.r - 36);
      maxY = Math.max(maxY, c.cy + c.r + 30);
    });
    if (!isFinite(minX)) { minX = -200; maxX = 200; minY = -200; maxY = 200; }

    return { modId, nodes, nodeMap, clusters, edges, bounds: { minX, maxX, minY, maxY } };
  }

  // Estado da interface e câmera
  const estado = {
    nivel: "modulos", // "modulos" | "arquivos"
    modSelecionado: modMap.has("features/pdv") ? "features/pdv" : (MODULOS[0]?.id || null),
    modAberto: null,
    arqSelecionado: null,
    hoverId: null,
    filtroNivel1: "todos", // todos | feature | core
    filtroNivel2: "todos", // todos | models | state | services | views | widgets | dialogs | grandes
    termoBusca: "",
    cenaArquivos: null
  };

  const cam = { x: 0, y: 0, zoom: 1, alvoX: 0, alvoY: 0, alvoZoom: 1 };
  let animFrame = null;
  let transicao = null; // { tipo: 'entrar'|'sair', inicio, duracao, alvoMod, ox, oy, or, trocou }

  // Elementos DOM
  const canvas = document.getElementById("grafo");
  const ctx = canvas.getContext("2d");
  const stageShell = document.getElementById("stageShell");
  const breadcrumbEl = document.getElementById("breadcrumb");
  const filterPillsEl = document.getElementById("filterPills");
  const inspectorEl = document.getElementById("inspector");
  const legendBoxEl = document.getElementById("legendBox");
  const stageHintEl = document.getElementById("stageHint");
  const btnVoltarStage = document.getElementById("btnVoltarStage");
  const buscaInput = document.getElementById("busca");
  const searchResultsEl = document.getElementById("searchResults");

  // Helper seguro para evitar quebra de HTML com genericos (<T>) ou aspas em docs
  function escaparHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Preenche KPIs e Meta (reexecutado ao trocar idioma)
  function atualizarMetasTopo() {
    setTxt("metaVersao", META.versao ? `v${META.versao}` : "Nous");
    setTxt("metaData", META.geradoEm ? tr(`Atualizado em ${META.geradoEm}`, `Updated ${META.geradoEm}`) : "");
    setTxt("kpiModulos", fmtNum(META.totalModulos || MODULOS.length));
    setTxt("kpiArquivos", fmtNum(META.totalArquivos || ARQUIVOS.length));
    setTxt("kpiLinhas", fmtNum(META.totalLinhas || 0));
    setTxt("kpiConexoes", fmtNum(META.totalConexoesArquivos || modArestas.length));

    setTxt("kpiTabelas", fmtNum(META.totalTabelasSqlite || 0));
    setTxt("kpiEndpoints", fmtNum(META.totalEndpointsApi || 0));
    setTxt("kpiEventosWs", fmtNum(META.totalEventosWs || 0));
    setTxt("kpiTestes", fmtNum(META.totalArquivosTeste || 0));
    setTxt("kpiSaudePct", `${(isEn() ? pctSaudaveis.toString() : pctSaudaveis.toLocaleString("pt-BR"))}%`);
    setTxt("stackSdkMeta", META.sdkDart ? tr(`(SDK ${META.sdkDart} · ${META.totalDepsDiretas || 0} pacotes)`, `(SDK ${META.sdkDart} · ${META.totalDepsDiretas || 0} packages)`) : "");

    const resumoTecEl = document.getElementById("resumoTecnicoRapido");
    if (resumoTecEl) {
      const linTotal = fmtNum(META.totalLinhasComMain || META.totalLinhas || 0);
      const arqTotal = fmtNum(META.totalArquivosComMain || META.totalArquivos || 0);
      const casos = fmtNum(META.totalCasosTeste || 0);
      resumoTecEl.innerHTML = isEn()
        ? `Flutter and Dart in a <strong>feature-first</strong> architecture (<strong>${arqTotal}</strong> files, <strong>${linTotal}</strong> lines including <code>main.dart</code>), state via <code>Provider</code>, local SQLite WAL with <strong>${META.totalTabelasSqlite || 0}</strong> tables, <strong>${META.totalEndpointsApi || 0}</strong> REST and WebSocket routes, <strong>${META.totalEventosWs || 0}</strong> real-time events, and <strong>${META.totalArquivosTeste || 0}</strong> test files (${casos} cases).`
        : `Flutter e Dart em arquitetura <strong>feature-first</strong> (<strong>${arqTotal}</strong> arquivos, <strong>${linTotal}</strong> linhas incluindo <code>main.dart</code>), estado via <code>Provider</code>, banco SQLite WAL local com <strong>${META.totalTabelasSqlite || 0}</strong> tabelas, <strong>${META.totalEndpointsApi || 0}</strong> rotas REST e WebSocket, <strong>${META.totalEventosWs || 0}</strong> eventos em tempo real e <strong>${META.totalArquivosTeste || 0}</strong> arquivos de teste (${casos} casos).`;
    }
  }

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const saude = META.saude || {
    saudaveis: ARQUIVOS.filter(a => a.lines <= 500).length,
    atencao: ARQUIVOS.filter(a => a.lines > 500 && a.lines <= 800).length,
    acimaTeto: ARQUIVOS.filter(a => a.lines > 800).length
  };
  const totalArqBase = Math.max(1, META.totalArquivos || ARQUIVOS.length);
  const pctSaudaveis = Math.round((saude.saudaveis / totalArqBase) * 1000) / 10;
  atualizarMetasTopo();

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  }

  function calcularFitCamera(bounds) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 800);
    const h = Math.max(320, rect.height || 640);
    const bw = Math.max(200, bounds.maxX - bounds.minX);
    const bh = Math.max(200, bounds.maxY - bounds.minY);
    const z = Math.min((w - 84) / bw, (h - 96) / bh, 1.35);
    return {
      x: (bounds.minX + bounds.maxX) / 2,
      y: (bounds.minY + bounds.maxY) / 2,
      zoom: Math.max(0.22, z)
    };
  }

  function enquadrarAtual(instantaneo = false) {
    let alvo;
    if (estado.nivel === "modulos") {
      alvo = calcularFitCamera({ minX: -390, maxX: 390, minY: -310, maxY: 310 });
    } else if (estado.cenaArquivos) {
      const f = estado.filtroNivel2;
      if (f !== "todos" && f !== "grandes") {
        const cl = estado.cenaArquivos.clusters.find(c => c.key === f);
        if (cl) {
          alvo = calcularFitCamera({
            minX: cl.cx - cl.r - 36,
            maxX: cl.cx + cl.r + 36,
            minY: cl.cy - cl.r - 42,
            maxY: cl.cy + cl.r + 36
          });
        }
      }
      if (!alvo) alvo = calcularFitCamera(estado.cenaArquivos.bounds);
    } else {
      alvo = { x: 0, y: 0, zoom: 1 };
    }
    cam.alvoX = alvo.x;
    cam.alvoY = alvo.y;
    cam.alvoZoom = alvo.zoom;
    if (instantaneo) {
      cam.x = alvo.x;
      cam.y = alvo.y;
      cam.zoom = alvo.zoom;
    }
    pedirFrame();
  }

  // Transição cinematográfica: clicar na bolinha amplia até abrir arquivo por arquivo
  function entrarNoModulo(modId, focarArquivoId = null) {
    const mod = modMap.get(modId);
    if (!mod) return;
    estado.modSelecionado = modId;

    if (estado.nivel === "arquivos" && estado.modAberto === modId) {
      if (focarArquivoId) selecionarEFocarArquivo(focarArquivoId);
      return;
    }

    const origem = { x: mod.x, y: mod.y, r: mod.r };
    const cena = calcularLayoutArquivos(modId);

    // Se já estava em outro módulo, troca direto com zoom suave
    if (estado.nivel === "arquivos") {
      estado.modAberto = modId;
      estado.cenaArquivos = cena;
      estado.arqSelecionado = focarArquivoId || null;
      estado.filtroNivel2 = "todos";
      estado.hoverId = null;
      const fit = calcularFitCamera(cena.bounds);
      cam.x = fit.x;
      cam.y = fit.y;
      cam.zoom = fit.zoom * 0.72;
      cam.alvoX = fit.x;
      cam.alvoY = fit.y;
      cam.alvoZoom = fit.zoom;
      if (focarArquivoId) selecionarEFocarArquivo(focarArquivoId, false);
      atualizarChrome();
      pedirFrame();
      return;
    }

    // Do Nível 1 -> Nível 2: zoom-in cinematográfico dentro da bolinha clicada
    transicao = {
      tipo: "entrar",
      inicio: performance.now(),
      duracao: 540,
      modId,
      cena,
      focarArquivoId,
      ox: origem.x,
      oy: origem.y,
      or: origem.r,
      startCamX: cam.x,
      startCamY: cam.y,
      startCamZoom: cam.zoom,
      trocou: false
    };
    pedirFrame();
  }

  function voltarAoEcossistema() {
    if (estado.nivel !== "modulos") {
      const modId = estado.modAberto;
      const mod = modMap.get(modId);
      estado.nivel = "modulos";
      estado.modAberto = null;
      estado.arqSelecionado = null;
      estado.hoverId = null;
      estado.cenaArquivos = null;

      const fit = calcularFitCamera({ minX: -390, maxX: 390, minY: -310, maxY: 310 });
      cam.x = mod ? mod.x : 0;
      cam.y = mod ? mod.y : 0;
      cam.zoom = fit.zoom * 2.2;
      cam.alvoX = fit.x;
      cam.alvoY = fit.y;
      cam.alvoZoom = fit.zoom;

      atualizarChrome();
      pedirFrame();
    }
  }

  function selecionarEFocarArquivo(arqId, animar = true) {
    if (!estado.cenaArquivos) return;
    const node = estado.cenaArquivos.nodeMap.get(arqId);
    if (!node) return;
    estado.arqSelecionado = arqId;
    cam.alvoX = node.x;
    cam.alvoY = node.y;
    cam.alvoZoom = Math.max(cam.alvoZoom, 1.55);
    if (!animar) {
      cam.x = cam.alvoX;
      cam.y = cam.alvoY;
      cam.zoom = cam.alvoZoom;
    }
    atualizarInspector();
    atualizarBreadcrumb();
    pedirFrame();
  }

  // Conversão tela <-> mundo
  function mundoParaTela(wx, wy) {
    const rect = canvas.getBoundingClientRect();
    const cx = (rect.width || 800) / 2;
    const cy = (rect.height || 640) / 2;
    return {
      x: cx + (wx - cam.x) * cam.zoom,
      y: cy + (wy - cam.y) * cam.zoom
    };
  }

  function telaParaMundo(sx, sy) {
    const rect = canvas.getBoundingClientRect();
    const cx = (rect.width || 800) / 2;
    const cy = (rect.height || 640) / 2;
    return {
      x: (sx - cx) / cam.zoom + cam.x,
      y: (sy - cy) / cam.zoom + cam.y
    };
  }

  function moduloVisivel(m) {
    if (estado.filtroNivel1 !== "todos" && m.group !== estado.filtroNivel1) return false;
    return true;
  }

  function arquivoVisivel(a) {
    if (estado.filtroNivel2 === "grandes") return a.lines > 500;
    if (estado.filtroNivel2 !== "todos" && a.layer !== estado.filtroNivel2) return false;
    return true;
  }

  // Loop de renderização com animação suave
  function pedirFrame() {
    if (!animFrame) {
      animFrame = requestAnimationFrame(tick);
    }
  }

  function tick(agora) {
    animFrame = null;
    let precisaOutro = false;

    if (transicao) {
      const p = Math.min(1, (agora - transicao.inicio) / transicao.duracao);
      if (p < 0.48) {
        const e = easeOutCubic(p / 0.48);
        cam.x = transicao.startCamX + (transicao.ox - transicao.startCamX) * e;
        cam.y = transicao.startCamY + (transicao.oy - transicao.startCamY) * e;
        cam.zoom = transicao.startCamZoom + (transicao.startCamZoom * 3.1 - transicao.startCamZoom) * e;
        cam.alvoX = cam.x;
        cam.alvoY = cam.y;
        cam.alvoZoom = cam.zoom;
        desenhar(1 - e * 0.9, e);
        precisaOutro = true;
      } else {
        if (!transicao.trocou) {
          transicao.trocou = true;
          estado.nivel = "arquivos";
          estado.modAberto = transicao.modId;
          estado.cenaArquivos = transicao.cena;
          estado.arqSelecionado = transicao.focarArquivoId || null;
          estado.filtroNivel2 = "todos";
          estado.hoverId = null;

          const fit = calcularFitCamera(transicao.cena.bounds);
          if (transicao.focarArquivoId && transicao.cena.nodeMap.has(transicao.focarArquivoId)) {
            const fn = transicao.cena.nodeMap.get(transicao.focarArquivoId);
            cam.alvoX = fn.x;
            cam.alvoY = fn.y;
            cam.alvoZoom = 1.55;
            cam.x = fn.x;
            cam.y = fn.y;
            cam.zoom = 0.7;
          } else {
            cam.alvoX = fit.x;
            cam.alvoY = fit.y;
            cam.alvoZoom = fit.zoom;
            cam.x = fit.x;
            cam.y = fit.y;
            cam.zoom = fit.zoom * 0.72;
          }
          atualizarChrome();
        }
        const e2 = easeOutCubic((p - 0.48) / 0.52);
        cam.x += (cam.alvoX - cam.x) * 0.22;
        cam.y += (cam.alvoY - cam.y) * 0.22;
        cam.zoom += (cam.alvoZoom - cam.zoom) * 0.22;
        desenhar(e2, 0);
        if (p < 1) {
          precisaOutro = true;
        } else {
          transicao = null;
          precisaOutro = true;
        }
      }
    } else {
      const dx = cam.alvoX - cam.x;
      const dy = cam.alvoY - cam.y;
      const dz = cam.alvoZoom - cam.zoom;
      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25 || Math.abs(dz) > 0.002) {
        cam.x += dx * 0.18;
        cam.y += dy * 0.18;
        cam.zoom += dz * 0.18;
        precisaOutro = true;
      } else {
        cam.x = cam.alvoX;
        cam.y = cam.alvoY;
        cam.zoom = cam.alvoZoom;
      }
      desenhar(1, 0);
    }

    if (precisaOutro) pedirFrame();
  }

  function redimensionar() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(320, Math.floor(rect.height));
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pedirFrame();
  }

  // Curva Bézier suave entre dois pontos
  function tracoCurvo(x1, y1, x2, y2, curvatura = 0.14) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const cpx = mx - dy * curvatura;
    const cpy = my + dx * curvatura;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cpx, cpy, x2, y2);
    ctx.stroke();
  }

  function desenharEtiqueta(texto, px, py, destaque = false, mono = false) {
    ctx.font = mono
      ? `${destaque ? "600" : "400"} 11px "JetBrains Mono", monospace`
      : `${destaque ? "600" : "400"} ${destaque ? 14 : 13}px "Belleza", Georgia, serif`;
    const m = ctx.measureText(texto);
    const padX = destaque ? 8 : 5;
    const h = destaque ? 20 : 17;
    const w = m.width + padX * 2;
    ctx.fillStyle = destaque ? "rgba(0, 0, 0, 0.90)" : "rgba(0, 0, 0, 0.70)";
    ctx.beginPath();
    ctx.roundRect(px - w / 2, py, w, h, 999);
    ctx.fill();
    if (destaque) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.fillStyle = destaque ? "#ffffff" : "rgba(255, 255, 255, 0.88)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(texto, px, py + h / 2 + 0.5);
  }

  function desenhar(alphaCena = 1, expansaoMod = 0) {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 800;
    const h = rect.height || 640;

    ctx.clearRect(0, 0, w, h);

    // Halo radial central sutil estilo nousstudios.com.br
    const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.52);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.045)");
    grad.addColorStop(0.5, "rgba(255, 255, 255, 0.012)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alphaCena));

    if (estado.nivel === "modulos") {
      desenharNivelModulos(expansaoMod);
    } else {
      desenharNivelArquivos();
    }

    ctx.restore();
  }

  function desenharNivelModulos(expansaoMod) {
    const centro = mundoParaTela(0, 0);

    // Anéis orbitais tracejados estilo Rede Nous (rede.html)
    ctx.save();
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.11)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(centro.x, centro.y, 185 * cam.zoom, 165 * cam.zoom, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.beginPath();
    ctx.ellipse(centro.x, centro.y, 315 * cam.zoom, 245 * cam.zoom, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const focoId = estado.hoverId || estado.modSelecionado;

    // Arestas curvas entre módulos
    modArestas.forEach(e => {
      const a = modMap.get(e.from);
      const b = modMap.get(e.to);
      if (!moduloVisivel(a) || !moduloVisivel(b)) return;
      const p1 = mundoParaTela(a.x, a.y);
      const p2 = mundoParaTela(b.x, b.y);
      const ligada = e.from === focoId || e.to === focoId;

      ctx.save();
      if (ligada) {
        const ehSaida = e.from === focoId;
        ctx.strokeStyle = ehSaida ? "rgba(255, 255, 255, 0.78)" : "rgba(180, 180, 190, 0.42)";
        if (!ehSaida) ctx.setLineDash([4, 4]);
        ctx.lineWidth = Math.max(1.1, Math.min(3.4, 0.9 + e.peso / 48));
      } else {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = 1;
      }
      tracoCurvo(p1.x, p1.y, p2.x, p2.y, 0.12);
      ctx.restore();
    });

    // Nós dos módulos
    modMap.forEach(n => {
      if (!moduloVisivel(n)) return;
      const p = mundoParaTela(n.x, n.y);
      const r = n.r * cam.zoom;
      const isFoco = n.id === focoId;
      const isSel = n.id === estado.modSelecionado;
      const conectado = n.id === focoId || modArestas.some(
        e => (e.from === focoId && e.to === n.id) || (e.to === focoId && e.from === n.id)
      );

      ctx.save();
      ctx.globalAlpha *= conectado ? 1 : 0.28;

      // Halo suave ao destacar
      if (isFoco || isSel) {
        const halo = ctx.createRadialGradient(p.x, p.y, r * 0.4, p.x, p.y, r * 2.2);
        halo.addColorStop(0, "rgba(255, 255, 255, 0.24)");
        halo.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Efeito de anel expandindo durante a transição de entrada
      if (expansaoMod > 0 && transicao && n.id === transicao.modId) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.85 * (1 - expansaoMod)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * (1 + expansaoMod * 3.5), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Corpo do nó (estilo orbital monocromático do Nous)
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = isFoco ? "#141414" : "#050505";
      ctx.fill();

      if (n.group === "feature") {
        ctx.lineWidth = isFoco ? 2.2 : 1.4;
        ctx.strokeStyle = isFoco ? "#ffffff" : "rgba(255, 255, 255, 0.52)";
        ctx.stroke();

        // Anel interno sutil
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(3, r - 4.5), 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = isFoco ? 2 : 1.3;
        ctx.strokeStyle = isFoco ? "#ffffff" : "rgba(163, 163, 163, 0.58)";
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Quantidade de arquivos no centro da bolinha
      if (r > 16) {
        ctx.fillStyle = isFoco ? "#ffffff" : "rgba(255, 255, 255, 0.78)";
        ctx.font = `500 ${Math.max(10, Math.min(13, r * 0.42))}px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(n.files), p.x, p.y + 0.5);
      }

      desenharEtiqueta(n.name, p.x, p.y + r + 7, isFoco, false);
      ctx.restore();
    });
  }

  function desenharNivelArquivos() {
    const cena = estado.cenaArquivos;
    if (!cena) return;

    // 1) Anéis e títulos dos clusters por camada (ordenados do maior para o menor para priorizar rótulos principais)
    const rotulosClustersOcupados = [];
    const clustersOrdenados = [...cena.clusters].sort((a, b) => b.count - a.count);
    clustersOrdenados.forEach(c => {
      if (estado.filtroNivel2 !== "todos" && estado.filtroNivel2 !== "grandes" && c.key !== estado.filtroNivel2) {
        return;
      }
      const p = mundoParaTela(c.cx, c.cy);
      const r = c.r * cam.zoom;

      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.015)";
      ctx.fill();
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulo da camada no topo do cluster (com leve proteção contra sobreposição em telas estreitas)
      const txtCluster = `${c.label} · ${c.count}`;
      ctx.font = `500 10px "JetBrains Mono", monospace`;
      const tw = ctx.measureText(txtCluster).width;
      const ly = p.y - r - 6;
      const rectLbl = { x1: p.x - tw / 2 - 4, x2: p.x + tw / 2 + 4, y1: ly - 12, y2: ly + 2 };
      const bateu = rotulosClustersOcupados.some(
        b => rectLbl.x1 < b.x2 && rectLbl.x2 > b.x1 && rectLbl.y1 < b.y2 && rectLbl.y2 > b.y1
      );
      if (!bateu || estado.filtroNivel2 === c.key) {
        rotulosClustersOcupados.push(rectLbl);
        ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
        ctx.beginPath();
        ctx.roundRect(rectLbl.x1, rectLbl.y1, rectLbl.x2 - rectLbl.x1, rectLbl.y2 - rectLbl.y1, 999);
        ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(txtCluster, p.x, ly);
      }
      ctx.restore();
    });

    const focoId = estado.hoverId || estado.arqSelecionado;
    const conectadosSet = new Set();
    if (focoId) {
      conectadosSet.add(focoId);
      cena.edges.forEach(e => {
        if (e.from === focoId) conectadosSet.add(e.to);
        if (e.to === focoId) conectadosSet.add(e.from);
      });
    }

    // 2) Arestas arquivo <-> arquivo
    cena.edges.forEach(e => {
      const a = cena.nodeMap.get(e.from);
      const b = cena.nodeMap.get(e.to);
      if (!a || !b || !arquivoVisivel(a) || !arquivoVisivel(b)) return;
      const ligada = focoId && (e.from === focoId || e.to === focoId);

      // Para módulos gigantes (ex.: PDV com 428 arquivos), desenha arestas de fundo só com baixa opacidade
      if (!ligada && cena.edges.length > 350 && cam.zoom < 0.75) return;

      const p1 = mundoParaTela(a.x, a.y);
      const p2 = mundoParaTela(b.x, b.y);

      ctx.save();
      if (ligada) {
        const ehSaida = e.from === focoId;
        ctx.strokeStyle = ehSaida ? "rgba(255, 255, 255, 0.85)" : "rgba(180, 180, 195, 0.50)";
        if (!ehSaida) ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.5;
      } else {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
        ctx.lineWidth = 0.8;
      }
      tracoCurvo(p1.x, p1.y, p2.x, p2.y, 0.10);
      ctx.restore();
    });

    // 3) Bolinhas dos arquivos
    const mostrarTodosRotulos = cena.nodes.length <= 32 || cam.zoom >= 1.35;
    const rotulosDestaque = [];

    cena.nodes.forEach(n => {
      if (!arquivoVisivel(n)) return;
      const p = mundoParaTela(n.x, n.y);
      const r = Math.max(3, n.r * cam.zoom);
      const isFoco = n.id === focoId;
      const isConectado = !focoId || conectadosSet.has(n.id);
      const acimaTeto = n.lines > 800;

      ctx.save();
      ctx.globalAlpha *= isConectado ? 1 : 0.2;

      if (isFoco) {
        const halo = ctx.createRadialGradient(p.x, p.y, r * 0.3, p.x, p.y, r * 2.8);
        halo.addColorStop(0, acimaTeto ? "rgba(255, 82, 82, 0.42)" : "rgba(255, 255, 255, 0.32)");
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);

      const est = CAMADAS[n.layer]?.estilo || "anel";
      if (est === "solido") {
        ctx.fillStyle = isFoco ? "#ffffff" : "rgba(255, 255, 255, 0.85)";
        ctx.fill();
      } else {
        ctx.fillStyle = isFoco ? "#1b1b1b" : "#050505";
        ctx.fill();
        if (est === "pontilhado") ctx.setLineDash([2, 2]);
        ctx.lineWidth = isFoco ? 2 : (est === "brilho" ? 1.6 : 1.15);
        ctx.strokeStyle = acimaTeto
          ? "#ff5252"
          : (isFoco ? "#ffffff" : (est === "brilho" ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.45)"));
        ctx.stroke();
        ctx.setLineDash([]);
        if (est === "duplo" && r > 5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
          ctx.fill();
        }
      }

      if (acimaTeto && est === "solido") {
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ff5252";
        ctx.stroke();
      }

      if (isFoco || (focoId && conectadosSet.has(n.id) && conectadosSet.size <= 16)) {
        rotulosDestaque.push({ n, p, r, isFoco });
      } else if (mostrarTodosRotulos) {
        desenharEtiqueta(n.name, p.x, p.y + r + 4, false, true);
      }

      ctx.restore();
    });

    // Desenha rótulos em foco por cima de tudo
    rotulosDestaque.forEach(({ n, p, r, isFoco }) => {
      desenharEtiqueta(isFoco ? `${n.file} · ${n.lines}L` : n.name, p.x, p.y + r + 5, isFoco, true);
    });
  }

  // Hit-testing
  function encontrarAlvo(sx, sy) {
    const m = telaParaMundo(sx, sy);
    if (estado.nivel === "modulos") {
      for (const n of Array.from(modMap.values()).reverse()) {
        if (!moduloVisivel(n)) continue;
        if (Math.hypot(m.x - n.x, m.y - n.y) <= n.r + 6 / cam.zoom) return n;
      }
      return null;
    }
    if (estado.cenaArquivos) {
      for (let i = estado.cenaArquivos.nodes.length - 1; i >= 0; i--) {
        const n = estado.cenaArquivos.nodes[i];
        if (!arquivoVisivel(n)) continue;
        if (Math.hypot(m.x - n.x, m.y - n.y) <= n.r + 5 / cam.zoom) return n;
      }
    }
    return null;
  }

  // Interações de mouse / ponteiro e pinça multi-toque (1 dedo: clique/arrastar; 2 dedos: zoom de pinça + pan)
  let ptr = { ativo: false, movido: false, x0: 0, y0: 0, lastX: 0, lastY: 0, alvo: null };
  const ponteirosAtivos = new Map();
  let pinchEstado = null; // { dist, midX, midY }

  function obterParPinch() {
    const valores = Array.from(ponteirosAtivos.values());
    if (valores.length < 2) return null;
    const p1 = valores[0];
    const p2 = valores[1];
    return {
      dist: Math.max(1, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
      midX: (p1.x + p2.x) / 2,
      midY: (p1.y + p2.y) / 2
    };
  }

  function encerrarPonteiro(e) {
    ponteirosAtivos.delete(e.pointerId);
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

    if (ponteirosAtivos.size >= 2) {
      pinchEstado = obterParPinch();
      return;
    }

    if (pinchEstado) {
      // Saiu da pinça: se restou 1 dedo, retoma pan sem pulo brusco e sem disparar clique
      pinchEstado = null;
      if (ponteirosAtivos.size === 1) {
        const restante = ponteirosAtivos.values().next().value;
        ptr = { ativo: true, movido: true, x0: restante.x, y0: restante.y, lastX: restante.x, lastY: restante.y, alvo: null };
      } else {
        ptr.ativo = false;
        ptr.alvo = null;
      }
      return;
    }

    if (e.type === "pointerup" && ptr.ativo && !ptr.movido) {
      if (ptr.alvo) {
        if (estado.nivel === "modulos") {
          // Clique/toque na bolinha do módulo -> amplia e abre arquivo por arquivo!
          entrarNoModulo(ptr.alvo.id);
        } else {
          estado.arqSelecionado = ptr.alvo.id;
          atualizarInspector();
          atualizarBreadcrumb();
          pedirFrame();
        }
      } else if (estado.nivel === "arquivos" && estado.arqSelecionado) {
        estado.arqSelecionado = null;
        atualizarInspector();
        atualizarBreadcrumb();
        pedirFrame();
      }
    }
    ptr.ativo = false;
    ptr.alvo = null;
  }

  canvas.addEventListener("pointerdown", e => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    ponteirosAtivos.set(e.pointerId, { x: sx, y: sy });
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}

    if (ponteirosAtivos.size >= 2) {
      pinchEstado = obterParPinch();
      ptr.movido = true;
      ptr.alvo = null;
      return;
    }

    const alvo = encontrarAlvo(sx, sy);
    ptr = { ativo: true, movido: false, x0: sx, y0: sy, lastX: sx, lastY: sy, alvo };
  });

  canvas.addEventListener("pointermove", e => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (ponteirosAtivos.has(e.pointerId)) {
      ponteirosAtivos.set(e.pointerId, { x: sx, y: sy });
    }

    // Gesto de pinça com 2 dedos no celular/tablet
    if (ponteirosAtivos.size >= 2) {
      const atual = obterParPinch();
      if (!pinchEstado) {
        pinchEstado = atual;
        return;
      }
      const antes = telaParaMundo(pinchEstado.midX, pinchEstado.midY);
      const escala = atual.dist / pinchEstado.dist;
      const novoZoom = Math.max(0.18, Math.min(5.5, cam.zoom * escala));
      cam.zoom = novoZoom;
      cam.alvoZoom = novoZoom;
      const depois = telaParaMundo(atual.midX, atual.midY);
      cam.x += antes.x - depois.x;
      cam.y += antes.y - depois.y;
      cam.alvoX = cam.x;
      cam.alvoY = cam.y;
      pinchEstado = atual;
      ptr.movido = true;
      pedirFrame();
      return;
    }

    if (ptr.ativo) {
      const dx = sx - ptr.lastX;
      const dy = sy - ptr.lastY;
      if (Math.hypot(sx - ptr.x0, sy - ptr.y0) > 5) ptr.movido = true;

      if (ptr.movido) {
        if (ptr.alvo) {
          ptr.alvo.x += dx / cam.zoom;
          ptr.alvo.y += dy / cam.zoom;
        } else {
          cam.x -= dx / cam.zoom;
          cam.y -= dy / cam.zoom;
          cam.alvoX = cam.x;
          cam.alvoY = cam.y;
        }
        pedirFrame();
      }
      ptr.lastX = sx;
      ptr.lastY = sy;
      return;
    }

    const hit = encontrarAlvo(sx, sy);
    const novoHover = hit ? hit.id : null;
    if (novoHover !== estado.hoverId) {
      estado.hoverId = novoHover;
      canvas.style.cursor = novoHover ? "pointer" : "grab";
      if (estado.nivel === "modulos" && novoHover) {
        estado.modSelecionado = novoHover;
        atualizarInspector();
      }
      pedirFrame();
    }
  });

  canvas.addEventListener("pointerup", encerrarPonteiro);
  canvas.addEventListener("pointercancel", encerrarPonteiro);

  // Zoom suave com scroll focado no ponteiro
  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const antes = telaParaMundo(sx, sy);
    const fator = e.deltaY < 0 ? 1.18 : 0.85;
    const novoZoom = Math.max(0.18, Math.min(5.5, cam.alvoZoom * fator));
    cam.alvoZoom = novoZoom;
    cam.zoom = novoZoom;
    const depois = telaParaMundo(sx, sy);
    cam.x += antes.x - depois.x;
    cam.y += antes.y - depois.y;
    cam.alvoX = cam.x;
    cam.alvoY = cam.y;
    pedirFrame();
  }, { passive: false });

  // Chrome: Breadcrumb, Filtros, Legenda, Inspector
  function atualizarChrome() {
    atualizarBreadcrumb();
    atualizarFiltros();
    atualizarLegenda();
    atualizarInspector();
    btnVoltarStage.classList.toggle("visivel", estado.nivel === "arquivos");
  }

  function atualizarBreadcrumb() {
    const partes = [];
    const ehRaiz = estado.nivel === "modulos";
    partes.push(`<button class="crumb-btn ${ehRaiz ? "ativo" : ""}" data-acao="raiz">${tr(`Ecossistema Nous (${MODULOS.length})`, `Nous Ecosystem (${MODULOS.length})`)}</button>`);

    if (estado.nivel === "arquivos" && estado.modAberto) {
      const m = modMap.get(estado.modAberto);
      partes.push(`<span class="crumb-sep">/</span>`);
      partes.push(`<button class="crumb-btn ${!estado.arqSelecionado ? "ativo" : ""}" data-acao="mod">${m.id} (${m.files} ${tr("arquivos", "files")})</button>`);
    }
    if (estado.arqSelecionado) {
      const a = arqMap.get(estado.arqSelecionado);
      if (a) {
        partes.push(`<span class="crumb-sep">/</span>`);
        partes.push(`<span class="crumb-btn ativo">${a.file}</span>`);
      }
    }
    breadcrumbEl.innerHTML = partes.join("");

    breadcrumbEl.querySelectorAll("[data-acao='raiz']").forEach(b => {
      b.onclick = () => voltarAoEcossistema();
    });
    breadcrumbEl.querySelectorAll("[data-acao='mod']").forEach(b => {
      b.onclick = () => {
        estado.arqSelecionado = null;
        enquadrarAtual();
        atualizarInspector();
        atualizarBreadcrumb();
      };
    });
  }

  function atualizarFiltros() {
    if (estado.nivel === "modulos") {
      const itens = [
        { id: "todos", label: tr("Todos", "All") },
        { id: "feature", label: "Features" },
        { id: "core", label: "Core" }
      ];
      filterPillsEl.innerHTML = itens.map(i =>
        `<button class="pill-btn ${estado.filtroNivel1 === i.id ? "ativo" : ""}" data-f="${i.id}">${i.label}</button>`
      ).join("");
      filterPillsEl.querySelectorAll(".pill-btn").forEach(btn => {
        btn.onclick = () => {
          estado.filtroNivel1 = btn.dataset.f;
          atualizarFiltros();
          pedirFrame();
        };
      });
    } else {
      const mod = modMap.get(estado.modAberto);
      const grandesCount = (arqsPorMod.get(estado.modAberto) || []).filter(a => a.lines > 500).length;
      const itens = [{ id: "todos", label: tr("Todas", "All") }];
      ORDEM_CAMADAS.forEach(k => {
        const q = mod?.layers?.[k] || 0;
        if (q > 0) itens.push({ id: k, label: `${layerLabel(k)} (${q})` });
      });
      if (grandesCount > 0) {
        itens.push({ id: "grandes", label: `> 500L (${grandesCount})`, alerta: true });
      }
      filterPillsEl.innerHTML = itens.map(i =>
        `<button class="pill-btn ${i.alerta ? "alerta" : ""} ${estado.filtroNivel2 === i.id ? "ativo" : ""}" data-f="${i.id}">${i.label}</button>`
      ).join("");
      filterPillsEl.querySelectorAll(".pill-btn").forEach(btn => {
        btn.onclick = () => {
          estado.filtroNivel2 = btn.dataset.f;
          atualizarFiltros();
          enquadrarAtual();
        };
      });
    }
  }

  function atualizarLegenda() {
    if (estado.nivel === "modulos") {
      legendBoxEl.innerHTML = `
        <span class="legend-item"><span class="sym-feature"></span>Feature</span>
        <span class="legend-item"><span class="sym-core"></span>Core</span>
      `;
      stageHintEl.textContent = tr("Clique em um módulo para ampliar e ver arquivo por arquivo", "Click a module to zoom in and explore file by file");
    } else {
      legendBoxEl.innerHTML = `
        <span class="legend-item"><span class="sym-feature"></span>${tr("Arquivo .dart", ".dart file")}</span>
        <span class="legend-item"><span class="sym-danger"></span>${tr("Acima de 800 linhas", "Over 800 lines")}</span>
      `;
      stageHintEl.textContent = tr("Scroll para zoom • Clique em um arquivo para ver conexões • Esc volta", "Scroll to zoom • Click a file to see connections • Esc goes back");
    }
  }

  function atualizarInspector() {
    if (estado.nivel === "modulos") {
      const m = modMap.get(estado.modSelecionado) || modMap.values().next().value;
      if (!m) return;
      const outSorted = [...m.outEdges].sort((a, b) => b.peso - a.peso);
      const inSorted = [...m.inEdges].sort((a, b) => b.peso - a.peso);
      const maxOut = Math.max(1, outSorted[0]?.peso || 1);
      const maxIn = Math.max(1, inSorted[0]?.peso || 1);

      const camadasHtml = ORDEM_CAMADAS
        .filter(k => (m.layers?.[k] || 0) > 0)
        .map(k => `<button class="layer-chip" data-open-layer="${k}">${layerLabel(k)} · ${m.layers[k]}</button>`)
        .join("");

      const modDesc = m.desc || "";
      const modDescLonga = modDesc.length > 135;

      inspectorEl.innerHTML = `
        <div class="insp-head">
          <div class="insp-kicker">${m.group === "feature" ? "Feature" : tr("Núcleo Core", "Core Module")}${m.label && !isEn() ? ` · ${escaparHtml(m.label)}` : ""}</div>
          <div class="insp-title">${escaparHtml(m.id)}</div>
          ${modDesc ? `
            <div id="inspDescTexto" class="insp-desc ${modDescLonga ? "recolhida" : ""}">${escaparHtml(modDesc)}</div>
            ${modDescLonga ? `<button id="btnToggleInspDesc" class="btn-ler-mais-inline" type="button" aria-expanded="false">${tr("Ler mais ↓", "Read more ↓")}</button>` : ""}
          ` : ""}
        </div>

        <button id="btnAbrirMod" class="btn-zoom-cta" type="button">${tr(`Ampliar módulo · Ver ${m.files} arquivos →`, `Expand module · View ${m.files} files →`)}</button>

        <div class="insp-stats">
          <div class="stat-box"><div class="stat-label">${tr("Arquivos", "Files")}</div><div class="stat-val">${fmtNum(m.files)}</div></div>
          <div class="stat-box"><div class="stat-label">${tr("Linhas Dart", "Dart Lines")}</div><div class="stat-val">${fmtNum(m.lines)}</div></div>
        </div>

        <div>
          <div class="insp-sec-title"><span>${tr("Camadas internas", "Internal layers")}</span></div>
          <div class="layer-chips">${camadasHtml}</div>
        </div>

        <div class="insp-sec">
          <div class="insp-sec-title"><span>${tr("Usa / importa", "Uses / imports")}</span><span>${outSorted.length}</span></div>
          <div class="dep-list scroll-oculto">
            ${outSorted.length ? outSorted.map(d => `
              <button class="dep-btn" data-nav-mod="${d.id}">
                <span class="dep-bar" style="width:${Math.round((d.peso / maxOut) * 100)}%"></span>
                <span class="dep-name">${d.id}</span>
                <span class="dep-right">${d.peso}</span>
              </button>
            `).join("") : `<div class="empty-note">${tr("Nenhuma dependência interna.", "No internal dependencies.")}</div>`}
          </div>
        </div>

        <div class="insp-sec">
          <div class="insp-sec-title"><span>${tr("Usado por", "Used by")}</span><span>${inSorted.length}</span></div>
          <div class="dep-list scroll-oculto">
            ${inSorted.length ? inSorted.map(d => `
              <button class="dep-btn" data-nav-mod="${d.id}">
                <span class="dep-bar" style="width:${Math.round((d.peso / maxIn) * 100)}%"></span>
                <span class="dep-name">${d.id}</span>
                <span class="dep-right">${d.peso}</span>
              </button>
            `).join("") : `<div class="empty-note">${tr("Nenhum módulo importa este.", "No module imports this one.")}</div>`}
          </div>
        </div>
      `;

      const btnToggleMod = document.getElementById("btnToggleInspDesc");
      const descModEl = document.getElementById("inspDescTexto");
      if (btnToggleMod && descModEl) {
        btnToggleMod.onclick = () => {
          const recolher = !descModEl.classList.contains("recolhida");
          descModEl.classList.toggle("recolhida", recolher);
          btnToggleMod.setAttribute("aria-expanded", String(!recolher));
          btnToggleMod.textContent = recolher ? tr("Ler mais ↓", "Read more ↓") : tr("Recolher ↑", "Show less ↑");
        };
      }

      document.getElementById("btnAbrirMod").onclick = () => entrarNoModulo(m.id);
      inspectorEl.querySelectorAll("[data-open-layer]").forEach(btn => {
        btn.onclick = () => {
          const lay = btn.dataset.openLayer;
          entrarNoModulo(m.id);
          setTimeout(() => {
            estado.filtroNivel2 = lay;
            atualizarFiltros();
            pedirFrame();
          }, 300);
        };
      });
      inspectorEl.querySelectorAll("[data-nav-mod]").forEach(btn => {
        btn.onclick = () => {
          estado.modSelecionado = btn.dataset.navMod;
          atualizarInspector();
          pedirFrame();
        };
      });
      return;
    }

    // Nível 2: Arquivo selecionado OU resumo do módulo aberto
    if (estado.arqSelecionado) {
      const a = arqMap.get(estado.arqSelecionado);
      if (!a) return;
      const badgeClass = a.lines > 800 ? "perigo" : "";
      const badgeTxt = a.lines > 800
        ? tr("Acima do teto de 800 linhas", "Above 800-line ceiling")
        : (a.lines > 500 ? tr("Atenção · entre 500 e 800 linhas", "Watch · 500 to 800 lines") : tr("Modular · até 500 linhas", "Modular · up to 500 lines"));

      const mkArqItem = id => {
        const alvo = arqMap.get(id);
        if (!alvo) return "";
        const ext = alvo.mod !== a.mod;
        return `
          <button class="dep-btn" data-jump-arq="${alvo.id}">
            <span class="dep-name">${alvo.file}</span>
            <span class="dep-right">
              ${ext ? `<span class="dep-ext-tag">${alvo.mod.replace("features/", "")}</span>` : ""}
              <span>${alvo.lines}L</span>
            </span>
          </button>
        `;
      };

      const papelLabel = (isEn() ? {
        views: "App screen",
        widgets: "Visual component",
        dialogs: "Dialog / Modal",
        state: "Memory / State",
        services: "Background service",
        models: "Data model",
        outros: "Support file"
      } : {
        views: "Tela do app",
        widgets: "Peça visual",
        dialogs: "Janela / Diálogo",
        state: "Memória / Estado",
        services: "Serviço de bastidores",
        models: "Molde de dados",
        outros: "Arquivo de apoio"
      })[a.layer] || a.layer;

      const arqSummary = a.summary || "";
      const arqTechDoc = a.techDoc || "";
      const arqTemExtra = Boolean(arqTechDoc || (a.tables && a.tables.length) || (a.endpoints && a.endpoints.length));
      const arqDescExpansivel = arqSummary.length > 125 || arqTemExtra;

      inspectorEl.innerHTML = `
        <div class="insp-head">
          <div class="insp-kicker">${escaparHtml(papelLabel)} · ${escaparHtml(a.mod)}</div>
          <div class="insp-title mono-sm">${escaparHtml(a.file)}</div>
          <div class="insp-path">lib/src/${escaparHtml(a.id)}</div>
          ${arqSummary ? `
            <div class="insp-desc-wrap">
              <div id="inspDescTexto" class="insp-desc ${arqDescExpansivel ? "recolhida" : ""}">${escaparHtml(arqSummary)}</div>
              <div id="inspDescExtra" class="insp-desc-extra" hidden>
                ${arqTechDoc ? `
                  <div class="insp-sub-kicker">${tr("Documentação técnica (.dart)", "Technical doc (.dart)")}</div>
                  <p class="insp-tech-doc">${escaparHtml(arqTechDoc)}</p>
                ` : ""}
                ${(a.tables && a.tables.length) ? `
                  <div class="insp-sub-kicker">${tr("Tabelas SQLite", "SQLite tables")}</div>
                  <div class="insp-mini-chips">${a.tables.map(t => `<span class="insp-mini-chip">${escaparHtml(t)}</span>`).join("")}</div>
                ` : ""}
                ${(a.endpoints && a.endpoints.length) ? `
                  <div class="insp-sub-kicker">${tr("Rotas de rede", "Network routes")}</div>
                  <div class="insp-mini-chips">${a.endpoints.map(ep => `<span class="insp-mini-chip">${escaparHtml(ep)}</span>`).join("")}</div>
                ` : ""}
              </div>
              ${arqDescExpansivel ? `<button id="btnToggleInspDesc" class="btn-ler-mais-inline" type="button" aria-expanded="false">${tr("Ler mais ↓", "Read more ↓")}</button>` : ""}
            </div>
          ` : ""}
          <div class="health-badge ${badgeClass}">${badgeTxt}</div>
        </div>

        <button id="btnAbrirDidatico" class="btn-zoom-cta" type="button">
          ${(a.layer === "views" || a.layer === "widgets" || a.layer === "dialogs")
            ? tr("Ver tela e código →", "View screen and code →")
            : tr("Ver explicação e código →", "View explanation and code →")}
        </button>

        <div class="insp-stats">
          <div class="stat-box"><div class="stat-label">${tr("Linhas Dart", "Dart Lines")}</div><div class="stat-val">${fmtNum(a.lines)}</div></div>
          <div class="stat-box"><div class="stat-label">${tr("Conexões", "Connections")}</div><div class="stat-val">${fmtNum(a.outDeps.length + a.inDeps.length)}</div></div>
        </div>

        <div class="insp-sec">
          <div class="insp-sec-title"><span>${tr("Importa", "Imports")}</span><span>${a.outDeps.length}</span></div>
          <div class="dep-list scroll-oculto">
            ${a.outDeps.length ? a.outDeps.map(mkArqItem).join("") : `<div class="empty-note">${tr("Sem imports internos de lib/src/.", "No internal imports from lib/src/.")}</div>`}
          </div>
        </div>

        <div class="insp-sec">
          <div class="insp-sec-title"><span>${tr("Importado por", "Imported by")}</span><span>${a.inDeps.length}</span></div>
          <div class="dep-list scroll-oculto">
            ${a.inDeps.length ? a.inDeps.map(mkArqItem).join("") : `<div class="empty-note">${tr("Nenhum arquivo importa este diretamente.", "No file imports this one directly.")}</div>`}
          </div>
        </div>
      `;

      const btnToggleArq = document.getElementById("btnToggleInspDesc");
      const descArqEl = document.getElementById("inspDescTexto");
      const extraArqEl = document.getElementById("inspDescExtra");
      if (btnToggleArq && descArqEl) {
        btnToggleArq.onclick = () => {
          const recolher = !descArqEl.classList.contains("recolhida");
          descArqEl.classList.toggle("recolhida", recolher);
          if (extraArqEl) extraArqEl.hidden = recolher;
          btnToggleArq.setAttribute("aria-expanded", String(!recolher));
          btnToggleArq.textContent = recolher ? tr("Ler mais ↓", "Read more ↓") : tr("Recolher ↑", "Show less ↑");
        };
      }

      const btnDid = document.getElementById("btnAbrirDidatico");
      if (btnDid && window.NousVisualizador) {
        btnDid.onclick = () => window.NousVisualizador.abrir(a, "didatico");
      }

      inspectorEl.querySelectorAll("[data-jump-arq]").forEach(btn => {
        btn.onclick = () => {
          const alvo = arqMap.get(btn.dataset.jumpArq);
          if (!alvo) return;
          if (alvo.mod !== estado.modAberto) {
            entrarNoModulo(alvo.mod, alvo.id);
          } else {
            selecionarEFocarArquivo(alvo.id);
          }
        };
      });
      return;
    }

    // Resumo do módulo aberto no Nível 2
    const m = modMap.get(estado.modAberto);
    const lista = arqsPorMod.get(estado.modAberto) || [];
    const maiores = [...lista].sort((a, b) => b.lines - a.lines).slice(0, 12);

    inspectorEl.innerHTML = `
      <div class="insp-head">
        <div class="insp-kicker">${tr("Explorando Módulo", "Exploring Module")} · ${m.group}</div>
        <div class="insp-title">${escaparHtml(m.id)}</div>
        <div class="insp-desc">${escaparHtml(m.desc)}</div>
      </div>

      <div class="insp-stats">
        <div class="stat-box"><div class="stat-label">${tr("Arquivos", "Files")}</div><div class="stat-val">${fmtNum(m.files)}</div></div>
        <div class="stat-box"><div class="stat-label">${tr("Conexões internas", "Internal links")}</div><div class="stat-val">${fmtNum(estado.cenaArquivos?.edges.length || 0)}</div></div>
      </div>

      <div class="insp-sec">
        <div class="insp-sec-title"><span>${tr("Maiores arquivos", "Largest files")}</span><span>Top ${maiores.length}</span></div>
        <div class="dep-list scroll-oculto">
          ${maiores.map(a => `
            <button class="dep-btn" data-focar-arq="${a.id}">
              <span class="dep-name">${a.file}</span>
              <span class="dep-right" style="${a.lines > 800 ? "color: var(--danger);" : ""}">${a.lines}L</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;

    inspectorEl.querySelectorAll("[data-focar-arq]").forEach(btn => {
      btn.onclick = () => selecionarEFocarArquivo(btn.dataset.focarArq);
    });
  }

  // Busca global inteligente (módulos + todos os 996 arquivos)
  buscaInput.addEventListener("input", () => {
    const q = buscaInput.value.trim().toLowerCase();
    if (!q) {
      searchResultsEl.classList.remove("aberto");
      searchResultsEl.innerHTML = "";
      return;
    }

    const hitsMod = MODULOS
      .filter(m => m.id.toLowerCase().includes(q) || m.name.toLowerCase().includes(q))
      .slice(0, 4)
      .map(m => ({ tipo: "mod", id: m.id, titulo: m.id, sub: `${m.files} ${tr("arquivos", "files")} · ${fmtNum(m.lines)} ${tr("linhas", "lines")}`, tag: tr("Módulo", "Module") }));

    const hitsArq = ARQUIVOS
      .filter(a => a.file.toLowerCase().includes(q) || a.id.toLowerCase().includes(q))
      .slice(0, 14)
      .map(a => ({ tipo: "arq", id: a.id, mod: a.mod, titulo: a.file, sub: a.mod + (a.sub ? "/" + a.sub : ""), tag: `${a.lines}L` }));

    const todos = [...hitsMod, ...hitsArq];
    if (!todos.length) {
      searchResultsEl.innerHTML = `<div class="empty-note" style="padding: 8px 10px;">${tr("Nenhum módulo ou arquivo encontrado.", "No module or file found.")}</div>`;
    } else {
      searchResultsEl.innerHTML = todos.map((it, idx) => `
        <button class="search-item" data-idx="${idx}">
          <div class="search-item-main">
            <div class="search-item-title">${it.titulo}</div>
            <div class="search-item-sub">${it.sub}</div>
          </div>
          <span class="search-item-tag">${it.tag}</span>
        </button>
      `).join("");
      searchResultsEl.querySelectorAll(".search-item").forEach(btn => {
        btn.onclick = () => {
          const it = todos[Number(btn.dataset.idx)];
          searchResultsEl.classList.remove("aberto");
          buscaInput.value = "";
          if (it.tipo === "mod") {
            entrarNoModulo(it.id);
          } else {
            entrarNoModulo(it.mod, it.id);
          }
        };
      });
    }
    searchResultsEl.classList.add("aberto");
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrap")) {
      searchResultsEl.classList.remove("aberto");
    }
  });

  // Botões de controle do palco
  btnVoltarStage.onclick = () => voltarAoEcossistema();
  document.getElementById("btnZoomIn").onclick = () => {
    cam.alvoZoom = Math.min(5.5, cam.alvoZoom * 1.35);
    pedirFrame();
  };
  document.getElementById("btnZoomOut").onclick = () => {
    cam.alvoZoom = Math.max(0.18, cam.alvoZoom / 1.35);
    pedirFrame();
  };
  document.getElementById("btnFit").onclick = () => enquadrarAtual();
  document.getElementById("btnFullscreen").onclick = () => {
    if (!document.fullscreenElement) {
      stageShell.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && estado.nivel === "arquivos" && !window.NousVisualizador?.estaAberto()) {
      voltarAoEcossistema();
    }
  });
  window.addEventListener("resize", redimensionar);
  document.addEventListener("fullscreenchange", () => setTimeout(() => { redimensionar(); enquadrarAtual(); }, 80));

  // Renderiza o Quadro Geral da Arquitetura abaixo do palco interativo
  function renderizarQuadroGeral() {
    const modBarsEl = document.getElementById("archModBars");
    const layerBarsEl = document.getElementById("archLayerBars");
    const saudeBarEl = document.getElementById("archSaudeBar");
    const saudeLegEl = document.getElementById("archSaudeLegenda");
    const acimaWrapEl = document.getElementById("archAcimaTetoWrap");
    if (!modBarsEl || !layerBarsEl || !saudeBarEl) return;

    const modsOrdenados = [...MODULOS].sort((a, b) => b.lines - a.lines);
    const maxModLinhas = Math.max(1, modsOrdenados[0]?.lines || 1);
    setTxt("archModsCount", `${modsOrdenados.length} ${tr("módulos", "modules")}`);

    modBarsEl.innerHTML = modsOrdenados.map(m => {
      const pct = Math.max(2, Math.round((m.lines / maxModLinhas) * 100));
      return `
        <button class="arch-bar-row" type="button" data-open-overview-mod="${escaparHtml(m.id)}">
          <span class="arch-bar-meta">
            <span class="arch-bar-name">${escaparHtml(m.id)}</span>
            <span class="arch-bar-nums">${m.files} ${tr("arq", "files")} · ${fmtNum(m.lines)}L</span>
          </span>
          <span class="arch-bar-track"><span class="arch-bar-fill ${m.group === "core" ? "core" : ""}" style="width:${pct}%"></span></span>
        </button>
      `;
    }).join("");

    modBarsEl.querySelectorAll("[data-open-overview-mod]").forEach(btn => {
      btn.onclick = () => {
        entrarNoModulo(btn.dataset.openOverviewMod);
        stageShell.scrollIntoView({ behavior: "smooth", block: "center" });
      };
    });

    const camadasObj = META.camadas || {};
    const maxCamada = Math.max(1, ...ORDEM_CAMADAS.map(k => camadasObj[k] || 0));
    setTxt("archLayersTotal", `${fmtNum(META.totalArquivos || ARQUIVOS.length)} ${tr("arquivos", "files")}`);

    layerBarsEl.innerHTML = ORDEM_CAMADAS.map(k => {
      const q = camadasObj[k] || 0;
      const pct = q > 0 ? Math.max(2, Math.round((q / maxCamada) * 100)) : 0;
      return `
        <div class="arch-bar-static">
          <span class="arch-bar-meta">
            <span class="arch-bar-name">${layerLabel(k)} <small class="arch-bar-tag">${CAMADAS[k].curto}</small></span>
            <span class="arch-bar-nums">${q} (${Math.round((q / totalArqBase) * 100)}%)</span>
          </span>
          <span class="arch-bar-track"><span class="arch-bar-fill core" style="width:${pct}%"></span></span>
        </div>
      `;
    }).join("");

    const pOk = (saude.saudaveis / totalArqBase) * 100;
    const pAt = (saude.atencao / totalArqBase) * 100;
    const pEx = (saude.acimaTeto / totalArqBase) * 100;
    const fmtDec = v => (isEn() ? v.toFixed(1) : v.toFixed(1).replace(".", ","));
    setTxt("archSaudeResumo", `${saude.saudaveis} ${tr("saudáveis", "healthy")}`);

    saudeBarEl.innerHTML = `
      <span class="hm-ok" style="width:${pOk.toFixed(2)}%" title="${tr("Até 500 linhas", "Up to 500 lines")}: ${saude.saudaveis}"></span>
      <span class="hm-warn" style="width:${pAt.toFixed(2)}%" title="${tr("501 a 800 linhas", "501 to 800 lines")}: ${saude.atencao}"></span>
      <span class="hm-danger" style="width:${Math.max(saude.acimaTeto ? 1.2 : 0, pEx).toFixed(2)}%" title="${tr("Acima de 800 linhas", "Over 800 lines")}: ${saude.acimaTeto}"></span>
    `;

    saudeLegEl.innerHTML = `
      <span><i class="hm-dot ok"></i>≤ 500L: <strong>${saude.saudaveis}</strong> (${fmtDec(pOk)}%)</span>
      <span><i class="hm-dot warn"></i>501–800L: <strong>${saude.atencao}</strong> (${fmtDec(pAt)}%)</span>
      <span><i class="hm-dot danger"></i>&gt; 800L: <strong>${saude.acimaTeto}</strong> (${fmtDec(pEx)}%)</span>
    `;

    if (acimaWrapEl) {
      const listaAcima = ARQUIVOS.filter(a => a.lines > 800).sort((a, b) => b.lines - a.lines);
      if (listaAcima.length) {
        acimaWrapEl.innerHTML = `
          <details class="did-accordion" style="margin-top:12px;">
            <summary class="did-accordion-sum">
              <span>${tr(`Ver ${listaAcima.length} arquivos acima de 800 linhas (candidatos a fatiar)`, `View ${listaAcima.length} files over 800 lines (split candidates)`)}</span>
              <span class="did-accordion-hint">${tr("Expandir", "Expand")}</span>
            </summary>
            <div class="did-accordion-body">
              <div class="oversized-list">
                ${listaAcima.map(a => `
                  <button class="dep-btn" type="button" data-jump-oversized="${escaparHtml(a.id)}">
                    <span class="dep-name">${escaparHtml(a.file)} <small style="color:var(--subtle);">(${escaparHtml(a.mod)})</small></span>
                    <span class="dep-right" style="color:var(--danger);">${a.lines}L</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </details>
        `;
        acimaWrapEl.querySelectorAll("[data-jump-oversized]").forEach(btn => {
          btn.onclick = () => {
            const alvo = arqMap.get(btn.dataset.jumpOversized);
            if (!alvo) return;
            entrarNoModulo(alvo.mod, alvo.id);
            stageShell.scrollIntoView({ behavior: "smooth", block: "center" });
          };
        });
      }
    }
  }

  window.addEventListener("nous-lang-change", () => {
    atualizarMetasTopo();
    atualizarChrome();
    renderizarQuadroGeral();
    pedirFrame();
  });

  // Inicialização
  atualizarChrome();
  renderizarQuadroGeral();
  redimensionar();
  enquadrarAtual(true);
})();
