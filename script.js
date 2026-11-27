(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Header: efeito ao rolar
  const header = $('#header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu mobile
  const burger = $('#burger');
  const menu = $('#menu');
  const toggleMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  // Animação de entrada (scroll reveal) + contador
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count);
    const dec = +el.dataset.decimals || 0;
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec).replace('.', ',');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      $$('[data-count]', e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 90}ms`;
    io.observe(el);
  });

  // Slider de depoimentos
  const slides = $('.slides');
  const total = $$('.slide').length;
  const dots = $('#dots');
  let idx = 0, timer;
  for (let i = 0; i < total; i++) {
    const d = document.createElement('i');
    d.addEventListener('click', () => go(i, true));
    dots.appendChild(d);
  }
  function go(n, user) {
    idx = (n + total) % total;
    slides.style.transform = `translateX(-${idx * 100}%)`;
    $$('i', dots).forEach((d, i) => d.classList.toggle('active', i === idx));
    if (user) restart();
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(idx + 1), 6000);
  }
  $('#prev').addEventListener('click', () => go(idx - 1, true));
  $('#next').addEventListener('click', () => go(idx + 1, true));
  go(0); restart();

  // FAQ: abre um por vez
  const details = $$('.faq details');
  details.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) details.forEach(o => o !== d && (o.open = false));
  }));

  // Formulário -> WhatsApp
  const WA_NUMBER = '5513988829212';
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = $('#nome').value.trim();
    const servico = $('#servico').value;
    const periodo = $('#periodo').value;
    const msg = $('#msg').value.trim();
    const err = $('#formError');

    if (nome.length < 2 || !servico) {
      err.textContent = 'Por favor, informe seu nome e o tipo de atendimento.';
      return;
    }
    err.textContent = '';

    const texto =
      `Olá, Letícia! Meu nome é ${nome}.\n` +
      `Tenho interesse em: ${servico}.\n` +
      `Melhor período: ${periodo}.` +
      (msg ? `\nMensagem: ${msg}` : '');

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });

  // Ano no rodapé
  $('#year').textContent = new Date().getFullYear();
})();