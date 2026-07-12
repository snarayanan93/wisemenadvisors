/* ═══════════════════════════════════════════════════════
   SECTOR TAG CLOUD
   - Staggers each tag's entrance animation as the section scrolls in.
   - After that, randomly "breathes" (gently pulses) 2-3 tags at a time
     every few seconds, just as a subtle ambient touch.
═══════════════════════════════════════════════════════════ */
(function initStagger() {
  const els = Array.from(document.querySelectorAll('.stag'));
  if (!els.length) return;

  const delay = 45;
  els.forEach((el, i) => { el.style.transitionDelay = `${i * delay}ms`; });

  const obs = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      obs.disconnect();
      setTimeout(() => {
        els.forEach((el) => { el.style.transitionDelay = ''; });
      }, els.length * delay + 700);
    }
  }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

  const parent = els[0].closest('.tags-cloud');
  obs.observe(parent || els[0]);
})();

(function initBreathing() {
  const tags = Array.from(document.querySelectorAll('.stag'));
  if (!tags.length) return;

  function breathe() {
    const picks = [...tags].sort(() => Math.random() - 0.5).slice(0, 3);
    picks.forEach((tag) => {
      tag.classList.add('breathing');
      setTimeout(() => tag.classList.remove('breathing'), 2900);
    });
  }

  const tagsCloud = document.querySelector('.tags-cloud');
  if (!tagsCloud) return;

  const breatheObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      setTimeout(breathe, 800);
      setInterval(breathe, 3800);
      breatheObs.disconnect();
    }
  }, { threshold: 0.3 });
  breatheObs.observe(tagsCloud);
})();
