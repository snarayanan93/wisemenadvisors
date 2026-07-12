/* ═══════════════════════════════════════════════════════
   PAGE CHROME
   Small UI utilities that aren't tied to one specific content section:
   - Top scroll-progress bar
   - Back-to-top button
   - The pulsing "Scroll" cue line under the hero
   - A one-time staggered fade-in for the hero/nav on first load per session
═══════════════════════════════════════════════════════════ */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  function updateBar() {
    const doc = document.documentElement;
    const pct = scrollY / (doc.scrollHeight - doc.clientHeight);
    bar.style.transform = `scaleX(${Math.min(pct, 1)})`;
  }
  addEventListener('scroll', updateBar, { passive: true });
  updateBar();
})();

(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  addEventListener('scroll', () => {
    btn.classList.toggle('show', scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

(function initScrollCue() {
  const scLine = document.querySelector('.scroll-line');
  if (!scLine) return;
  let scH = 0, scDir = 1;
  setInterval(() => {
    scH += scDir * 2;
    if (scH >= 60) scDir = -1;
    if (scH <= 0) scDir = 1;
    scLine.style.height = scH + 'px';
  }, 16);
})();

(function initEntrance() {
  const logoEl = document.querySelector('.nav-logo');
  if (sessionStorage.getItem('wma-entered')) {
    if (logoEl) { logoEl.style.opacity = ''; logoEl.style.transform = ''; }
    return;
  }
  sessionStorage.setItem('wma-entered', '1');

  const logo = document.querySelector('.nav-logo-text');
  const h1 = document.querySelector('.hero-h1');
  const rule = document.querySelector('.hero-rule');
  const sub = document.querySelector('.hero-sub');
  const chips = document.querySelector('.hero-chips');
  const actions = document.querySelector('.hero-actions');
  const eyebrow = document.querySelector('.hero-tag');

  const seq = [logo, eyebrow, h1, rule, sub, chips, actions].filter(Boolean);

  seq.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'none';
  });

  seq.forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'opacity .7s cubic-bezier(.4,0,.2,1), transform .7s cubic-bezier(.4,0,.2,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 130);
  });
})();
