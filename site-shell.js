(function () {
  // Idioma compartilhado em todas as páginas (nous_site_lang)
  const langBtn = document.getElementById('langBtn');
  let lang = localStorage.getItem('nous_site_lang') || (navigator.language.startsWith('pt') ? 'pt' : 'en');

  function applyI18n() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    if (langBtn) langBtn.textContent = lang === 'pt' ? 'PT-BR' : 'EN';
    document.querySelectorAll('[data-pt][data-en]').forEach((el) => {
      const val = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-pt');
      if (val !== null && el.textContent !== val) {
        el.textContent = val;
      }
    });
    document.querySelectorAll('[data-placeholder-pt][data-placeholder-en]').forEach((el) => {
      const val = lang === 'en' ? el.getAttribute('data-placeholder-en') : el.getAttribute('data-placeholder-pt');
      if (val !== null) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-title-pt][data-title-en]').forEach((el) => {
      const val = lang === 'en' ? el.getAttribute('data-title-en') : el.getAttribute('data-title-pt');
      if (val !== null) el.setAttribute('title', val);
    });
    window.dispatchEvent(new CustomEvent('nous-lang-change', { detail: { lang } }));
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'pt' ? 'en' : 'pt';
      localStorage.setItem('nous_site_lang', lang);
      applyI18n();
    });
  }
  applyI18n();

  // Menu lateral expansível no celular (ao clicar no ícone Nous à esquerda)
  const brandMenuBtn = document.getElementById('brandMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileDrawerOverlay');
  const closeBtn = document.getElementById('mobileDrawerClose');

  function closeDrawer() {
    if (!drawer || !overlay) return;
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function openDrawer() {
    if (!drawer || !overlay) return;
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
  }

  if (brandMenuBtn && drawer) {
    brandMenuBtn.addEventListener('click', (e) => {
      if (window.innerWidth <= 820) {
        e.preventDefault();
        drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
      }
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
  }

  // Cabeçalho inteligente: recolhe ao rolar para baixo e reaparece suavemente
  // assim que o usuário sobe a página por alguns poucos pixels.
  const topbar = document.querySelector('.topbar');
  if (topbar) {
    const getScrollY = () =>
      Math.max(
        0,
        window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          document.body.scrollTop ||
          0
      );

    let lastScrollY = getScrollY();
    let upAccumulated = 0;
    let downAccumulated = 0;
    let ticking = false;
    const hideThreshold = 80;
    const revealDelta = 4;
    const hideDelta = 8;

    function updateTopbarVisibility() {
      const currentY = getScrollY();
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;

      const drawerOpen = drawer && drawer.classList.contains('is-open');
      const focusInside = topbar.contains(document.activeElement);

      if (currentY <= 16 || drawerOpen || focusInside) {
        topbar.classList.remove('is-hidden');
        upAccumulated = 0;
        downAccumulated = 0;
      } else if (delta < 0) {
        upAccumulated += Math.abs(delta);
        downAccumulated = 0;
        if (upAccumulated >= revealDelta) {
          topbar.classList.remove('is-hidden');
        }
      } else if (delta > 0) {
        downAccumulated += delta;
        upAccumulated = 0;
        if (currentY > hideThreshold && downAccumulated >= hideDelta) {
          topbar.classList.add('is-hidden');
        }
      }

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateTopbarVisibility);
        }
      },
      { passive: true }
    );

    topbar.addEventListener('focusin', () => {
      topbar.classList.remove('is-hidden');
      upAccumulated = 0;
      downAccumulated = 0;
    });
  }

  // Botão copiar chave Pix
  const btnCopyPix = document.getElementById('btnCopyPix');
  if (btnCopyPix) {
    btnCopyPix.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('nousstudios72@gmail.com');
        const old = btnCopyPix.textContent;
        btnCopyPix.textContent = lang === 'en' ? 'Copied!' : 'Chave copiada!';
        setTimeout(() => (btnCopyPix.textContent = old), 2000);
      } catch (_) {}
    });
  }

  // Carrosséis horizontais sem scrollbar visível (drag com mouse + setas + roda)
  document.querySelectorAll('[data-carousel-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-carousel-target');
      const dir = Number(btn.getAttribute('data-carousel-dir') || '1');
      const el = document.getElementById(targetId);
      if (el) el.scrollBy({ left: dir * 320, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.hw-carousel, .roadmap-grid').forEach((el) => {
    let down = false;
    let startX = 0;
    let startScroll = 0;

    el.addEventListener('mousedown', (e) => {
      down = true;
      el.classList.add('is-dragging');
      startX = e.pageX - el.offsetLeft;
      startScroll = el.scrollLeft;
    });

    const up = () => {
      down = false;
      el.classList.remove('is-dragging');
    };
    window.addEventListener('mouseup', up);
    el.addEventListener('mouseleave', up);
    el.addEventListener('mousemove', (e) => {
      if (!down) return;
      e.preventDefault();
      el.scrollLeft = startScroll - (e.pageX - el.offsetLeft - startX) * 1.15;
    });

    el.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          const max = el.scrollWidth - el.clientWidth;
          if (max <= 0) return;
          const ok = e.deltaY > 0 ? el.scrollLeft < max - 1 : el.scrollLeft > 1;
          if (ok) {
            e.preventDefault();
            el.scrollLeft += e.deltaY;
          }
        }
      },
      { passive: false }
    );
  });

  // Atualiza links de última release e changelog na página do App
  const releaseMeta = document.getElementById('releaseMeta');
  if (releaseMeta) {
    fetch('https://api.github.com/repos/NousStudios/nous/releases/latest')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.tag_name) return;
        releaseMeta.textContent =
          (lang === 'en' ? 'Latest release: ' : 'Última versão: ') + data.tag_name;
        const assets = data.assets || [];
        const win = assets.find((a) => a.name.endsWith('.exe'));
        const apk = assets.find((a) => a.name.endsWith('.apk'));
        const zip = assets.find((a) => a.name.endsWith('.zip'));
        const btnWin = document.getElementById('btnDlWin');
        const btnApk = document.getElementById('btnDlApk');
        const btnZip = document.getElementById('btnDlZip');
        const notes = document.getElementById('releaseNotes');
        if (btnWin && win) btnWin.href = win.browser_download_url;
        if (btnApk && apk) btnApk.href = apk.browser_download_url;
        if (btnZip && zip) btnZip.href = zip.browser_download_url;
        if (notes && data.body) {
          notes.textContent = data.body;
          notes.style.display = 'block';
        }
      })
      .catch(() => {});
  }

  // Player leve do YouTube (capa limpa em P&B; carrega o iframe só ao clicar)
  function mountYoutubeLite(container, youtubeId, title) {
    if (!container || !youtubeId) return;
    const safeTitle = String(title || 'Vídeo Nous Studios').replace(/"/g, '&quot;');
    const thumbUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
    container.innerHTML = `<button class="yt-lite" type="button" aria-label="Reproduzir: ${safeTitle}">
      <img class="yt-lite-thumb" src="${thumbUrl}" alt="${safeTitle}" loading="lazy" />
      <span class="yt-lite-scrim" aria-hidden="true"></span>
      <span class="yt-lite-play" aria-hidden="true"></span>
    </button>`;
    const btn = container.querySelector('.yt-lite');
    if (btn) {
      btn.addEventListener('click', () => {
        const params = new URLSearchParams({
          autoplay: '1',
          rel: '0',
          playsinline: '1',
          modestbranding: '1',
          iv_load_policy: '3',
        });
        container.innerHTML = `<iframe src="https://www.youtube.com/embed/${youtubeId}?${params.toString()}" title="${safeTitle}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      });
    }
  }

  // Vídeo manifesto e séries verticais em obra.html (chaves reais de data/videos.js)
  const mainVideoBox = document.getElementById('mainVideoBox');
  if (mainVideoBox && window.NOUS_VIDEOS && window.NOUS_VIDEOS.principal) {
    const p = window.NOUS_VIDEOS.principal;
    mountYoutubeLite(mainVideoBox, p.youtubeId, p.titulo || 'Manifesto Nous');
  }

  function initReelCarousel({ items, boxId, titleId, counterId, prevId, nextId }) {
    const box = document.getElementById(boxId);
    if (!box || !Array.isArray(items) || !items.length) return;
    let idx = 0;
    const titleEl = document.getElementById(titleId);
    const counterEl = document.getElementById(counterId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const hasMultiple = items.length > 1;

    function render() {
      const item = items[idx];
      const vid = item.youtubeId || '';
      const ttl = item.titulo || '';
      mountYoutubeLite(box, vid, ttl);
      if (titleEl) titleEl.textContent = ttl;
      if (counterEl) {
        counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      }
      if (prevBtn) prevBtn.disabled = !hasMultiple;
      if (nextBtn) nextBtn.disabled = !hasMultiple;
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (!hasMultiple) return;
        idx = (idx - 1 + items.length) % items.length;
        render();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (!hasMultiple) return;
        idx = (idx + 1) % items.length;
        render();
      });
    }
    render();
  }

  if (window.NOUS_VIDEOS) {
    initReelCarousel({
      items: window.NOUS_VIDEOS.reels,
      boxId: 'reelBox',
      titleId: 'reelTitleOriginal',
      counterId: 'reelCounter',
      prevId: 'btnReelPrev',
      nextId: 'btnReelNext',
    });
    initReelCarousel({
      items: window.NOUS_VIDEOS.tutoriais,
      boxId: 'tutorialBox',
      titleId: 'tutorialTitleOriginal',
      counterId: 'tutorialCounter',
      prevId: 'btnTutorialPrev',
      nextId: 'btnTutorialNext',
    });
  }
  // Lightbox em tela cheia para as imagens dos jogos (.work-feature img)
  const gameImages = document.querySelectorAll('.work-feature img');
  if (gameImages.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'img-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.innerHTML = `<button class="img-lightbox-close" type="button" aria-label="Fechar imagem">×</button>
      <img class="img-lightbox-img" src="" alt="" />
      <p class="img-lightbox-caption"></p>`;
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector('.img-lightbox-img');
    const lbCaption = lightbox.querySelector('.img-lightbox-caption');
    const lbClose = lightbox.querySelector('.img-lightbox-close');

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function openLightbox(src, alt) {
      lbImg.src = src;
      lbImg.alt = alt || '';
      lbCaption.textContent = alt || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    gameImages.forEach((img) => {
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.addEventListener('click', () => openLightbox(img.currentSrc || img.src, img.alt));
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(img.currentSrc || img.src, img.alt);
        }
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  // Frases rotativas da tela inicial (12s, sem redundâncias, alinhadas ao LoginView)
  const rotatingEl = document.getElementById('rotatingThesis');
  if (rotatingEl) {
    const frases = [
      {
        pt: 'O “Estado” na mão do povo — literalmente — em forma de software. Construído para extinguir as classes políticas burguesas e a lógica do capitalismo.',
        en: 'The “State” in the hands of the people — literally — as software. Built to abolish bourgeois political classes and the logic of capitalism.',
      },
      {
        pt: 'Negação do Arkhon, mas não do Arkhein — leia o livro Nous.',
        en: 'Denial of the Arkhon, but not of the Arkhein — read the Nous book.',
      },
      {
        pt: 'Planejamento coletivo sem classe política. A internet de volta às mãos de quem a constrói.',
        en: 'Collective planning without a political class. The internet back in the hands of those who build it.',
      },
      {
        pt: 'Uma mente coletiva em código aberto.',
        en: 'A collective mind in open source.',
      },
      {
        pt: 'Trabalhar todos, trabalhar menos, produzir o necessário, distribuir tudo.',
        en: 'Everyone works, works less, produces what is necessary, distributes everything.',
      },
      {
        pt: 'Viva os 100 anos da Plataforma Organizacional da União Geral dos Anarquistas 🏴‍☠️',
        en: 'Long live 100 years of the Organizational Platform of the General Union of Anarchists 🏴‍☠️',
      },
      {
        pt: 'Organização sem hierarquia. Tecnologia sem dono.',
        en: 'Organization without hierarchy. Technology without owners.',
      },
      {
        pt: 'Organização massiva e descentralizada para a esquerda radical.',
        en: 'Mass and decentralized organization for the radical left.',
      },
      {
        pt: 'Um único software para todas as coisas.',
        en: 'A single software for everything.',
      },
      {
        pt: 'Feito pelo povo para o povo!',
        en: 'Made by the people for the people!',
      },
      {
        pt: 'Organização massiva para a esquerda radical enfrentar coordenadamente o neonazismo emergente.',
        en: 'Mass organization for the radical left to confront emerging neo-Nazism in a coordinated way.',
      },
      {
        pt: 'Descentralização e despersonalização da política.',
        en: 'Decentralization and depersonalization of politics.',
      },
      {
        pt: 'Educação autogestionária para subversão do poder.',
        en: 'Self-managed education for the subversion of power.',
      },
      {
        pt: 'Agricultura familiar massiva coordenada pela aplicação.',
        en: 'Mass family farming coordinated by the application.',
      },
      {
        pt: 'Construção de movimentos políticos, não de candidatos.',
        en: 'Building political movements, not candidates.',
      },
      {
        pt: 'Princípio cósmico inteligente, eterno e ilimitado, capaz de ordenar os elementos materiais que compõem o universo — Anaxágoras.',
        en: 'Intelligent, eternal, and boundless cosmic principle, capable of ordering the material elements that compose the universe — Anaxagoras.',
      },
      {
        pt: 'A instauração de uma ditadura invisível — como nos ensina Bakunin.',
        en: 'The establishment of an invisible dictatorship — as Bakunin teaches us.',
      },
      {
        pt: 'Todo apoio ao EZLN (Exército Zapatista de Libertação Nacional)',
        en: 'Full support for the EZLN (Zapatista Army of National Liberation)',
      },
    ];
    const DURACAO_FRASE_MS = 12000;
    const thesisStage = document.getElementById('thesisStage');
    const thesisPrev = document.getElementById('thesisPrev');
    const thesisNext = document.getElementById('thesisNext');
    const thesisProgressBar = document.getElementById('thesisProgressBar');

    let idxFrase = 0;
    let pausado = false;
    let acumuladoMs = 0;
    let ultimoTick = Date.now();
    let trocando = false;

    function atualizarBarra() {
      if (!thesisProgressBar) return;
      const pct = Math.min(1, Math.max(0, acumuladoMs / DURACAO_FRASE_MS));
      thesisProgressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }

    function irParaFrase(novoIndice) {
      if (trocando) return;
      trocando = true;
      idxFrase = (novoIndice + frases.length) % frases.length;
      acumuladoMs = 0;
      ultimoTick = Date.now();
      atualizarBarra();
      rotatingEl.classList.add('is-fading');
      setTimeout(() => {
        const atual = frases[idxFrase];
        rotatingEl.textContent = lang === 'en' ? atual.en : atual.pt;
        rotatingEl.setAttribute('data-pt', atual.pt);
        rotatingEl.setAttribute('data-en', atual.en);
        rotatingEl.classList.remove('is-fading');
        trocando = false;
      }, 420);
    }

    if (thesisPrev) {
      thesisPrev.addEventListener('click', () => irParaFrase(idxFrase - 1));
    }
    if (thesisNext) {
      thesisNext.addEventListener('click', () => irParaFrase(idxFrase + 1));
    }
    if (thesisStage) {
      thesisStage.addEventListener('mouseenter', () => {
        pausado = true;
      });
      thesisStage.addEventListener('mouseleave', () => {
        pausado = false;
        ultimoTick = Date.now();
      });
      thesisStage.addEventListener('focusin', () => {
        pausado = true;
      });
      thesisStage.addEventListener('focusout', () => {
        pausado = false;
        ultimoTick = Date.now();
      });
    }

    atualizarBarra();

    setInterval(() => {
      const agora = Date.now();
      const delta = agora - ultimoTick;
      ultimoTick = agora;
      if (pausado || trocando) return;
      acumuladoMs += delta;
      if (acumuladoMs >= DURACAO_FRASE_MS) {
        irParaFrase(idxFrase + 1);
      } else {
        atualizarBarra();
      }
    }, 80);
  }
})();
