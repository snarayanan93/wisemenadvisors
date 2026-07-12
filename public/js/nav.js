/* ═══════════════════════════════════════════════════════
   NAVIGATION
   - Adds a "stuck" style to the navbar once the page scrolls.
   - Opens/closes the mobile hamburger menu.
   - Makes anchor links (#about, #contact, ...) scroll smoothly.
   - Highlights the matching nav link as each section scrolls into view.
═══════════════════════════════════════════════════════════ */
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('stuck', scrollY > 50));

const burger = document.getElementById('burger');
const mob = document.getElementById('mob');
const mobClose = document.getElementById('mob-close');

burger.addEventListener('click', () => {
  burger.classList.toggle('x');
  mob.classList.toggle('show');
  document.body.style.overflow = mob.classList.contains('show') ? 'hidden' : '';
});
mobClose.addEventListener('click', closeMob);

// Declared as a plain top-level function (not a const arrow function) so it
// becomes a global — the mobile menu links call it via inline onclick="closeMob()".
function closeMob() {
  burger.classList.remove('x');
  mob.classList.remove('show');
  document.body.style.overflow = '';
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const tgt = document.querySelector(a.getAttribute('href'));
    if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-list a');
const activeLinkObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      navLinks.forEach((a) => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + e.target.id) a.style.color = 'var(--gold)';
      });
    }
  });
}, { threshold: 0.45 });
sections.forEach((s) => activeLinkObserver.observe(s));
