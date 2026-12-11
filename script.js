{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero entrance
  requestAnimationFrame(() => document.body.classList.add('loaded'));

  // Mobile menu (fullscreen overlay)
  const nav = document.querySelector('.nav');
  const menuBtn = document.querySelector('.nav-menu');
  const menu = document.getElementById('menu');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', !open);
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Floating booking button (mobile): after the hero, hidden over the footer
  const floatCta = document.querySelector('.float-cta');
  const heroEl = document.querySelector('.hero');
  const footEl = document.querySelector('.foot');
  const updateFloat = () => {
    const pastHero = heroEl.getBoundingClientRect().bottom < 0;
    const atFoot = footEl.getBoundingClientRect().top < innerHeight - 40;
    floatCta.classList.toggle('show', pastHero && !atFoot && !menu.classList.contains('open'));
  };

  // Marquee
  const brands = ['Morpheus8', 'Lutronic XERF', 'DERIVE ULTRA+', 'Juvéderm', 'Sculptra', 'Botox®'];
  const set = brands.map(b => `<span>${b}</span><i>+</i>`).join('');
  document.querySelector('.marquee-track').innerHTML = set + set;

  // Treatment index
  const treatments = [
    ['Morpheus8', 'Tightening · Face & body', 'RF microneedling for laxity, scars and texture', 'morpheus8-face-body', ['#4D423B', '#9C7F69']],
    ['XERF', 'Tightening · Zero downtime', 'Lutronic RF tightening — face, jawline, neck', 'xerf-skin-tightening-lutronic', ['#F1E8F7', '#B194CC']],
    ['DERIVE', 'Hair restoration', 'Exosomes delivered through microneedling', 'derive-hair-restoration', ['#EADBCB', '#B9967A']],
    ['Microneedling', 'Skin & texture', 'Collagen induction for pores and fine lines', 'microneedling-collagen', ['#FCF5EC', '#CFB49C']],
    ['Botox', 'Injectables · ~15 min', 'Forehead lines, crow’s feet, frown lines', 'botox-wrinkle-relaxers', ['#E6D6EE', '#9F7FBE']],
    ['Juvéderm', 'Injectables · Filler', 'Volume and contour, quietly restored', 'dermal-filler-juvederm', ['#D9BFA6', '#6C5F57']],
    ['Sculptra', 'Injectables · Collagen', 'Gradual lift for face and body', 'sculptra-face-body', ['#F1E4D6', '#B194CC']]
  ];
  const CDN = 'https://cdn.prod.website-files.com/69d40aa69e26141512630d95/';
  const photos = {"Morpheus8": "69d40aa69e26141512630ee3_AdobeStock_1201305871.webp", "XERF": "69d40aa69e26141512630ee4_AdobeStock_523647483%20(1).webp", "Juvéderm": "69d424600e8b0fd5753bcd31_AdobeStock_201727927.webp", "Botox": "69fcc57e0420021a83833b06_IMG_6193.JPG", "Sculptra": "69d41b5720747b0d33a7d053_AdobeStock_541310273.webp", "DERIVE": "./room-consult.jpg", "Microneedling": "./room-treatment.jpg"};
  const src = p => p.startsWith('./') ? p : CDN + p;
  const list = document.querySelector('.index');
  list.innerHTML = treatments.map(([name, cat, desc, slug, grad], i) => `
    <li${i === 2 ? ' class="active"' : ''} data-i="${i}">
      <a href="https://lifelongaesthetics.com/services/${slug}">
        <span class="thumb" style="background:${photos[name] ? `url('${src(photos[name])}') center/cover, ` : ''}linear-gradient(150deg, ${grad[0]}, ${grad[1]})" aria-hidden="true"></span>
        <span class="n">${String(i + 1).padStart(2, '0')}</span>
        <span class="name">${name}</span>
        <span class="meta"><small>${cat}</small><p>${desc}</p></span>
        <span class="arr" aria-hidden="true">→</span>
      </a>
    </li>`).join('');

  const rows = [...list.children];
  const cursorImg = document.querySelector('.cursor-img');
  const cursorLabel = cursorImg.querySelector('span');
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

  const setActive = i => {
    rows.forEach(r => r.classList.toggle('active', +r.dataset.i === i));
    const [name, , , , [a, b]] = treatments[i];
    const ph = photos[name];
    cursorImg.style.background = ph ? `url("${src(ph)}") center/cover, ${a}` : `linear-gradient(150deg, ${a}, ${b})`;
    cursorLabel.textContent = ph ? name : `Photo placeholder · ${name}`;
  };
  const follow = () => {
    cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14;
    cursorImg.style.left = cx + 'px'; cursorImg.style.top = cy + 'px';
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(follow) : null;
  };
  rows.forEach(r => {
    r.addEventListener('mouseenter', () => { setActive(+r.dataset.i); cursorImg.classList.add('show'); });
    r.addEventListener('focusin', () => setActive(+r.dataset.i));
  });
  list.addEventListener('mouseleave', () => cursorImg.classList.remove('show'));
  list.addEventListener('mousemove', e => {
    tx = e.clientX + 180; ty = e.clientY;
    if (reduce) { cx = tx; cy = ty; cursorImg.style.left = cx + 'px'; cursorImg.style.top = cy + 'px'; return; }
    if (!raf) raf = requestAnimationFrame(follow);
  });
  Object.values(photos).forEach(p => { const i = new Image(); i.src = src(p); });
  setActive(2);

  // Manifesto: split into words, reveal as you scroll
  const man = document.querySelector('.manifesto');
  man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  const words = [...man.querySelectorAll('.w')];
  const revealWords = () => {
    const r = man.getBoundingClientRect();
    const vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    const n = reduce ? words.length : Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  };

  // Film parallax push-in
  const film = document.querySelector('.film-media');
  const parallax = () => {
    if (reduce) return;
    const r = film.parentElement.getBoundingClientRect();
    const p = Math.min(1, Math.max(-1, -r.top / r.height));
    film.style.transform = `translateY(${p * 6}%) scale(${1 + Math.max(0, p) * 0.06})`;
  };

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { revealWords(); parallax(); updateFloat(); ticking = false; });
  }, { passive: true });
  revealWords(); parallax(); updateFloat();

  // Reveal on scroll
  const revealTargets = document.querySelectorAll('.stats div, .steps div, .spot-stats div, .principles div, .foot-grid div, .story, .concierge, .big, .doctor-name, .spot-title, .foot-cta h2');
  revealTargets.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 80 + 'ms'; });
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  revealTargets.forEach(el => io.observe(el));
  const wm = document.querySelector('.wordmark');
  const wmObs = new IntersectionObserver(([en]) => { if (en.isIntersecting) { wm.classList.add('in'); wmObs.disconnect(); } }, { threshold: 0.1 });
  wmObs.observe(wm);

  // Before / after slider
  const ba = document.querySelector('.ba');
  const range = ba.querySelector('.ba-range');
  const setBA = v => ba.style.setProperty('--x', v + '%');
  range.addEventListener('input', () => setBA(range.value));
  setBA(range.value);

  // Magnetic CTA
  const mag = document.querySelector('.magnet');
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    mag.addEventListener('mousemove', e => {
      const r = mag.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.25;
      mag.style.transform = `translate(${x}px, ${y}px)`;
    });
    mag.addEventListener('mouseleave', () => { mag.style.transform = ''; });
  }
}
