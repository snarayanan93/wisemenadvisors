/* ═══════════════════════════════════════════════════════
   SCROLLING TICKER BAND
   Fills the "Debt Syndication · Project Finance · ..." strip.
   Items are listed twice back-to-back so the CSS scroll animation
   (which shifts by -50%) loops seamlessly.
═══════════════════════════════════════════════════════════ */
(function buildTicker() {
  const items = [
    'Debt Syndication', 'Project Finance', 'Structured Transactions',
    'Working Capital', 'Real Estate Advisory', 'Bond Placement',
    'Private Equity', 'M&A Advisory', 'Corporate Advisory',
    'SME IPO', 'Main Board IPO', 'QIP', 'Rights Issue',
    'Venture Capital', 'Investment Banking',
    'Established 2026', 'Chennai India', 'Global Connects', '16+ Sectors',
    'Global Connects', 'Boutique Advisory', 'Partner-Led Team',
  ];
  const track = document.getElementById('ticker-track');
  let html = '';
  for (let pass = 0; pass < 2; pass++) {
    items.forEach((t) => { html += `<span class="t-item"><span class="t-dot">◆</span> ${t}</span>`; });
  }
  track.innerHTML = html;
})();
