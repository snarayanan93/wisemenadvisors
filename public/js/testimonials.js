/* ═══════════════════════════════════════════════════════
   TESTIMONIAL SLIDER
   Slides between client quotes, auto-advances every 6.5s, and drives the
   thin progress bar underneath that restarts on every slide change.

   Note: the original file added the progress-bar reset by monkey-patching
   window.tGo after the fact. Here it's just written directly inside tGo —
   same end result, one less layer of indirection.

   tGo / tNext / tPrev are plain top-level functions (not const) so they
   become globals — the prev/next buttons and dot indicators call them via
   inline onclick="tNext()" / onclick="tGo(0)" etc.
═══════════════════════════════════════════════════════════ */
let tCur = 0;
const tTotal = 2;
const tTrack = document.getElementById('testi-track');
const tDots = document.querySelectorAll('.tdot');
const tBar = document.getElementById('testi-bar');

function resetTestiBar() {
  if (!tBar) return;
  tBar.classList.remove('running');
  void tBar.offsetWidth; // force reflow so the CSS animation restarts
  tBar.classList.add('running');
}

function tGo(i) {
  tCur = i;
  tTrack.style.transform = `translateX(-${i * 100}%)`;
  tDots.forEach((d, j) => d.classList.toggle('on', j === i));
  resetTestiBar();
}
function tNext() { tGo((tCur + 1) % tTotal); }
function tPrev() { tGo((tCur - 1 + tTotal) % tTotal); }

setInterval(tNext, 6500);
resetTestiBar();
