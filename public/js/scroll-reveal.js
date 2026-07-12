/* ═══════════════════════════════════════════════════════
   SCROLL-TRIGGERED REVEALS
   - Fades/slides in any element tagged .rv / .rv-l / .rv-r once it enters
     the viewport (CSS handles the actual transition; this just toggles .on).
   - Animates the big numbers in the stats band counting up from 0.
   - Adds a one-time gold "shine" sweep across each stat number right
     after it finishes counting.

   Note: the original file also had a second, separate IntersectionObserver
   that faded in .off-card elements individually — but every .off-card
   already carries the .rv class, so that second observer was fully
   redundant with the one below. It's been removed here; no visible
   behaviour changes.
═══════════════════════════════════════════════════════════ */
const rvAll = document.querySelectorAll('.rv,.rv-l,.rv-r');
const rvObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('on'); });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
rvAll.forEach((el) => rvObs.observe(el));

function runCounter(el) {
  const target = +el.dataset.target;
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 2200;
  const t0 = performance.now();
  const tick = (now) => {
    const pct = Math.min((now - t0) / duration, 1);
    const ease = 1 - Math.pow(1 - pct, 3);
    el.textContent = prefix + Math.round(ease * target) + suffix;
    if (pct < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const statsEl = document.getElementById('stats');

if (statsEl) {
  const statsObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = '1';
        e.target.querySelectorAll('[data-target]').forEach(runCounter);
      }
    });
  }, { threshold: 0.4 });
  statsObs.observe(statsEl);

  // Shine sweep fires ~100ms after the 2200ms counter animation ends.
  const shineObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.shined) {
        e.target.dataset.shined = '1';
        const nums = e.target.querySelectorAll('[data-target]');
        nums.forEach((num, i) => {
          setTimeout(() => {
            num.classList.add('shine-done');
            setTimeout(() => num.classList.remove('shine-done'), 1600);
          }, 2300 + i * 150);
        });
      }
    });
  }, { threshold: 0.4 });
  shineObs.observe(statsEl);
}
