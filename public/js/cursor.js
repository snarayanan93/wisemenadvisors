/* ═══════════════════════════════════════════════════════
   CUSTOM CURSOR
   Replaces the OS cursor with a small dot + a lagging ring that expands
   over clickable elements. Skipped entirely on touch devices.
═══════════════════════════════════════════════════════════ */
(function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover:none)').matches) return; // touch device

  let rx = -99, ry = -99; // ring follows with lag

  document.addEventListener('mousemove', (e) => {
    const x = e.clientX, y = e.clientY;
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    rx += (x - rx) * 0.14;
    ry += (y - ry) * 0.14;
  });

  function lerpRing() {
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(lerpRing);
  }
  lerpRing();

  const hoverEls = 'a:not(.btn-gold):not(.btn-ghost),button:not(.btn-gold):not(.btn-ghost),.tp-opt,.burger,.testi-btn,.mb-tab,.stag,.off-card,.nav-btn,[onclick],.track-card,.doc-card';
  document.querySelectorAll(hoverEls).forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();
