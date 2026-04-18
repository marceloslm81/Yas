/* Header scroll */
const hdr = document.getElementById('site-header');
window.addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 30), { passive: true });

/* Mobile menu */
const hbtn = document.getElementById('hbtn');
const mmenu = document.getElementById('mmenu');
hbtn.addEventListener('click', () => {
  const open = mmenu.classList.toggle('open');
  hbtn.classList.toggle('open', open);
  hbtn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
mmenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mmenu.classList.remove('open'); hbtn.classList.remove('open');
  hbtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
}));

/* Scroll reveal */
const ro = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 75); ro.unobserve(e.target); }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => ro.observe(el));

/* FAQ accordion */
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-btn').setAttribute('aria-expanded', 'false'); });
    if (!isOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
  });
});

/* Animated stat counters */
const cos = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const raw = el.textContent;
    const num = parseFloat(raw.replace(/\D/g, ''));
    const suffix = raw.replace(/[\d.]/g, '');
    if (!num) return;
    let start = 0; const dur = 1600;
    const step = ts => { if (!start) start = ts; const p = Math.min((ts - start) / dur, 1); el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * num) + suffix; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cos.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(c => cos.observe(c));