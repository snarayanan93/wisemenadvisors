/* ═══════════════════════════════════════════════════════
   MERCHANT BANKING SERVICE TABS
   Switches between the Primary Market / Secondary Market / Other Advisory
   panes, with a short slide-out/slide-in transition between them.

   Note: the original file defined a plain (non-animated) version of this
   function first, then fully replaced it later with this animated version
   via "window.mbTab = ...". Since only the final, animated behaviour ever
   actually ran, this file just contains that final version directly.

   Declared as a plain top-level function (not const) so it becomes a
   global — the tab buttons call it via inline onclick="mbTab(this,'prim')".
═══════════════════════════════════════════════════════════ */
function mbTab(tabEl, id) {
  const current = document.querySelector('.mb-pane.on');
  const next = document.getElementById('tab-' + id);
  if (!next || next === current) return;

  document.querySelectorAll('.mb-tab').forEach((t) => t.classList.remove('on'));
  tabEl.classList.add('on');

  if (current) {
    current.style.animation = 'mbSlideOut .28s cubic-bezier(.4,0,.2,1) both';
    setTimeout(() => {
      current.classList.remove('on');
      current.style.animation = '';
      next.classList.add('on');
      next.style.animation = 'mbSlideIn .4s cubic-bezier(.4,0,.2,1) both';
      setTimeout(() => { next.style.animation = ''; }, 420);
    }, 280);
  } else {
    next.classList.add('on');
  }
}
