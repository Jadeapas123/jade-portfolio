/* =========================================================
   Main app — rendering, loader, navigation, GSAP animations,
   interactions and contact form.
   ========================================================= */
(function () {
  'use strict';
  const { config, skills, projects, timeline } = window.SITE;
  const ICONS = window.ICONS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Render content ---------------- */
  $('#skillsGrid').innerHTML = skills.map((s) => `
    <article class="skill">
      <div class="skill__icon">${ICONS[s.icon]}</div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
      <div class="skill__track" aria-hidden="true"><span></span></div>
      <div class="tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    </article>`).join('');

  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  $('#projectsGrid').innerHTML = projects.map((p, i) => `
    <article class="project project--${p.size}">
      <div class="project__art">${window.PROJECT_ART(p.art)}</div>
      <div class="project__body">
        <span class="project__kind">${esc(p.kind)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <button class="project__btn" type="button" data-project="${i}">View Project ${arrow}</button>
      </div>
    </article>`).join('');

  $('#timeline').insertAdjacentHTML('beforeend', timeline.map((t, i) => `
    <div class="tl ${i % 2 ? 'tl--right' : 'tl--left'}">
      <span class="tl__marker" aria-hidden="true"></span>
      <div class="tl__card glass">
        <span class="tl__meta">${esc(t.meta)}</span>
        <h3>${esc(t.title)}</h3>
        <p class="tl__org">${esc(t.org)}</p>
        <p>${esc(t.text)}</p>
      </div>
    </div>`).join(''));

  $('#socials').innerHTML = config.socials.filter((s) => s.url).map((s) =>
    `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${ICONS[s.icon] || ''}<span>${esc(s.name)}</span></a>`).join('');

  const emailLink = $('#emailLink');
  emailLink.textContent = config.email;
  emailLink.href = 'mailto:' + config.email;
  $('#year').textContent = new Date().getFullYear();

  /* ---------------- 3D scenes ---------------- */
  const hero = window.HeroScene ? window.HeroScene.init($('#heroCanvas')) : null;
  const lab = window.LabScene ? window.LabScene.init($('#labCanvas'), $('#labCaption')) : null;
  if (window.ContactBg) window.ContactBg.init($('#contactCanvas'));

  $$('.lab__tab').forEach((btn) => btn.addEventListener('click', () => {
    $$('.lab__tab').forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('is-active'); btn.setAttribute('aria-selected', 'true');
    if (lab) lab.show(+btn.dataset.scene);
  }));
  if (!lab) { const w = $('.lab__canvas-wrap'); if (w) w.insertAdjacentHTML('beforeend', '<p style="position:absolute;inset:0;display:grid;place-items:center;color:var(--muted)">3D needs WebGL, which this browser has turned off.</p>'); }

  /* ---------------- Hero title: split into chars ---------------- */
  $$('.hero__title .split').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) =>
      `<span style="display:inline-block;white-space:nowrap">${[...w].map((c) => `<span class="char">${esc(c)}</span>`).join('')}</span>`
    ).join(' ');
  });

  /* ---------------- Initial states (only if GSAP loaded) ---------------- */
  if (hasGSAP && !reduce) {
    gsap.set('.hero__title .char', { yPercent: 115, rotate: 6 });
    gsap.set('.reveal-up', { y: 30, opacity: 0 });
    gsap.set('.reveal-photo', { opacity: 0, scale: 0.92, y: 30 });
    gsap.set('.nav', { y: -30, opacity: 0 });
    gsap.set('.scroll-cue', { opacity: 0 });
  }

  /* ---------------- Loader ---------------- */
  const loader = $('#loader'), bar = $('#loaderBar'), count = $('#loaderCount');
  const start = performance.now();
  let progress = 0, loaded = false;
  window.addEventListener('load', () => { loaded = true; });
  if (document.readyState === 'complete') loaded = true;

  (function tick() {
    const elapsed = performance.now() - start;
    const target = loaded ? 100 : Math.min(90, elapsed / 25);
    progress += (target - progress) * 0.12;
    if (loaded && elapsed > 900 && progress > 99.4) progress = 100;
    bar.style.width = progress + '%';
    count.textContent = Math.round(progress);
    if (progress >= 100) return finishLoading();
    requestAnimationFrame(tick);
  })();

  function finishLoading() {
    document.body.classList.remove('is-loading');
    if (!hasGSAP || reduce) {
      loader.style.display = 'none';
      if (hero) hero.intro();
      return;
    }
    const tl = gsap.timeline();
    tl.to('.loader__inner', { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' })
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
      .set(loader, { display: 'none' })
      .add(() => hero && hero.intro(), '-=0.6')
      // clearProps: a leftover transform would trap the fixed mobile menu inside the nav bar
      .to('.nav', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }, '-=0.5')
      .to('.hero__title .char', { yPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.025 }, '-=0.6')
      .to('.reveal-up', { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12 }, '-=0.9')
      .to('.reveal-photo', { opacity: 1, scale: 1, y: 0, duration: 1.3, ease: 'expo.out' }, '-=1.1')
      .to('.scroll-cue', { opacity: 1, duration: 0.6 }, '-=0.4')
      .add(() => ScrollTrigger.refresh());
  }

  /* ---------------- Navigation ---------------- */
  const nav = $('#nav'), toggle = $('#navToggle'), menu = $('#navMenu');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function closeMenu() { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); document.body.style.overflow = ''; }
  toggle.addEventListener('click', () => {
    const open = !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenu(); closeModal(); } });

  // Active link highlighting
  const navLinks = $$('.nav__menu a');
  const sections = $$('main section[id]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  // Animated section transitions (curtain wipe for long jumps, smooth scroll for short)
  const curtain = $('#curtain');
  function jumpTo(target) {
    const top = target.getBoundingClientRect().top + window.scrollY - (target.id === 'home' ? 0 : 60);
    const far = Math.abs(top - window.scrollY) > window.innerHeight * 1.6;
    if (!hasGSAP || reduce || !far) { window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' }); return; }
    const html = document.documentElement;
    gsap.timeline()
      .set(curtain, { transformOrigin: 'bottom' })
      .to(curtain, { scaleY: 1, duration: 0.5, ease: 'expo.in' })
      .add(() => { html.style.scrollBehavior = 'auto'; window.scrollTo(0, top); html.style.scrollBehavior = ''; ScrollTrigger.update(); })
      .set(curtain, { transformOrigin: 'top' })
      .to(curtain, { scaleY: 0, duration: 0.7, ease: 'expo.out' });
  }
  $$('[data-link]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id && id.startsWith('#') ? $(id) : null;
    if (!target) return;
    e.preventDefault();
    closeMenu();
    jumpTo(target);
  }));

  /* ---------------- Cursor + magnetic buttons ---------------- */
  if (finePointer && !reduce) {
    const cursor = $('#cursor');
    let cx = innerWidth / 2, cy = innerHeight / 2, x = cx, y = cy;
    window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; cursor.style.opacity = 1; }, { passive: true });
    (function follow() { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(follow); })();
    document.addEventListener('pointerover', (e) => cursor.classList.toggle('is-hover', !!e.target.closest('a,button,.project,.skill,input,textarea,select')));

    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${mx * 0.25}px, ${my * 0.35}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1), box-shadow .4s';
        btn.style.transform = '';
        setTimeout(() => (btn.style.transition = ''), 600);
      });
    });

    // Spotlight border on skill cards
    $$('.skill').forEach((c) => c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--x', e.clientX - r.left + 'px');
      c.style.setProperty('--y', e.clientY - r.top + 'px');
    }));

    // 3D tilt on About photo
    const tilt = $('.tilt');
    if (tilt) {
      tilt.addEventListener('pointermove', (e) => {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        tilt.style.transform = `perspective(900px) rotateY(${(px - .5) * 10}deg) rotateX(${(.5 - py) * 10}deg)`;
        tilt.style.setProperty('--sx', px * 100 + '%'); tilt.style.setProperty('--sy', py * 100 + '%');
      });
      tilt.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    }
  }

  /* ---------------- Scroll animations ---------------- */
  function countUp(el) {
    const to = +el.dataset.to;
    if (!hasGSAP || reduce) { el.textContent = to; return; }
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) });
  }

  if (hasGSAP && !reduce) {
    // Generic section entrances
    gsap.set('.anim', { opacity: 0 });
    ScrollTrigger.batch('.anim', {
      start: 'top 88%', once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1, overwrite: true })
    });

    // Counters
    $$('.count').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el) }));

    // Skills cards + progress tracks
    gsap.set('.skill', { y: 60, opacity: 0 });
    ScrollTrigger.batch('.skill', {
      start: 'top 90%', once: true,
      onEnter: (els) => {
        gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08 });
        els.forEach((el, i) => gsap.to($('.skill__track span', el), { scaleX: 1, duration: 1.4, delay: 0.3 + i * 0.08, ease: 'power3.inOut' }));
      }
    });

    // Projects: clip reveal + image scale
    $$('.project').forEach((p) => {
      gsap.fromTo(p, { y: 80, opacity: 0, clipPath: 'inset(12% 6% 12% 6% round 22px)' },
        { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.3, ease: 'expo.out',
          scrollTrigger: { trigger: p, start: 'top 88%', once: true }, clearProps: 'clipPath' });
      gsap.fromTo($('.project__art svg', p), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Parallax
    $$('[data-parallax]').forEach((el) => gsap.to(el, { y: +el.dataset.parallax, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));

    // Hero content drifts as you leave
    gsap.to('.hero__content', { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // Timeline line + items
    gsap.to('#timelineFill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } });
    $$('.tl').forEach((item) => {
      const left = item.classList.contains('tl--left') && window.innerWidth > 800;
      gsap.fromTo($('.tl__card', item), { x: left ? -60 : 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 85%', once: true } });
      gsap.fromTo($('.tl__marker', item), { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(3)', scrollTrigger: { trigger: item, start: 'top 80%', once: true } });
    });

    // 3D lab stage rises in
    gsap.fromTo('.lab__canvas-wrap', { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.lab__stage', start: 'top 85%', once: true } });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  } else {
    $$('.count').forEach(countUp);
    $$('.skill__track span').forEach((s) => (s.style.transform = 'scaleX(1)'));
    const fill = $('#timelineFill'); if (fill) fill.style.transform = 'scaleY(1)';
  }

  /* ---------------- Project modal ---------------- */
  const modal = $('#modal');
  let lastFocus = null;
  function openModal(i) {
    const p = projects[i];
    lastFocus = document.activeElement;
    $('#modalArt').innerHTML = window.PROJECT_ART(p.art);
    $('#modalKind').textContent = p.kind;
    $('#modalTitle').textContent = p.title;
    $('#modalDesc').textContent = p.desc;
    $('#modalPoints').innerHTML = p.points.map((t) => `<li>${esc(t)}</li>`).join('');
    $('#modalTags').innerHTML = p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('');
    $('#modalLink').innerHTML = p.link
      ? `<a class="btn btn--primary" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer"><span>View on GitHub</span>${arrow}</a>`
      : `<a class="btn btn--ghost" href="#contact" data-modal-contact><span>Ask me about this project</span></a>`;
    const ask = $('[data-modal-contact]', modal);
    if (ask) ask.addEventListener('click', (e) => { e.preventDefault(); closeModal(); jumpTo($('#contact')); });

    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (hasGSAP && !reduce) {
      // Stop a still-running close tween so its onComplete can't hide the modal we're opening (slow devices)
      gsap.killTweensOf('.modal__backdrop, .modal__panel');
      gsap.to('.modal__backdrop', { opacity: 1, duration: 0.4 });
      gsap.fromTo('.modal__panel', { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'expo.out' });
    } else { $('.modal__backdrop').style.opacity = 1; $('.modal__panel').style.opacity = 1; }
    $('.modal__close').focus();
  }
  function closeModal() {
    if (!modal.classList.contains('is-open')) return;
    const done = () => { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
    if (hasGSAP && !reduce) {
      gsap.killTweensOf('.modal__backdrop, .modal__panel');
      gsap.to('.modal__backdrop', { opacity: 0, duration: 0.3 });
      gsap.to('.modal__panel', { opacity: 0, y: 20, duration: 0.3, ease: 'power2.in', onComplete: done });
    } else done();
  }
  $('#projectsGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-project]');
    if (b) openModal(+b.dataset.project);
  });
  $$('[data-close]', modal).forEach((el) => el.addEventListener('click', closeModal));

  /* ---------------- Copy email ---------------- */
  $('#copyEmail').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText(config.email); btn.textContent = 'Copied!'; }
    catch (err) { btn.textContent = 'Select & copy'; }
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  });

  /* ---------------- Contact form ---------------- */
  const form = $('#contactForm'), errorEl = $('#formError');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
    const bad = [];
    if (!data.name.trim()) bad.push('fName');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) bad.push('fEmail');
    if (data.message.trim().length < 10) bad.push('fMsg');
    if (bad.length) {
      bad.forEach((id) => $('#' + id).parentElement.classList.add('is-invalid'));
      errorEl.textContent = 'Please add your name, a valid email and a short message (10+ characters).';
      $('#' + bad[0]).focus();
      return;
    }
    errorEl.textContent = '';
    const submitBtn = $('button[type=submit]', form);

    // Option A: a form service endpoint (Formspree, Getform…) set in js/data.js
    if (config.formEndpoint) {
      submitBtn.disabled = true; $('span', submitBtn).textContent = 'Sending…';
      try {
        const res = await fetch(config.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(res.status);
        form.reset(); $('span', submitBtn).textContent = 'Sent ✓';
        errorEl.style.color = '#7ef0c1'; errorEl.textContent = 'Thanks! Your message was delivered.';
      } catch (err) {
        errorEl.textContent = 'Could not send right now — please email ' + config.email + ' directly.';
        $('span', submitBtn).textContent = 'Send message';
      }
      submitBtn.disabled = false;
      return;
    }

    // Option B (default): hand off to the visitor's email app
    const subject = encodeURIComponent(`[Portfolio] ${data.topic} — ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    const href = `mailto:${config.email}?subject=${subject}&body=${body}`;
    $('#mailtoBtn').href = href;
    $('#formDoneText').textContent = `Click below to send it from your email app, or write to ${config.email} directly.`;
    $('#formDone').hidden = false;
    if (hasGSAP && !reduce) gsap.fromTo('#formDone', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
  });
})();
