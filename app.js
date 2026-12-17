(function () {
  const I18N = {
    pt: {
      navDownload: 'Download',
      navModules: 'Módulos & Co-criação',
      navMedia: 'Audiovisual',
      navEcosystem: 'Ecossistema',
      navGovernance: 'Governança',
      pill: 'Software Livre • Autogestão • Flutter • Local-First',
      heroTitle: 'SuperApp Nous: Autogestão Comercial, Econômica e Social',
      heroSub: 'Construído coletivamente em Flutter para libertar trabalhadores da dependência, da opacidade e da exploração — sem patrão, sem dono único e sem Big Techs.',
      ctaDownload: 'Baixar SuperApp Nous',
      ctaGithub: 'Co-criar no GitHub',
      dlTitle: 'Central de Download Direto',
      dlSub: 'Conectada automaticamente à última release oficial publicada em NousStudios/nous.',
      dlLoading: 'Carregando última versão do GitHub...',
      dlWin: 'Baixar Instalador Windows (.exe)',
      dlApk: 'Baixar APK Android (.apk)',
      dlZip: 'Baixar Pacote Portátil (.zip)',
      dlAll: 'Ver todas as releases no GitHub',
      modTitle: 'Módulos & Co-criação Aberta',
      modSub: 'O utilizador não é um consumidor passivo: cada módulo evolui em conjunto com a comunidade.',
      m1Tag: 'Comércio & Serviços',
      m1Title: 'PDV Completo & Catálogo Web',
      m1Desc: 'Vendas, estoque, caixa, comandas térmicas, fiado e Catálogo Web em 1 clique para clientes via WhatsApp — com transparência financeira radical para toda a equipe.',
      m2Tag: 'Comunicação',
      m2Title: 'Mensageria Soberana & WebRTC',
      m2Desc: 'Chat direto criptografado, grupos, áudios, arquivos e chamadas de voz/vídeo na rede local ou via túnel, sem servidores corporativos intermediários.',
      m3Tag: 'Território & Logística',
      m3Title: 'Busca Regional, Mapa & Fretes',
      m3Desc: 'Encontre lojas, serviços e fretes reais ao redor sem algoritmos pagos. Exposição justa e direta entre quem produz e quem precisa.',
      m4Tag: 'Sociedade Autogerida',
      m4Title: 'Ágora, Educação & Saúde',
      m4Desc: 'Deliberação coletiva em tempo real, cursos autogeridos e serviços públicos com Trindade Dialética e sigilo médico estrito.',
      m5Tag: 'Arquitetura',
      m5Title: 'Local-First & Malha de Autocura',
      m5Desc: 'SQLite soberano em cada aparelho, sincronização em tempo real na rede Wi-Fi, fila Outbox offline e backup completo em um único arquivo JSON.',
      m6Tag: 'Participação',
      m6Title: 'Co-criação Direta',
      m6Desc: 'Abra issues, sugira melhorias, audite o código-fonte e participe das decisões horizontais da plataforma.',
      mediaTitle: 'Audiovisual & Série Introdutória (22 Reels)',
      mediaSub: 'Vídeo-manifesto principal e série completa em 22 episódios verticais (9:16).',
      videoPlaceholder: 'Vídeo-manifesto: "Ei, TRABALHADOR!, este vídeo te INTERESSA" — publique o ID do YouTube em data/videos.js ou acesse linktr.ee/nous72.',
      reelPrev: 'Anterior',
      reelNext: 'Próximo',
      ecoTitle: 'Ecossistema Coletivo da Nous Studios',
      ecoSub: 'O SuperApp Nous é o núcleo central, acompanhado de projetos criativos livres da mesma coletividade.',
      arkDesc: 'Projeto conceitual e experimental do ecossistema coletivo da Nous Studios.',
      fvpDesc: 'Projeto de jogo independente desenvolvido coletivamente no ecossistema da Nous Studios.',
      openFolder: 'Abrir pasta oficial (Google Drive)',
      govTitle: 'Governança Anarcocomunista & Plataformismo Brasileiro',
      govSub: 'A Nous Studios não pertence a um único dono ou indivíduo (não pertence a Leonardo Tadeu Dalosa): pertence coletivamente a todas as pessoas que a constroem.',
      govCard1Title: 'Plataformismo Brasileiro',
      govCard1Desc: 'Inspirado na Plataforma Organizacional de 1926 (Dielo Truda) aplicada à era digital: negação do Arkhon (tirano) mantendo o Arkhein (planejamento coletivo) por democracia direta.',
      govCard2Title: 'Princípio Fundacional',
      govCard2Desc: '"Trabalhar todos, trabalhar menos, produzir o necessário, distribuir tudo." Transparência radical de custos e rendimentos, sem lucro privado nem patrão.',
      fundTitle: 'Financiamento Coletivo & Autonomia',
      fundSub: 'Sem investidores corporativos. Contribuições transparentes mantêm a infraestrutura e o trabalho coletivo.',
      copyPix: 'Copiar chave Pix',
      pixCopied: 'Chave Pix copiada!',
      footerNote: 'Nous Studios — Propriedade coletiva e autogestão aberta.',
    },
    en: {
      navDownload: 'Download',
      navModules: 'Modules & Co-creation',
      navMedia: 'Media',
      navEcosystem: 'Ecosystem',
      navGovernance: 'Governance',
      pill: 'Free Software • Self-Management • Flutter • Local-First',
      heroTitle: 'SuperApp Nous: Commercial, Economic & Social Self-Management',
      heroSub: 'Built collectively in Flutter to free workers from dependency, opacity, and exploitation — no boss, no single owner, and no Big Tech lock-in.',
      ctaDownload: 'Download SuperApp Nous',
      ctaGithub: 'Co-create on GitHub',
      dlTitle: 'Direct Download Center',
      dlSub: 'Automatically synced with the latest official release at NousStudios/nous.',
      dlLoading: 'Fetching latest release from GitHub...',
      dlWin: 'Download Windows Installer (.exe)',
      dlApk: 'Download Android APK (.apk)',
      dlZip: 'Download Portable Bundle (.zip)',
      dlAll: 'View all releases on GitHub',
      modTitle: 'Modules & Open Co-creation',
      modSub: 'Users are not passive consumers: every module evolves together with the community.',
      m1Tag: 'Commerce & Services',
      m1Title: 'Full POS & Web Catalog',
      m1Desc: 'Sales, inventory, cashier, thermal receipts, tabs, and 1-click Web Catalog for WhatsApp orders — with radical financial transparency for the whole team.',
      m2Tag: 'Communication',
      m2Title: 'Sovereign Messaging & WebRTC',
      m2Desc: 'Encrypted direct chat, groups, audio, files, and voice/video calls over local Wi-Fi or tunnel without corporate middlemen.',
      m3Tag: 'Territory & Logistics',
      m3Title: 'Regional Search, Map & Freight',
      m3Desc: 'Find real local stores, services, and freight without paid ranking algorithms. Direct connection between producers and users.',
      m4Tag: 'Self-Managed Society',
      m4Title: 'Agora, Education & Health',
      m4Desc: 'Real-time direct democracy, self-managed courses, and public services with Dialectical Trinity and strict medical record privacy.',
      m5Tag: 'Architecture',
      m5Title: 'Local-First & Self-Healing Mesh',
      m5Desc: 'Sovereign SQLite on each device, real-time Wi-Fi sync, offline Outbox queue, and full backup in a single JSON file.',
      m6Tag: 'Participation',
      m6Title: 'Direct Co-creation',
      m6Desc: 'Open issues, propose improvements, audit the source code, and join horizontal platform decisions.',
      mediaTitle: 'Media & Intro Series (22 Reels)',
      mediaSub: 'Main manifesto video and full 22-episode vertical series (9:16).',
      videoPlaceholder: 'Main video: "Hey, WORKER!, this video MATTERS to you" — set the YouTube ID in data/videos.js or visit linktr.ee/nous72.',
      reelPrev: 'Previous',
      reelNext: 'Next',
      ecoTitle: 'Nous Studios Collective Ecosystem',
      ecoSub: 'SuperApp Nous is the core platform, alongside free creative projects from the same collective.',
      arkDesc: 'Conceptual and experimental project inside the Nous Studios collective ecosystem.',
      fvpDesc: 'Independent game project built collectively inside the Nous Studios ecosystem.',
      openFolder: 'Open official folder (Google Drive)',
      govTitle: 'Anarcho-Communist Governance & Brazilian Platformism',
      govSub: 'Nous Studios does not belong to a single owner or individual (it does not belong to Leonardo Tadeu Dalosa): it belongs collectively to everyone building it.',
      govCard1Title: 'Brazilian Platformism',
      govCard1Desc: 'Inspired by the 1926 Organizational Platform (Dielo Truda) adapted to the digital age: rejecting the Arkhon (ruler) while keeping Arkhein (collective planning) via direct democracy.',
      govCard2Title: 'Foundational Principle',
      govCard2Desc: '"Work together, work less, produce what is needed, distribute everything." Radical transparency of costs and earnings, with no private profit or boss.',
      fundTitle: 'Crowdfunding & Autonomy',
      fundSub: 'No corporate investors. Transparent community contributions sustain the collective work and infrastructure.',
      copyPix: 'Copy Pix key',
      pixCopied: 'Pix key copied!',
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
    if (p.youtubeId) {
      mainBox.style.padding = '0';
      mainBox.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/${p.youtubeId}?rel=0" title="${p.titulo || 'Nous'}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
    }

    const reels = videos.reels || [];
    if (!reels.length) return;
    const item = reels[reelIndex];
    document.getElementById('reelCounter').textContent = `${String(item.ep).padStart(2, '0')} / ${String(reels.length).padStart(2, '0')}`;
    const reelBox = document.getElementById('reelBox');
    const titulo = item.titulo || '';
    if (item.youtubeId) {
      reelBox.style.padding = '0';
      reelBox.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0" title="${titulo}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
    }
    let tituloEl = document.getElementById('reelTitleOriginal');
    if (!tituloEl) {
      tituloEl = document.createElement('div');
      tituloEl.id = 'reelTitleOriginal';
      tituloEl.style.cssText = 'font-size:13.5px;font-weight:600;margin-bottom:10px;color:var(--text);';
      reelBox.parentNode.insertBefore(tituloEl, reelBox);
    }
    tituloEl.textContent = titulo;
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
})();
