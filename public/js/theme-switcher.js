/* ═══════════════════════════════════════════════════════
   THEME ENGINE
   - 2 themes: brand (default) | pearl
   - Choice is saved to both localStorage and a cookie (365 days), and
     only changes when the visitor manually picks one.
   - Switching plays a circular "paint reveal" animation expanding out
     from the theme-switcher button.
   - Reads image paths from window.WMA_ASSETS (set in the <head>, see
     index.html) rather than embedded base64 — see public/assets/.
═══════════════════════════════════════════════════════════ */
(function ThemeEngine() {

  const ASSETS = function () { return window.WMA_ASSETS || {}; };
  const THEMES = {
    brand: { class: 'theme-brand', ink: '#ffffff' },
    pearl: { class: 'theme-pearl', ink: '#f3f6ff' },
  };

  function showLogoText(wrap) {
    wrap.classList.remove('has-logo-img');
    wrap.classList.add('logo-fallback');
  }

  function showLogoImg(wrap) {
    wrap.classList.add('has-logo-img');
    wrap.classList.remove('logo-fallback');
  }

  function setLogoImg(img, src) {
    const wrap = img.closest('.nav-logo, .foot-brand-wrap');
    if (!wrap) return;

    if (!src) {
      img.removeAttribute('src');
      showLogoText(wrap);
      return;
    }

    img.onerror = function () { showLogoText(wrap); };
    img.onload = function () {
      if (img.naturalWidth > 0) showLogoImg(wrap);
      else showLogoText(wrap);
    };

    if (img.src !== src) img.src = src;
    else if (img.complete && img.naturalWidth > 0) showLogoImg(wrap);
    else if (img.complete) showLogoText(wrap);
  }

  function applyThemeLogos(themeName) {
    const pack = ASSETS()[themeName];
    document.querySelectorAll('.site-logo-img').forEach((img) => {
      setLogoImg(img, pack && pack.logo ? pack.logo : null);
    });
  }

  function syncAssets(themeName) {
    const pack = ASSETS()[themeName] || ASSETS().brand || {};
    const fav = document.getElementById('site-favicon');
    const apple = document.getElementById('site-apple-icon');
    if (fav && pack.favicon) {
      fav.href = pack.favicon;
      fav.type = 'image/png';
    }
    if (apple) apple.href = pack.apple || pack.favicon || fav.href;
    applyThemeLogos(themeName);
  }

  function initLogoFallback() {
    const theme = document.documentElement.classList.contains('theme-pearl') ? 'pearl' : 'brand';
    applyThemeLogos(theme);
  }

  function saveTheme(val) {
    try { localStorage.setItem('wma-theme', val); } catch (e) {}
    try {
      const exp = new Date(Date.now() + 365 * 864e5).toUTCString();
      document.cookie = 'wma-theme=' + val + ';expires=' + exp + ';path=/;SameSite=Lax';
    } catch (e) {}
  }

  function loadTheme() {
    try {
      const ls = localStorage.getItem('wma-theme');
      if (ls) return ls;
    } catch (e) {}
    try {
      const c = (document.cookie.split('; ').find((r) => r.startsWith('wma-theme=')) || '');
      if (c) return c.split('=')[1];
    } catch (e) {}
    return null;
  }

  function applyClass(themeName) {
    const html = document.documentElement;
    html.classList.remove('theme-brand', 'theme-pearl');
    const cls = THEMES[themeName]?.class;
    if (cls) html.classList.add(cls);
    syncAssets(themeName);
  }

  function syncUI(themeName) {
    document.querySelectorAll('.tp-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === themeName);
    });
  }

  function revealTheme(themeName, originX, originY) {
    if (!THEMES[themeName]) return;

    const ov = document.createElement('div');
    ov.id = 'theme-reveal';
    ov.style.background = THEMES[themeName].ink;
    ov.style.clipPath = `circle(0px at ${originX}px ${originY}px)`;
    document.body.appendChild(ov);

    ov.getBoundingClientRect(); // force reflow so the transition starts

    const maxR = Math.ceil(
      Math.hypot(Math.max(originX, innerWidth - originX), Math.max(originY, innerHeight - originY))
    );

    ov.style.transition = 'clip-path .72s cubic-bezier(.4,0,.2,1)';
    ov.style.clipPath = `circle(${maxR}px at ${originX}px ${originY}px)`;

    setTimeout(() => {
      applyClass(themeName);
      syncUI(themeName);
    }, 360);

    setTimeout(() => {
      ov.style.transition = 'opacity .45s ease';
      ov.style.opacity = '0';
      setTimeout(() => ov.remove(), 460);
    }, 620);
  }

  const trig = document.getElementById('theme-trig');
  const panel = document.getElementById('theme-panel');

  function openPanel() { panel.classList.add('show'); trig.classList.add('open'); }
  function closePanel() { panel.classList.remove('show'); trig.classList.remove('open'); }
  function togglePanel(e) { e.stopPropagation(); panel.classList.contains('show') ? closePanel() : openPanel(); }

  trig.addEventListener('click', togglePanel);
  document.addEventListener('click', (e) => {
    if (!document.getElementById('theme-rig').contains(e.target)) closePanel();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });

  document.querySelectorAll('.tp-opt').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const chosen = btn.dataset.theme;
      if (btn.classList.contains('active')) { closePanel(); return; }

      const trigRect = trig.getBoundingClientRect();
      const ox = trigRect.left + trigRect.width / 2;
      const oy = trigRect.top + trigRect.height / 2;

      saveTheme(chosen);
      closePanel();
      setTimeout(() => revealTheme(chosen, ox, oy), 150);
    });
  });

  const saved = loadTheme();
  const boot = (saved && THEMES[saved]) ? saved : 'brand';
  applyClass(boot); // the inline <head> script already set the class; this keeps JS state in sync
  syncUI(boot);
  initLogoFallback();

  setTimeout(() => {
    trig.style.boxShadow = '0 8px 32px rgba(0,0,0,.5), 0 0 0 12px rgba(var(--accent-rgb),.15)';
    setTimeout(() => { trig.style.boxShadow = ''; }, 800);
  }, 1800);

})();
