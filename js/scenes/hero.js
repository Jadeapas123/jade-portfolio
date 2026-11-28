/* Hero background — 3D robots (built from primitives) that watch the cursor, flinch when you
   get close, and get knocked out when you click or swipe through them, plus floating tech
   shapes, the central sculpture, particles and parallax. */
window.HeroScene = (function () {
  function makeDotTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(.35, 'rgba(192,230,253,.8)');
    grd.addColorStop(1, 'rgba(192,230,253,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  function init(canvas) {
    if (!window.THREE || !canvas) return null;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) { return null; }

    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000f22, 0.045);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    scene.add(new THREE.AmbientLight(0x3f6593, 0.6));
    const key = new THREE.PointLight(0x80aad3, 2.2, 40); key.position.set(6, 5, 8); scene.add(key);
    const rim = new THREE.PointLight(0xc0e6fd, 1.6, 30); rim.position.set(-8, -3, 4); scene.add(rim);
    const back = new THREE.PointLight(0x5b86b6, 2.5, 30); back.position.set(0, 2, -6); scene.add(back);

    const root = new THREE.Group(); scene.add(root);

    const matSolid = new THREE.MeshStandardMaterial({ color: 0x1b3554, metalness: 0.75, roughness: 0.22, flatShading: true, emissive: 0x071a31 });
    const matIce = new THREE.MeshStandardMaterial({ color: 0x80aad3, metalness: 0.5, roughness: 0.18, flatShading: true });
    const matWire = new THREE.MeshBasicMaterial({ color: 0x80aad3, wireframe: true, transparent: true, opacity: 0.2 });
    const matGlow = new THREE.MeshBasicMaterial({ color: 0xc0e6fd, transparent: true, opacity: 0.5 });

    // Central sculpture
    const hero = new THREE.Group();
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.9, 1), matSolid);
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 1), matWire);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.022, 8, 160), matGlow);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.015, 8, 160), matWire);
    ring1.rotation.x = Math.PI / 2.4; ring2.rotation.x = Math.PI / 1.7; ring2.rotation.y = .4;
    hero.add(core, shell, ring1, ring2);
    hero.position.set(isMobile ? 0 : 3.0, isMobile ? 1.8 : 0.1, isMobile ? -3 : -3.4);
    root.add(hero);

    // Floating tech shapes — these are the "hittable" objects
    const geos = [
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.TorusGeometry(0.45, 0.16, 12, 32),
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
      new THREE.TetrahedronGeometry(0.6, 0),
      new THREE.TorusKnotGeometry(0.38, 0.12, 64, 8),
      new THREE.DodecahedronGeometry(0.5, 0)
    ];
    const floaters = [];
    const count = isMobile ? 6 : 10;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geos[i % geos.length], i % 3 === 0 ? matIce : matSolid);
      const a = (i / count) * Math.PI * 2;
      const r = 5 + Math.random() * 4;
      const base = new THREE.Vector3(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.55, -Math.random() * 6 - 1);
      m.position.copy(base);
      m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      const s = 0.6 + Math.random() * 0.8;
      m.scale.setScalar(0.001);
      m.userData = {
        base, speed: 0.3 + Math.random() * 0.5, phase: Math.random() * 6.28,
        spin: (Math.random() - .5) * 0.8, scale: s,
        vel: new THREE.Vector3(), disp: new THREE.Vector3(), pulse: 0, grow: 0
      };
      floaters.push(m); root.add(m);
    }

    // ---------- 3D robots (built from primitives) — hover, watch the cursor, get "hit" ----------
    const RM = {
      body: new THREE.MeshStandardMaterial({ color: 0x3f6593, metalness: .6, roughness: .3, flatShading: true, emissive: 0x071a31 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x000f22, metalness: .85, roughness: .18 }),
      eye: new THREE.MeshBasicMaterial({ color: 0xc0e6fd, fog: false }),
      err: new THREE.MeshBasicMaterial({ color: 0xff6b7a, fog: false }),
      flame: new THREE.MeshBasicMaterial({ color: 0x80aad3, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }),
      heads: [0x80aad3, 0x5b86b6, 0xc0e6fd].map(c => new THREE.MeshStandardMaterial({ color: c, metalness: .5, roughness: .25, flatShading: true, emissive: 0x071a31 }))
    };
    function makeRobot(v) {
      const g = new THREE.Group(), tilt = new THREE.Group(); g.add(tilt);
      const body = new THREE.Mesh(new THREE.SphereGeometry(.5, 14, 10), RM.body);
      body.scale.set(.95, 1.05, .85); body.position.y = -.5; tilt.add(body);
      const belt = new THREE.Mesh(new THREE.TorusGeometry(.46, .035, 6, 24), RM.dark);
      belt.rotation.x = Math.PI / 2; belt.position.y = -.38; tilt.add(belt);
      const chest = new THREE.Mesh(new THREE.CircleGeometry(.09, 16), RM.eye);
      chest.position.set(0, -.62, .43); tilt.add(chest);

      const head = new THREE.Group(); head.position.y = .34; tilt.add(head);
      head.add(new THREE.Mesh(new THREE.BoxGeometry(.95, .68, .76), RM.heads[v % 3]));
      const visor = new THREE.Mesh(new THREE.BoxGeometry(.8, .4, .06), RM.dark); visor.position.set(0, 0, .38); head.add(visor);
      const eyes = [], xs = [];
      [-1, 1].forEach(s => {
        const e = new THREE.Mesh(new THREE.SphereGeometry(.085, 10, 8), RM.eye);
        e.scale.set(1, 1, .35); e.position.set(s * .2, 0, .42); head.add(e); eyes.push(e);
        const x = new THREE.Group(); x.position.set(s * .2, 0, .42); x.visible = false;
        [Math.PI / 4, -Math.PI / 4].forEach(r => { const b = new THREE.Mesh(new THREE.BoxGeometry(.24, .05, .03), RM.err); b.rotation.z = r; x.add(b); });
        head.add(x); xs.push(x);
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .1, 12), RM.dark);
        ear.rotation.z = Math.PI / 2; ear.position.set(s * .52, 0, 0); head.add(ear);
      });
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .32, 6), RM.dark); ant.position.y = .5; head.add(ant);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), RM.eye); tip.position.y = .7; head.add(tip);

      const arms = [];
      [-1, 1].forEach(s => {
        const p = new THREE.Group(); p.position.set(s * .58, -.28, 0);
        const up = new THREE.Mesh(new THREE.CylinderGeometry(.065, .065, .5, 8), RM.dark); up.position.y = -.25; p.add(up);
        const hand = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), RM.body); hand.position.y = -.55; p.add(hand);
        tilt.add(p); arms.push(p);
      });
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(.16, .22, .14, 12), RM.dark); nozzle.position.y = -1.06; tilt.add(nozzle);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(.2, .55, 10, 1, true), RM.flame);
      flame.rotation.x = Math.PI; flame.position.y = -1.36; tilt.add(flame);
      g.userData.parts = { tilt, head, eyes, xs, arms, flame, tip, chest };
      return g;
    }

    const robots = [];
    const robotSpots = isMobile
      ? [[-2.6, 3.4, -1.5, .6], [2.7, 1.0, -1.5, .6], [-0.9, 5.7, -3, .5]]
      : [[-7.6, 5.0, -3, .8], [-3.4, -5.0, -2.5, .85], [-8.6, -5.2, -3, .8], [1.2, 4.8, -4, 1.05], [7.8, -4.0, -2.2, 1], [10.6, 3.4, -4, 1.1]];
    robotSpots.forEach((s, i) => {
      const r = makeRobot(i);
      const base = new THREE.Vector3(s[0], s[1], s[2]);
      r.position.copy(base); r.scale.setScalar(.001);
      Object.assign(r.userData, {
        base, scale: s[3], speed: .35 + Math.random() * .3, phase: Math.random() * 6.28,
        vel: new THREE.Vector3(), disp: new THREE.Vector3(),
        rot: new THREE.Vector3(), rotV: new THREE.Vector3(),
        alert: 0, stun: 0, blink: 0, nextBlink: 1 + Math.random() * 3, lastHit: -9, pulse: 0, grow: -i * .25
      });
      robots.push(r); root.add(r);
    });

    // Sparks (shared pool)
    const SPN = 140, spPos = new Float32Array(SPN * 3).fill(999), spCol = new Float32Array(SPN * 3),
      spVel = new Float32Array(SPN * 3), spLife = new Float32Array(SPN);
    const spGeo = new THREE.BufferGeometry();
    spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
    spGeo.setAttribute('color', new THREE.BufferAttribute(spCol, 3));
    const sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({
      size: .3, map: makeDotTexture(), vertexColors: true, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, fog: false
    }));
    sparks.frustumCulled = false; scene.add(sparks);
    let spI = 0;
    function spawnSparks(p, n) {
      for (let i = 0; i < n; i++) {
        const j = (spI++) % SPN, th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), sp = .05 + Math.random() * .16;
        spPos[j * 3] = p.x; spPos[j * 3 + 1] = p.y; spPos[j * 3 + 2] = p.z;
        spVel[j * 3] = Math.sin(ph) * Math.cos(th) * sp; spVel[j * 3 + 1] = Math.sin(ph) * Math.sin(th) * sp; spVel[j * 3 + 2] = Math.cos(ph) * sp;
        spLife[j] = 1;
      }
    }
    function updateSparks() {
      for (let j = 0; j < SPN; j++) {
        if (spLife[j] <= 0) continue;
        spPos[j * 3] += spVel[j * 3]; spPos[j * 3 + 1] += spVel[j * 3 + 1]; spPos[j * 3 + 2] += spVel[j * 3 + 2];
        spVel[j * 3] *= .95; spVel[j * 3 + 1] = spVel[j * 3 + 1] * .95 - .002; spVel[j * 3 + 2] *= .95;
        spLife[j] -= .035;
        const l = Math.max(0, spLife[j]);
        spCol[j * 3] = .75 * l; spCol[j * 3 + 1] = .9 * l; spCol[j * 3 + 2] = l;
        if (l <= 0) spPos[j * 3 + 1] = 999;
      }
      spGeo.attributes.position.needsUpdate = true; spGeo.attributes.color.needsUpdate = true;
    }

    const WORDS = ['BZZT!', 'OUCH', 'ERR 500', '404', '*beep*', 'OOF', 'SYSTEM FAIL', 'REBOOT…'];
    function popText(x, y) {
      const el = document.createElement('div');
      el.textContent = WORDS[Math.floor(Math.random() * WORDS.length)];
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'position:fixed;left:' + x + 'px;top:' + y + 'px;z-index:70;pointer-events:none;font:700 14px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.08em;color:#c0e6fd;text-shadow:0 0 12px #5b86b6,0 0 2px #000f22;white-space:nowrap';
      document.body.appendChild(el);
      if (!el.animate) { setTimeout(() => el.remove(), 700); return; }
      el.animate([
        { transform: 'translate(-50%,-50%) scale(.5)', opacity: 0 },
        { transform: 'translate(-50%,-90%) scale(1.15)', opacity: 1, offset: .2 },
        { transform: 'translate(-50%,-220%) scale(1)', opacity: 0 }
      ], { duration: 900, easing: 'ease-out' }).onfinish = () => el.remove();
    }

    function hitRobot(g, nx, ny, power, px, py) {
      const u = g.userData;
      u.vel.addScaledVector(camRight, nx * .14 * power).addScaledVector(camUp, ny * .14 * power);
      u.vel.z -= .04 * power;
      u.rotV.set((Math.random() - .5) * .4 * power, (Math.random() - .5) * .8 * power, -nx * .45 * power + (Math.random() - .5) * .2);
      u.stun = 1.2 + power * .9; u.pulse = 1; u.lastHit = clock.elapsedTime;
      g.getWorldPosition(_w);
      spawnSparks(_w, power > .7 ? 26 : 10);
      if (px !== undefined && power > .7) popText(px, py);
    }

    // Particles
    const pCount = isMobile ? 500 : 1400;
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
      size: 0.12, map: makeDotTexture(), transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, color: 0xc0e6fd, opacity: 0.8
    }));
    scene.add(particles);

    // Interaction state
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const ndc = { x: -5, y: -5 };          // live cursor in normalized device coords
    const _w = new THREE.Vector3();         // reused: world pos
    const camRight = new THREE.Vector3();
    const camUp = new THREE.Vector3();
    let scrollP = 0, visible = true, raf = 0, curSpeed = 0, lastT = 0;
    const clock = new THREE.Clock();

    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);

    window.addEventListener('pointermove', (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
      const nx = mouse.tx, ny = -mouse.ty;
      if (ndc.x > -4) curSpeed = Math.max(curSpeed, Math.hypot(nx - ndc.x, ny - ndc.y));
      ndc.x = nx; ndc.y = ny;
    }, { passive: true });
    window.addEventListener('pointerout', () => { ndc.x = -5; ndc.y = -5; });

    // Click / tap = burst nearby shapes
    window.addEventListener('pointerdown', (e) => {
      if (e.target.closest && e.target.closest('a,button,input,textarea,select,label')) return;
      const cx = (e.clientX / window.innerWidth) * 2 - 1;
      const cy = -((e.clientY / window.innerHeight) * 2 - 1);
      camRight.setFromMatrixColumn(camera.matrixWorld, 0);
      camUp.setFromMatrixColumn(camera.matrixWorld, 1);
      for (const m of floaters) {
        m.getWorldPosition(_w).project(camera);
        if (_w.z > 1) continue;
        const dx = _w.x - cx, dy = _w.y - cy, d = Math.hypot(dx, dy);
        if (d < 0.3) {
          const f = (1 - d / 0.3) * 0.09, inv = 1 / (d + 0.001);
          m.userData.vel.addScaledVector(camRight, dx * inv * f);
          m.userData.vel.addScaledVector(camUp, dy * inv * f);
          m.userData.pulse = 1;
        }
      }
      for (const r of robots) {
        r.getWorldPosition(_w).project(camera);
        if (_w.z > 1) continue;
        const dx = _w.x - cx, dy = _w.y - cy, d = Math.hypot(dx, dy);
        if (d < HIT_R) { const inv = 1 / (d + 0.001); hitRobot(r, dx * inv, dy * inv, 1, e.clientX, e.clientY); }
      }
    });

    window.addEventListener('scroll', () => {
      scrollP = Math.min(1, window.scrollY / window.innerHeight);
    }, { passive: true });

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) loop(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !raf) loop(); });

    const REPEL_R = isMobile ? 0.26 : 0.2;
    const ROBOT_R = isMobile ? 0.3 : 0.24, HIT_R = isMobile ? 0.26 : 0.19;
    const clampN = THREE.MathUtils.clamp;

    function loop() {
      if (!visible || document.hidden) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      const k = reduce ? 0.15 : 1;
      const dt = Math.min(0.05, t - lastT); lastT = t;
      curSpeed *= 0.8;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      camRight.setFromMatrixColumn(camera.matrixWorld, 0);
      camUp.setFromMatrixColumn(camera.matrixWorld, 1);

      core.rotation.y = t * 0.15 * k; core.rotation.x = t * 0.08 * k;
      shell.rotation.y = -t * 0.1 * k; shell.rotation.z = t * 0.05 * k;
      ring1.rotation.z = t * 0.2 * k; ring2.rotation.z = -t * 0.12 * k;
      hero.position.y = (isMobile ? 1.8 : 0.1) + Math.sin(t * 0.6) * 0.2 * k;

      for (const m of floaters) {
        const u = m.userData;
        // gentle idle float
        const fx = u.base.x + Math.cos(t * u.speed * 0.6 + u.phase) * 0.3 * k;
        const fy = u.base.y + Math.sin(t * u.speed + u.phase) * 0.5 * k;

        // cursor repulsion (sweep through them to "hit")
        m.getWorldPosition(_w).project(camera);
        if (_w.z < 1 && ndc.x > -4) {
          const dx = _w.x - ndc.x, dy = _w.y - ndc.y, d = Math.hypot(dx, dy);
          if (d < REPEL_R) {
            const f = (1 - d / REPEL_R) * 0.014, inv = 1 / (d + 0.001);
            u.vel.addScaledVector(camRight, dx * inv * f);
            u.vel.addScaledVector(camUp, dy * inv * f);
          }
        }
        // spring the displacement back + damping
        u.vel.addScaledVector(u.disp, -0.018);
        u.vel.multiplyScalar(0.9);
        u.disp.add(u.vel);

        m.position.set(fx + u.disp.x, fy + u.disp.y, u.base.z + u.disp.z);

        // grow-in + hit pulse
        u.grow += (1 - u.grow) * 0.05;
        u.pulse *= 0.92;
        m.scale.setScalar(u.scale * u.grow * (1 + u.pulse * 0.6));
        const extra = u.pulse * 0.25;
        m.rotation.x += (0.004 * u.spin * 3 + extra) * k + extra;
        m.rotation.y += (0.006 * u.spin * 3 + extra) * k + extra;
      }

      // robots
      for (const g of robots) {
        const u = g.userData, p = u.parts;
        const fx = u.base.x + Math.cos(t * u.speed * 0.6 + u.phase) * 0.35 * k;
        const fy = u.base.y + Math.sin(t * u.speed + u.phase) * 0.45 * k;
        g.getWorldPosition(_w).project(camera);
        const vis = _w.z < 1, sx = _w.x, sy = _w.y, has = ndc.x > -4 && vis;
        let alert = 0, lean = 0;
        if (has) {
          const dx = sx - ndc.x, dy = sy - ndc.y, d = Math.hypot(dx, dy), inv = 1 / (d + 0.001);
          if (d < ROBOT_R) {
            const f = (1 - d / ROBOT_R) * 0.01;
            u.vel.addScaledVector(camRight, dx * inv * f); u.vel.addScaledVector(camUp, dy * inv * f);
          }
          // swipe the cursor across a robot = slap
          if (d < HIT_R * 1.1 && curSpeed > 0.045 && t - u.lastHit > 0.7) {
            hitRobot(g, dx * inv, dy * inv, 0.55);
          }
          alert = Math.max(0, 1 - d / (ROBOT_R * 1.8));
          lean = -clampN(dx * 0.8, -0.4, 0.4);
        }
        u.alert += (alert - u.alert) * 0.12;
        u.vel.addScaledVector(u.disp, -0.018); u.vel.multiplyScalar(0.9); u.disp.add(u.vel);
        u.rotV.addScaledVector(u.rot, -0.05); u.rotV.multiplyScalar(0.93); u.rot.add(u.rotV);
        g.position.set(fx + u.disp.x, fy + u.disp.y, u.base.z + u.disp.z);
        p.tilt.rotation.set(u.rot.x, u.rot.y + Math.sin(t * 0.5 + u.phase) * 0.25 * k, u.rot.z + lean * u.alert);

        const stunned = u.stun > 0;
        if (stunned) { u.stun -= dt; if (u.stun <= 0) u.blink = 1; }
        if (t > u.nextBlink) { u.blink = 1; u.nextBlink = t + 2 + Math.random() * 3; }
        u.blink *= 0.88;

        // head follows the cursor
        const hy = has ? clampN((ndc.x - sx) * 0.9, -0.55, 0.55) : Math.sin(t * 0.4 + u.phase) * 0.25;
        const hx = has ? clampN(-(ndc.y - sy) * 0.7, -0.4, 0.4) : 0;
        p.head.rotation.y += (hy - p.head.rotation.y) * 0.12;
        p.head.rotation.x += (hx - p.head.rotation.x) * 0.12;
        p.head.rotation.z = stunned ? Math.sin(t * 28) * 0.14 * Math.min(1, u.stun) : p.head.rotation.z * 0.85;

        // eyes: normal / wide when alarmed / red X when stunned
        p.eyes.forEach(e => { e.visible = !stunned; const w = 1 + u.alert * 0.45; e.scale.set(w, w * (1 - u.blink * 0.9), 0.35); });
        p.xs.forEach(x => { x.visible = stunned; });
        p.tip.material = stunned ? RM.err : RM.eye;
        p.chest.material = stunned ? RM.err : RM.eye;

        // arms: idle sway, raised in alarm, limp when stunned
        p.arms.forEach((a, i) => {
          const s = i ? 1 : -1;
          const ang = stunned ? 0.35 + Math.sin(t * 14 + i * 2) * 0.5
            : 0.25 + Math.sin(t * 1.4 + u.phase + i) * 0.12 * k + u.alert * 1.9;
          a.rotation.z = s * ang;
        });

        // thruster flicker (sputters when stunned)
        p.flame.visible = !stunned || Math.random() > 0.55;
        p.flame.scale.set(1, 1 + Math.random() * 0.35, 1);

        u.grow += (1 - u.grow) * 0.05; u.pulse *= 0.92;
        g.scale.setScalar(u.scale * Math.max(0.001, u.grow) * (1 + u.pulse * 0.12));
      }
      updateSparks();
      particles.rotation.y = t * 0.015 * k;

      // parallax + scroll
      root.rotation.y = mouse.x * 0.18;
      root.rotation.x = mouse.y * 0.1;
      camera.position.x = mouse.x * 0.6;
      camera.position.y = -mouse.y * 0.4 - scrollP * 2;
      camera.position.z = 12 + scrollP * 3;
      camera.lookAt(0, -scrollP * 1.5, 0);
      root.position.y = scrollP * 2;

      renderer.render(scene, camera);
    }

    resize();
    hero.scale.setScalar(0.001);
    loop();

    return {
      intro() {
        if (!window.gsap) { hero.scale.setScalar(1); return; }
        gsap.to(hero.scale, { x: 1, y: 1, z: 1, duration: 1.8, ease: 'expo.out' });
        gsap.from(hero.rotation, { y: -2, duration: 2.2, ease: 'expo.out' });
      }
    };
  }
  return { init };
})();
