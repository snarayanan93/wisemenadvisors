/* ═══════════════════════════════════════════════════════
   HERO CANVAS PARTICLE SYSTEM
   Draws the faint moving dots + connecting lines behind the hero text.
═══════════════════════════════════════════════════════════ */
const cv = document.getElementById('hero-canvas');
const ctx = cv.getContext('2d');
let W, H, particles = [];
let mouse = { x: -9999, y: -9999 };

const GOLD = (a) => {
  const rgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '200,168,75';
  return `rgba(${rgb},${a})`;
};

function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
resize();
addEventListener('resize', resize);
addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

class Dot {
  constructor() { this.init(); }
  init() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.r = Math.random() * 1.6 + 0.2;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.a = Math.random() * 0.55 + 0.08;
  }
  step() {
    this.x += this.vx;
    this.y += this.vy;
    const dx = this.x - mouse.x, dy = this.y - mouse.y;
    const d = Math.hypot(dx, dy);
    if (d < 130) {
      const f = (130 - d) / 130 * 0.025;
      this.x += dx * f;
      this.y += dy * f;
    }
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = GOLD(this.a);
    ctx.fill();
  }
}

for (let i = 0; i < 130; i++) particles.push(new Dot());

function links() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 115) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = GOLD(0.07 * (1 - d / 115));
        ctx.lineWidth = 0.4;
        ctx.stroke();
      }
    }
  }
}

function loop() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach((p) => { p.step(); p.draw(); });
  links();
  requestAnimationFrame(loop);
}
loop();
