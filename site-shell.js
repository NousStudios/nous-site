(function () {
  // Idioma compartilhado em todas as páginas (nous_site_lang)
  const langBtn = document.getElementById('langBtn');
  let lang = localStorage.getItem('nous_site_lang') || (navigator.language.startsWith('pt') ? 'pt' : 'en');

  function applyI18n() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    if (langBtn) langBtn.textContent = lang === 'pt' ? 'EN' : 'PT-BR';
    document.querySelectorAll('[data-pt][data-en]').forEach((el) => {
      const val = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-pt');
      if (val !== null) el.textContent = val;
    });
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

  // Atualiza links de última release na página do App
  const releaseMeta = document.getElementById('releaseMeta');
  if (releaseMeta) {
    fetch('https://api.github.com/repos/NousStudios/nous/releases/latest')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.tag_name) return;
        releaseMeta.textContent =
          (lang === 'en' ? 'Latest release: ' : 'Última versão: ') + data.tag_name;
        const win = (data.assets || []).find((a) => a.name.endsWith('.exe'));
        const apk = (data.assets || []).find((a) => a.name.endsWith('.apk'));
        const btnWin = document.getElementById('btnDlWin');
        const btnApk = document.getElementById('btnDlApk');
        if (btnWin && win) btnWin.href = win.browser_download_url;
        if (btnApk && apk) btnApk.href = apk.browser_download_url;
      })
      .catch(() => {});
  }
})();
