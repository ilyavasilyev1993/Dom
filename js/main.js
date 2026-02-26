document.addEventListener('DOMContentLoaded', () => {
  // Header scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Burger
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const overlay = document.getElementById('navOverlay');
  if (burger && nav) {
    const close = () => { burger.classList.remove('active'); nav.classList.remove('open'); if (overlay) overlay.classList.remove('show'); };
    burger.addEventListener('click', () => { burger.classList.toggle('active'); nav.classList.toggle('open'); if (overlay) overlay.classList.toggle('show'); });
    if (overlay) overlay.addEventListener('click', close);
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  }

  // Reveal
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // CTA scroll
  ['headerCta', 'heroCta', 'ctaBtn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => {
      document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Form
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('formName');
      const phone = document.getElementById('formPhone');
      [name, phone].forEach(el => el.classList.remove('error'));
      let valid = true;
      if (!name.value.trim()) { name.classList.add('error'); valid = false; }
      if (phone.value.replace(/\D/g, '').length < 11) { phone.classList.add('error'); valid = false; }
      if (!valid) return;
      form.style.display = 'none';
      success.classList.add('show');
    });
  }

  // Phone mask
  document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (!v.length) { e.target.value = ''; return; }
      if (v[0] === '8') v = '7' + v.slice(1);
      if (v[0] !== '7') v = '7' + v;
      let f = '+7';
      if (v.length > 1) f += ' (' + v.slice(1, 4);
      if (v.length > 4) f += ') ' + v.slice(4, 7);
      if (v.length > 7) f += '-' + v.slice(7, 9);
      if (v.length > 9) f += '-' + v.slice(9, 11);
      e.target.value = f;
    });
  });
});
