/* ═══════════════════════════════════════════════════════
   3D MOUSE-TILT ON CARDS
   Tilts offering/track/document/team cards slightly toward the cursor.
═══════════════════════════════════════════════════════════ */
(function initTilt() {
  const TILT_MAX = 10; // degrees

  function addTilt(selector) {
    document.querySelectorAll(selector).forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        const rx = -y * TILT_MAX;
        const ry = x * TILT_MAX;
        card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform .55s cubic-bezier(.4,0,.2,1)';
        setTimeout(() => { card.style.transition = ''; }, 560);
      });
    });
  }

  addTilt('.off-card');
  addTilt('.track-card');
  addTilt('.doc-card');
  addTilt('.team-card');
})();
