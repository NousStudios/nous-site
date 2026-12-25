(function () {
  const I18N = {
    pt: {
      navManifesto: 'Manifesto',
      navDownload: 'Download',
      navModules: 'Módulos',
      navMedia: 'Audiovisual',
      navGames: 'Jogos',
      navCommunity: 'Comunidade',
      navFunding: 'Apoio',

      heroSubtitle: 'Software Universal de Autogestão Comercial e Social',
      studioEyebrow: 'Estúdio Anarcocomunista Brasileiro de Desenvolvimento de Software, Jogos e Audiovisual',
      heroThesis: 'O “Estado” na mão do povo — literalmente — em forma de software. Construído para extinguir as classes políticas burguesas e a lógica do capitalismo.',
      ctaDownload: 'Baixar SuperApp Nous',
      ctaDiscord: 'Participar no Discord',
      ctaGithub: 'Código-fonte no GitHub',

      statLines: 'Linhas de Dart em produção',
      statTests: 'Testes automatizados',
      statOffline: 'Offline-First & Soberano',
      statBigTech: 'APIs de Big Techs',

      sec01Tag: 'Fundamento & Política',
      platTitle: 'O que é o Plataformismo Anarquista Brasileiro?',
      prefaceQuote: '“Nous (νοῦς) é a razão ordenadora que transforma o caos em cosmos. Na forma de software, é uma Mente Coletiva onde cada cidadão possui o mesmo peso na organização social e econômica — eliminando a necessidade de uma classe governante.”',
      prefaceSource: 'Baseado no prefácio do livro Nous — Leonardo Tadeu Dalosa',
      readBookBtn: 'Ler o livro na íntegra',

      man1Title: 'O “Estado” na mão do povo',
      man1Body: 'O Nous unifica em uma única plataforma livre as pontes entre o cidadão, o comércio, o trabalho e os recursos da sociedade. Não queremos capturar o Estado burguês nem manter privilégios: substituímos a burocracia estatal e o monopólio privado por microgestão direta, transparente e auditável nas mãos da classe trabalhadora.',
      man2Title: 'Extinção do poder hierárquico',
      man2Body: 'O anarquismo demonstra que a sociedade pode se organizar de forma complexa sem governantes. Negamos o Arkhon (o tirano, o chefe, a classe política) e afirmamos o Arkhein (o planejamento coletivo). Não temos interesse na manutenção do poder hierárquico — trabalhamos pela sua extinção prática.',
      man3Title: 'Transparência radical contra a opacidade',
      man3Body: 'Toda corrupção e exploração nascem no segredo privado. No Nous, a propriedade é coletiva, trabalhadores veem os mesmos números financeiros que gestores e cada decisão sensível exige consentimento mútuo e registro público.',

      sec02Tag: 'Distribuição Direta',
      dlTitle: 'Central de Download',
      dlSub: 'Sincronizada automaticamente com a última release oficial publicada em NousStudios/nous.',
      dlLoading: 'Carregando última versão do GitHub...',
      dlWin: 'Instalador Windows (.exe)',
      dlApk: 'Aplicativo Android (.apk)',
      dlZip: 'Pacote Portátil (.zip)',
      dlAll: 'Todas as releases',

      sec03Tag: 'Infraestrutura Real',
      modTitle: 'O que já opera hoje no SuperApp',
      modSub: 'Ferramentas operacionais de nível comercial que já funcionam offline e em rede local, sem mensalidade.',
      m1Tag: 'Comércio & Autogestão',
      m1Title: 'PDV Participativo & Financeiro',
      m1Desc: 'Vendas, estoque multivariado (Kardex), turnos de caixa, mesas, fiado, impressão térmica 58/80mm, Catálogo Web com frete por km, túnel Cloudflare e DRE igualitário.',
      m2Tag: 'Comunicação',
      m2Title: 'Mensageria Soberana & WebRTC',
      m2Desc: 'Chat estilo WhatsApp com fila offline, pedidos integrados na conversa, chamadas de vídeo estilo Discord (mini câmera arrastável, Grade ↔ Foco e contagem online) e isolamento pessoal/loja.',
      m3Tag: 'Território & Logística',
      m3Title: 'Mapa Aberto & Fretes Autônomos',
      m3Desc: 'OpenStreetMap com rotas 3D (OSRM), busca regional por distância real sem algoritmo pago e despacho direto de entregas e corridas com código de confirmação.',
      m4Tag: 'Sociedade Autogerida',
      m4Title: 'Ágora, Educação & Saúde',
      m4Desc: 'Votação pública justificada, cursos autogeridos com bibliografia PDF (PPS) na rede local, WebRTC e 16 áreas de Serviços Públicos com prontuário sob sigilo estrito.',
      m5Tag: 'Cultura & Mídia',
      m5Title: 'Timeline & Player Universal',
      m5Desc: 'Fotos, Reels, músicas com letra e cifra, câmera frontal sem espelhamento com seletor estilo Instagram, stories 24h e leitor nativo de PDF (PPS ↔ Tradicional).',
      m6Tag: 'Arquitetura',
      m6Title: 'Local-First & Malha de Autocura',
      m6Desc: 'SQLite WAL soberano em cada dispositivo, sincronização instantânea via Wi-Fi (WebSocket + REST), assinatura Ed25519, identidade por CPF e backup em JSON único.',
      exploreModule: 'Explorar módulo →',

      sec04Tag: 'Audiovisual',
      mediaTitle: 'Manifesto & Série Introdutória',
      mediaSub: 'O vídeo-manifesto principal e a série completa de 22 episódios apresentando a visão do projeto.',
      mainVideoLabel: 'Ei Trabalhador! Este vídeo te interessa.',
      reelsLabel: 'Série: Ei, Você! Este vídeo te interessa',
      reelPrev: 'Anterior',
      reelNext: 'Próximo',

      sec05Tag: 'Criação Cultural',
      gamesTitle: 'Jogos que iremos desenvolver',
      gamesSub: 'Além do SuperApp, a Nous Studios desenvolverá jogos independentes e obras conceituais em propriedade coletiva.',
      statusConcept: 'Em concepção',
      statusDev: 'Em desenvolvimento',
      arkDesc: 'MMORPG Dark Fantasy de Dominação Mundial em Eras Cíclicas',
      fvpDesc: 'Hack and Slash de Combate Frenético e Sobrevivência contra Hordas de Neonazistas e Políticos Corruptos',
      openFolder: 'Acessar arquivos oficiais',

      sec06LaricasTag: 'Prática Real',
      laricasTitle: 'Laricas — Restaurante Autogerido',
      laricasSub: 'A teoria do Plataformismo Brasileiro aplicada no mundo real, lado a lado com o SuperApp Nous.',
      laricasDesc: 'Restaurante delivery autogerido pelos trabalhadores — focado em açaí, cupuaçu e refeições — que já opera no SuperApp Nous e fortalece a cultura periférica local, patrocinando iniciativas como a Batalha dos Vagalumes. Sem patrão e com transparência radical, é o laboratório vivo da economia autogerida.',
      laricasCta: 'Apoiar o Laricas no APOIA.se',

      sec07ComTag: 'Co-criação Aberta',
      comTitle: 'Participe do Desenvolvimento',
      comBody: 'A Nous Studios pertence coletivamente a quem a constrói. Para participar do desenvolvimento de código, jogos, design ou audiovisual, é necessário entrar na comunidade do Discord e se apresentar no canal #apresentação.',
      discordCtaTitle: 'Entrar no Discord',
      discordCtaSub: 'Canal #apresentação',

      sec08Tag: 'Autonomia Material',
      fundTitle: 'A Conquista dos Meios de Produção',
      fundSub: 'Sem investidores corporativos nem submissão ao capital. Seguindo nossa Transparência Radical, cada centavo e cada componente do estúdio são abertos à comunidade.',
      hwTag: '1º Computador de Produção',
      hwTitle: 'Demandas do Estúdio',
      specsSource: 'Referência média: KaBuM! / Pichau / Terabyte',
      spec1Name: 'Processador multi-core high-end (ex.: Ryzen 9 7900X)',
      spec1Desc: 'Para compilar builds desktop e Android sem gargalos.',
      spec2Name: '64 GB de RAM DDR5 (2×32 GB)',
      spec2Desc: 'Para rodar servidor local, emuladores e testes multi-dispositivo ao mesmo tempo.',
      spec3Name: 'Placa de vídeo com 16 GB VRAM (RTX 4060 Ti 16GB / RX 7800 XT)',
      spec3Desc: 'Para ferramentas locais de IA, mídia e criação dos futuros jogos.',
      spec4Name: 'SSD NVMe de 2 TB (PCIe 4.0)',
      spec4Desc: 'Armazenamento rápido para código-fonte, compilações e backups.',
      spec5Name: '3 monitores de 27" IPS',
      spec5Price: '~ R$ 950,00 / un. (R$ 2.850,00 os 3)',
      spec5Desc: 'Integrados à mesa de trabalho já existente no estúdio.',

      ops1Label: 'Agentes de IA e ferramentas',
      ops2Label: 'Internet dedicada',
      ops3Label: 'Registro INPI (Marca + Software)',

      contribTitle: 'Contribuir ou Doar Peças',
      contribDesc: 'O que mais importa é conquistar cada item dessa lista. Você pode apoiar pelo APOIA.se, via Pix ou combinar a doação direta de qualquer componente escrevendo para o e-mail abaixo.',
      pixLabel: 'Chave PIX (E-mail) • Leonardo Tadeu Dalosa',
      copyPix: 'Copiar chave Pix',
      pixCopied: 'Copiada!',
      contribNote: 'Cada peça e cada apoio mensal colocam a tecnologia diretamente nas mãos da classe trabalhadora.',
      apoiaNous: 'Apoiar no APOIA.se (Nous)',
      emailDonate: 'Doar componente por e-mail',
      footerNote: 'Nous Studios — Propriedade coletiva e autogestão aberta.',
    },
    en: {
      navManifesto: 'Manifesto',
      navDownload: 'Download',
      navModules: 'Modules',
      navMedia: 'Media',
      navGames: 'Games',
      navCommunity: 'Community',
      navFunding: 'Support',

      heroSubtitle: 'Universal Commercial & Social Self-Management Software',
      studioEyebrow: 'Brazilian Anarcho-Communist Studio for Software, Games & Audiovisual Production',
      heroThesis: 'The “State” in the hands of the people — literally — as software. Built to abolish bourgeois political classes and the logic of capitalism.',
      ctaDownload: 'Download SuperApp Nous',
      ctaDiscord: 'Join Discord',
      ctaGithub: 'Source on GitHub',

      statLines: 'Lines of production Dart',
      statTests: 'Automated tests passing',
      statOffline: 'Offline-First & Sovereign',
      statBigTech: 'Big Tech APIs',

      sec01Tag: 'Foundation & Politics',
      platTitle: 'What is Brazilian Anarchist Platformism?',
      prefaceQuote: '“Nous (νοῦς) is the ordering intellect that turns chaos into cosmos. As software, it acts as a Collective Mind where every citizen holds equal weight in social and economic organization — eliminating the need for a ruling class.”',
      prefaceSource: 'From the preface of the book Nous — Leonardo Tadeu Dalosa',
      readBookBtn: 'Read the full book',

      man1Title: 'The “State” in the hands of the people',
      man1Body: 'Nous unifies in a single free platform the bridges connecting citizens, commerce, labor, and social resources. We do not seek to seize the bourgeois State or preserve privileges: we replace state bureaucracy and private monopoly with direct, transparent, auditable micro-management in the hands of the working class.',
      man2Title: 'Extinction of hierarchical power',
      man2Body: 'Anarchism proves society can organize at scale without rulers. We reject the Arkhon (the tyrant, boss, or political class) and affirm Arkhein (collective planning). We have zero interest in maintaining hierarchical power — we work for its practical extinction.',
      man3Title: 'Radical transparency against opacity',
      man3Body: 'All corruption and exploitation thrive in private secrecy. Inside Nous, ownership is collective, workers see the exact same financial figures as managers, and every sensitive decision requires mutual consent and public audit trails.',

      sec02Tag: 'Direct Distribution',
      dlTitle: 'Download Center',
      dlSub: 'Automatically synced with the latest official release published at NousStudios/nous.',
      dlLoading: 'Fetching latest release from GitHub...',
      dlWin: 'Windows Installer (.exe)',
      dlApk: 'Android App (.apk)',
      dlZip: 'Portable Bundle (.zip)',
      dlAll: 'All releases',

      sec03Tag: 'Real Infrastructure',
      modTitle: 'What Already Works Today',
      modSub: 'Production-grade operational tools running offline and over local Wi-Fi, with zero subscription fees.',
      m1Tag: 'Commerce & Self-Management',
      m1Title: 'Participatory POS & Finances',
      m1Desc: 'Sales, multi-unit Kardex inventory, cash drawer shifts, restaurant tables, store credit, 58/80mm thermal printing, Web Catalog with km-based fees, Cloudflare Tunnel, and equal-access financials.',
      m2Tag: 'Communication',
      m2Title: 'Sovereign Messaging & WebRTC',
      m2Desc: 'WhatsApp-style chat with offline outbox, in-chat ordering, Discord-style video calls (draggable PiP, Grid ↔ Spotlight & online counter), and strict personal/store isolation.',
      m3Tag: 'Territory & Logistics',
      m3Title: 'Open Map & Autonomous Freight',
      m3Desc: 'OpenStreetMap with 3D turn-by-turn routing (OSRM), distance-sorted regional search without paid ranking, and live ride/freight dispatch with confirmation codes.',
      m4Tag: 'Self-Managed Society',
      m4Title: 'Agora, Education & Health',
      m4Desc: 'Justified public voting, self-managed courses with LAN-synced PDF bibliography (PPS), WebRTC, and 16 Public Service areas with confidential medical records.',
      m5Tag: 'Culture & Media',
      m5Title: 'Timeline & Universal Player',
      m5Desc: 'Photos, Reels, music with lyrics & chords, unmirrored front camera with Instagram-style mode switcher, 24h stories, and native PDF reader (PPS ↔ Traditional).',
      m6Tag: 'Architecture',
      m6Title: 'Local-First & Self-Healing Mesh',
      m6Desc: 'Sovereign SQLite WAL on every device, real-time Wi-Fi sync (WebSocket + REST), Ed25519 signing, CPF-anchored identity, and single-JSON full backups.',
      exploreModule: 'Explore module →',

      sec04Tag: 'Audiovisual',
      mediaTitle: 'Manifesto & Intro Series',
      mediaSub: 'The main manifesto film and the complete 22-episode vertical series introducing the vision.',
      mainVideoLabel: 'Hey Worker! This video matters to you.',
      reelsLabel: 'Series: Hey, You! This video matters to you',
      reelPrev: 'Previous',
      reelNext: 'Next',

      sec05Tag: 'Cultural Creation',
      gamesTitle: 'Games we will develop',
      gamesSub: 'Alongside the SuperApp, Nous Studios will develop independent games and conceptual works under collective ownership.',
      statusConcept: 'In conception',
      statusDev: 'In development',
      arkDesc: 'Dark Fantasy MMORPG of World Domination in Cyclical Eras',
      fvpDesc: 'Frenetic Combat and Survival Hack and Slash Against Hordes of Neo-Nazis and Corrupt Politicians',
      openFolder: 'Access official files',

      sec06LaricasTag: 'Living Practice',
      laricasTitle: 'Laricas — Worker-Managed Eatery',
      laricasSub: 'Brazilian Platformism applied in the real world, running side by side with SuperApp Nous.',
      laricasDesc: 'A worker-managed delivery eatery — focused on açaí, cupuaçu, and meals — already operating on SuperApp Nous and strengthening local street culture by sponsoring events such as Batalha dos Vagalumes. No boss and radical transparency: a living laboratory of self-managed economy.',
      laricasCta: 'Support Laricas on APOIA.se',

      sec07ComTag: 'Open Co-Creation',
      comTitle: 'Join Development',
      comBody: 'Nous Studios belongs collectively to everyone building it. To participate in code, game development, design, or audiovisual production, you must join our Discord community and introduce yourself in #apresentação.',
      discordCtaTitle: 'Join Discord',
      discordCtaSub: 'Channel #apresentação',

      sec08Tag: 'Material Autonomy',
      fundTitle: 'Securing Our Means of Production',
      fundSub: 'No corporate investors and no submission to capital. Under our Radical Transparency rule, every cent and every hardware component is openly accounted for.',
      hwTag: '1st Production Workstation',
      hwTitle: 'Studio Demands',
      specsSource: 'Average reference: KaBuM! / Pichau / Terabyte',
      spec1Name: 'High-end multi-core CPU (e.g. Ryzen 9 7900X)',
      spec1Desc: 'To compile desktop and Android builds fast without bottlenecks.',
      spec2Name: '64 GB DDR5 RAM (2×32 GB)',
      spec2Desc: 'To run local servers, emulators, and multi-device tests simultaneously.',
      spec3Name: '16 GB VRAM GPU (RTX 4060 Ti 16GB / RX 7800 XT)',
      spec3Desc: 'For local AI tooling, media processing, and upcoming studio games.',
      spec4Name: '2 TB NVMe SSD (PCIe 4.0)',
      spec4Desc: 'High-speed storage for source code, builds, and backups.',
      spec5Name: '3× 27" IPS monitors',
      spec5Price: '~ R$ 950.00 / unit (R$ 2,850.00 total)',
      spec5Desc: 'Integrated into the studio’s existing workstation desk.',

      ops1Label: 'AI agents and dev tools',
      ops2Label: 'Dedicated internet',
      ops3Label: 'INPI Brazil (Trademark + Software)',

      contribTitle: 'Contribute or Donate Hardware',
      contribDesc: 'What matters most is securing each component on this list. You can support on APOIA.se, via Pix, or arrange direct hardware donations by writing to the email below.',
      pixLabel: 'PIX Key (Email) • Leonardo Tadeu Dalosa',
      copyPix: 'Copy Pix key',
      pixCopied: 'Copied!',
      contribNote: 'Every component and monthly pledge puts technology directly in the hands of the working class.',
      apoiaNous: 'Support on APOIA.se (Nous)',
      emailDonate: 'Donate hardware via email',
      footerNote: 'Nous Studios — Collective ownership and open self-management.',
    },
  };

  let lang = localStorage.getItem('nous_site_lang') || (navigator.language.startsWith('pt') ? 'pt' : 'en');
  let reelIndex = 0;

  function applyI18n() {
    const dict = I18N[lang] || I18N.pt;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.getElementById('langBtn').textContent = lang === 'pt' ? 'EN' : 'PT-BR';
    renderMedia();
  }

  function renderMedia() {
    const videos = window.NOUS_VIDEOS || { principal: {}, reels: [] };
    const mainBox = document.getElementById('mainVideoBox');
    const p = videos.principal || {};
    if (p.youtubeId && !mainBox.querySelector('iframe')) {
      mainBox.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/${p.youtubeId}?rel=0" title="${p.titulo || 'Nous'}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
    }

    const reels = videos.reels || [];
    if (!reels.length) return;
    const item = reels[reelIndex];
    document.getElementById('reelCounter').textContent = `${String(item.ep).padStart(2, '0')} / ${String(reels.length).padStart(2, '0')}`;
    const reelBox = document.getElementById('reelBox');
    const titulo = item.titulo || '';
    if (item.youtubeId) {
      reelBox.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0" title="${titulo}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
    }
    const tituloEl = document.getElementById('reelTitleOriginal');
    if (tituloEl) tituloEl.textContent = titulo;
  }

  async function loadLatestRelease() {
    const metaEl = document.getElementById('releaseMeta');
    const logEl = document.getElementById('releaseNotes');
    try {
      const resp = await fetch('https://api.github.com/repos/NousStudios/nous/releases/latest');
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const rel = await resp.json();
      const assets = rel.assets || [];
      const exe = assets.find((a) => a.name.endsWith('.exe'));
      const apk = assets.find((a) => a.name.endsWith('.apk'));
      const zip = assets.find((a) => a.name.endsWith('.zip'));

      if (exe) document.getElementById('btnExe').href = exe.browser_download_url;
      if (apk) document.getElementById('btnApk').href = apk.browser_download_url;
      if (zip) document.getElementById('btnZip').href = zip.browser_download_url;

      const dataPub = rel.published_at ? new Date(rel.published_at).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US') : '';
      metaEl.textContent = `${rel.name || rel.tag_name} • ${dataPub}`;
      logEl.textContent = rel.body || '';
    } catch (_) {
      metaEl.textContent = 'NousStudios/nous — Releases';
      logEl.textContent = 'https://github.com/NousStudios/nous/releases';
    }
  }

  function initReveal() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    nodes.forEach((n) => obs.observe(n));
  }

  document.getElementById('langBtn').addEventListener('click', () => {
    lang = lang === 'pt' ? 'en' : 'pt';
    localStorage.setItem('nous_site_lang', lang);
    applyI18n();
  });

  document.getElementById('btnReelPrev').addEventListener('click', () => {
    const total = (window.NOUS_VIDEOS?.reels || []).length || 1;
    reelIndex = (reelIndex - 1 + total) % total;
    renderMedia();
  });

  document.getElementById('btnReelNext').addEventListener('click', () => {
    const total = (window.NOUS_VIDEOS?.reels || []).length || 1;
    reelIndex = (reelIndex + 1) % total;
    renderMedia();
  });

  document.getElementById('btnCopyPix').addEventListener('click', () => {
    navigator.clipboard.writeText('nousstudios72@gmail.com');
    const dict = I18N[lang] || I18N.pt;
    const btn = document.getElementById('btnCopyPix');
    btn.textContent = dict.pixCopied;
    setTimeout(() => {
      btn.textContent = dict.copyPix;
    }, 2000);
  });

  applyI18n();
  loadLatestRelease();
  initReveal();
  // Carrosséis horizontais: setas ‹/›, drag com o mouse e scroll suave com rodinha
  document.querySelectorAll('[data-carousel-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-carousel-target');
      const dir = Number(btn.getAttribute('data-carousel-dir') || '1');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollBy({ left: dir * 340, behavior: 'smooth' });
      }
    });
  });

  ['hwCarousel', 'roadmapCarousel'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    let pressionado = false;
    let startX = 0;
    let scrollInicial = 0;

    el.addEventListener('mousedown', (e) => {
      pressionado = true;
      el.classList.add('is-dragging');
      startX = e.pageX - el.offsetLeft;
      scrollInicial = el.scrollLeft;
    });

    const soltar = () => {
      pressionado = false;
      el.classList.remove('is-dragging');
    };

    window.addEventListener('mouseup', soltar);
    el.addEventListener('mouseleave', soltar);

    el.addEventListener('mousemove', (e) => {
      if (!pressionado) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const deslocamento = (x - startX) * 1.15;
      el.scrollLeft = scrollInicial - deslocamento;
    });

    el.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          const maxScroll = el.scrollWidth - el.clientWidth;
          if (maxScroll <= 0) return;
          const indoDir = e.deltaY > 0;
          const podeRolar = indoDir
            ? el.scrollLeft < maxScroll - 1
            : el.scrollLeft > 1;
          if (podeRolar) {
            e.preventDefault();
            el.scrollLeft += e.deltaY;
          }
        }
      },
      { passive: false }
    );
  });

  // Menu lateral expansível no celular (ao clicar no ícone Nous à esquerda)
  const brandMenuBtn = document.getElementById('brandMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');
  const mobileDrawerClose = document.getElementById('mobileDrawerClose');

  function fecharMenuLateral() {
    if (!mobileDrawer || !mobileDrawerOverlay) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawerOverlay.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileDrawerOverlay.setAttribute('aria-hidden', 'true');
  }

  function abrirMenuLateral() {
    if (!mobileDrawer || !mobileDrawerOverlay) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawerOverlay.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileDrawerOverlay.setAttribute('aria-hidden', 'false');
  }

  if (brandMenuBtn && mobileDrawer) {
    brandMenuBtn.addEventListener('click', (e) => {
      if (window.innerWidth <= 820) {
        e.preventDefault();
        if (mobileDrawer.classList.contains('is-open')) {
          fecharMenuLateral();
        } else {
          abrirMenuLateral();
        }
      }
    });
  }
  if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', fecharMenuLateral);
  if (mobileDrawerOverlay) mobileDrawerOverlay.addEventListener('click', fecharMenuLateral);
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', fecharMenuLateral);
    });
  }
})();
