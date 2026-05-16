/* ── Fade-in on scroll ── */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fu').forEach(el => obs.observe(el));
  setTimeout(() => document.querySelectorAll('.hero-body .fu').forEach(el => el.classList.add('in')), 80);

  /* ── Back to top ── */
  const btt = document.getElementById('btt');
  window.addEventListener('scroll', () => btt.classList.toggle('show', scrollY > 350));

  /* ── Hero image fallback ── */
  const hp = document.getElementById('heroPhoto');
  if (!hp.complete || hp.naturalWidth === 0) hp.dispatchEvent(new Event('error'));

  /* ── Active nav highlight ── */
  const sections = [
    { id: 'home',     link: '#home' },
    { id: 'about',    link: '#about' },
    { id: 'services', link: '#services' },
    { id: 'process',  link: '#process' },
    { id: 'contact',  link: '#contact' },
  ];
  window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el && scrollY >= el.offsetTop - 80) current = s.id;
    });
    document.querySelectorAll('.nav-menu a').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
  });

  /* ── Toast ── */
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3500);
  }

  /* ── Service modal opener ── */
  function openService(title, icon, desc, features) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalSub').textContent = 'Solusi profesional untuk bisnis Anda';
    document.getElementById('modalIcon').innerHTML = `<i class="bi ${icon}"></i>`;
    document.getElementById('modalDesc').textContent = desc;
    const ul = document.getElementById('modalFeatures');
    ul.innerHTML = features.map(f => `<li>✓ ${f}</li>`).join('');
    new bootstrap.Modal(document.getElementById('serviceModal')).show();
    return false;
  }

  /* ── Info modal opener (privacy, terms, cookie) ── */
  function openInfo(title, body) {
    document.getElementById('infoModalTitle').textContent = title;
    document.getElementById('infoModalBody').textContent = body;
    new bootstrap.Modal(document.getElementById('infoModal')).show();
    return false;
  }

  /* ── Newsletter subscribe ── */
  function subscribeNewsletter() {
    const input = document.getElementById('nlEmail');
    if (!input.value || !input.value.includes('@')) {
      showToast('Masukkan alamat email yang valid.');
      return;
    }
    input.value = '';
    showToast('Berhasil berlangganan! Terima kasih telah bergabung.');
  }