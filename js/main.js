/* ============================================================
   PARAMOUNT GREEN LANDSCAPING SOLUTIONS — Main JS
   ============================================================ */

/* ---- Mobile Menu ---- */
const hamburger   = document.querySelector('.nav-hamburger');
const mobileMenu  = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
    }
  });
}

/* ---- Sticky Nav ---- */
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ---- Active Nav Link ---- */
(function markActive() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === page || (href === 'index.html' && page === '')) {
      a.classList.add('active');
    }
  });
})();

/* ---- Scroll Reveal ---- */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();

/* ---- Animated Counters ---- */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur    = 1600;
      const fps    = 60;
      const inc    = target / (dur / (1000 / fps));
      let cur = 0;
      const timer = setInterval(() => {
        cur += inc;
        if (cur >= target) { el.textContent = target + suffix; clearInterval(timer); }
        else               { el.textContent = Math.floor(cur) + suffix; }
      }, 1000 / fps);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => io.observe(c));
})();

/* ---- Contact Form → WhatsApp ---- */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name     = form.querySelector('#name').value.trim();
    const phone    = form.querySelector('#phone').value.trim();
    const location = (form.querySelector('#location') || {}).value || 'Machakos';
    const service  = (form.querySelector('#service') || {}).value || 'landscaping services';
    const message  = (form.querySelector('#message') || {}).value.trim();
    const successEl = document.querySelector('.form-success');
    const submitBtn = form.querySelector('[type="submit"]');

    if (!name || !phone) return;

    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const text = `Hi, my name is ${name}. I need ${service} in ${location}. ${message ? message + '.' : ''} Please call me back on ${phone}.`;
    const waUrl = `https://wa.me/254723615365?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      if (successEl) successEl.classList.add('show');
      submitBtn.textContent = 'Sent! Redirecting to WhatsApp...';
      setTimeout(() => {
        window.open(waUrl, '_blank');
        form.reset();
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
        if (successEl) setTimeout(() => successEl.classList.remove('show'), 5000);
      }, 900);
    }, 700);
  });
}

/* ---- FAQ Accordion ---- */
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ---- Smooth Scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) {
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- Gallery Lightbox (simple) ---- */
(function initLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  const overlay = document.createElement('div');
  overlay.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;align-items:center;justify-content:center;';
  overlay.innerHTML = `
    <button id="lb-close" style="position:absolute;top:20px;right:28px;background:none;border:none;color:#fff;font-size:2.2rem;cursor:pointer;line-height:1;">&times;</button>
    <button id="lb-prev" style="position:absolute;left:20px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.15);border:none;color:#fff;font-size:1.8rem;cursor:pointer;padding:10px 16px;border-radius:8px;">&#8249;</button>
    <img id="lb-img" style="max-width:92vw;max-height:88vh;object-fit:contain;border-radius:8px;" alt="Project photo">
    <button id="lb-next" style="position:absolute;right:20px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.15);border:none;color:#fff;font-size:1.8rem;cursor:pointer;padding:10px 16px;border-radius:8px;">&#8250;</button>`;
  document.body.appendChild(overlay);

  let idx = 0;
  const imgs = Array.from(items).map(i => i.querySelector('img'));
  const show = i => { idx = (i + imgs.length) % imgs.length; overlay.querySelector('#lb-img').src = imgs[idx].src; overlay.style.display = 'flex'; };

  items.forEach((item, i) => item.addEventListener('click', () => show(i)));
  overlay.querySelector('#lb-close').addEventListener('click', () => overlay.style.display = 'none');
  overlay.querySelector('#lb-prev').addEventListener('click',  () => show(idx - 1));
  overlay.querySelector('#lb-next').addEventListener('click',  () => show(idx + 1));
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.style.display = 'none'; });
  document.addEventListener('keydown', e => {
    if (overlay.style.display !== 'flex') return;
    if (e.key === 'Escape') overlay.style.display = 'none';
    if (e.key === 'ArrowLeft')  show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
