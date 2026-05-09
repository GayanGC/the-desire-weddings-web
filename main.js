/* ============================================================
   THE DESIRE EVENTS — JavaScript
   ============================================================ */

// ── NAV SCROLL ──────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── HAMBURGER (mobile) ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.cssText = open
    ? ''
    : 'display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;background:rgba(13,27,42,.97);padding:2rem;gap:1.5rem;z-index:99;';
});

// ── REVEAL ON SCROLL ─────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── HERO BUBBLES CANVAS ──────────────────────────────────────
(function initBubbles() {
  const canvas = document.getElementById('bubblesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, bubbles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Bubble {
    constructor() { this.reset(true); }
    reset(init) {
      this.r = 20 + Math.random() * 60;
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + this.r + 10;
      this.vy = -(0.2 + Math.random() * 0.4);
      this.vx = (Math.random() - .5) * .25;
      this.opacity = 0.04 + Math.random() * 0.1;
      this.shimmer = Math.random() * Math.PI * 2;
    }
    update() {
      this.y += this.vy;
      this.x += this.vx;
      this.shimmer += 0.015;
      if (this.y < -this.r * 2) this.reset(false);
    }
    draw() {
      const grad = ctx.createRadialGradient(
        this.x - this.r * .3, this.y - this.r * .3, this.r * .05,
        this.x, this.y, this.r
      );
      const alpha = this.opacity + Math.sin(this.shimmer) * 0.02;
      grad.addColorStop(0, `rgba(255,255,255,${alpha * 2.5})`);
      grad.addColorStop(0.4, `rgba(201,169,110,${alpha * .7})`);
      grad.addColorStop(1, `rgba(255,255,255,0)`);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      // Rim highlight
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,255,255,${alpha * 1.8})`;
      ctx.lineWidth = .8;
      ctx.stroke();
    }
  }

  for (let i = 0; i < 14; i++) bubbles.push(new Bubble());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    bubbles.forEach(b => { b.update(); b.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();

// ── ROSE PETALS ──────────────────────────────────────────────
(function initPetals() {
  const container = document.getElementById('petalsContainer');
  if (!container) return;
  const count = 18;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    const dur   = 8 + Math.random() * 10;
    const delay = Math.random() * 14;
    const drift = (Math.random() - .5) * 120;
    const size  = 6 + Math.random() * 10;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      --dur: ${dur}s;
      --delay: ${delay}s;
      --drift: ${drift}px;
      width: ${size}px;
      height: ${size * 1.4}px;
    `;
    container.appendChild(p);
  }
})();

// ── PORTFOLIO ITEM TILT ──────────────────────────────────────
document.querySelectorAll('.portfolio-item').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width  - .5;
    const cy = (e.clientY - rect.top)  / rect.height - .5;
    item.style.transform = `translateY(-12px) rotateX(${cy * -4}deg) rotateY(${cx * 4}deg)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

// ── SERVICE CARD MOUSE PARALLAX ──────────────────────────────
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width  - .5;
    const cy = (e.clientY - rect.top)  / rect.height - .5;
    card.style.setProperty('animation-play-state', 'paused');
    card.style.transform = `
      translateY(-8px)
      rotateX(${cy * -6}deg)
      rotateY(${cx * 6}deg)
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.removeProperty('animation-play-state');
    card.style.transform = '';
  });
});

// ── CONTACT FORM ─────────────────────────────────────────────
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', e => {
  e.preventDefault();
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;

  // Simulate async submission
  setTimeout(() => {
    submitBtn.textContent = '✓ Inquiry Sent!';
    submitBtn.classList.add('success');
    form.reset();
    setTimeout(() => {
      submitBtn.textContent = 'Inquire Now';
      submitBtn.classList.remove('success');
      submitBtn.disabled = false;
    }, 4000);
  }, 1400);
});

// ── HERO CTA SUBTLE PULSE ─────────────────────────────────────
const heroBtn = document.getElementById('heroBtn');
if (heroBtn) {
  setInterval(() => {
    heroBtn.style.boxShadow = '0 0 40px rgba(201,169,110,.45)';
    setTimeout(() => { heroBtn.style.boxShadow = ''; }, 900);
  }, 3500);
}
