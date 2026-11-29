/* 3D Lab — three switchable scenes with soft shadows, mouse response and camera moves */
window.LabScene = (function () {
  const CAPTIONS = [
    { title: 'Orbit', text: 'Floating forms circling a glowing core.' },
    { title: 'Crystal', text: 'Faceted crystals catching a moving key light.' },
    { title: 'Wave', text: 'A living grid that ripples toward your cursor.' }
  ];
  const CAMS = [
    { pos: [0, 2.2, 9.5], look: [0, 0.8, 0] },
    { pos: [4.5, 3.2, 7.5], look: [0, 1, 0] },
    { pos: [0, 7.5, 9], look: [0, 0, 0] }
  ];

  function init(canvas, captionEl) {
    if (!window.THREE || !canvas) return null;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
    catch (e) { return null; }

    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000f22, 12, 30);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(...CAMS[0].pos);
    const lookAt = new THREE.Vector3(...CAMS[0].look);

    // Lighting
    scene.add(new THREE.HemisphereLight(0xc0e6fd, 0x000f22, 0.45));
    const sun = new THREE.DirectionalLight(0xc0e6fd, 1.6);
    sun.position.set(5, 10, 6);
    sun.castShadow = true;
    const sm = isMobile ? 1024 : 2048;
    sun.shadow.mapSize.set(sm, sm);
    sun.shadow.camera.left = -10; sun.shadow.camera.right = 10;
    sun.shadow.camera.top = 10; sun.shadow.camera.bottom = -10;
    sun.shadow.radius = 6; sun.shadow.bias = -0.0005;
    scene.add(sun);
    const fill = new THREE.PointLight(0x5b86b6, 2, 25); fill.position.set(-6, 3, -2); scene.add(fill);
    const accent = new THREE.PointLight(0x80aad3, 3, 12); accent.position.set(0, 1.2, 0); scene.add(accent);

    // Floor
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(16, 64),
      new THREE.MeshStandardMaterial({ color: 0x071a31, roughness: 0.85, metalness: 0.2 })
    );
    floor.rotation.x = -Math.PI / 2; floor.position.y = -1.2; floor.receiveShadow = true;
    scene.add(floor);
    const gridHelper = new THREE.PolarGridHelper(14, 16, 10, 64, 0x3f6593, 0x1b3554);
    gridHelper.position.y = -1.19; gridHelper.material.transparent = true; gridHelper.material.opacity = 0.35;
    scene.add(gridHelper);

    const steel = (c, r = 0.25, m = 0.7) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, flatShading: true });

    // ---------- Scene 0: Orbit ----------
    const orbit = new THREE.Group();
    const coreMat = new THREE.MeshStandardMaterial({ color: 0xc0e6fd, emissive: 0x80aad3, emissiveIntensity: 1.2, roughness: 0.2 });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.9, 48, 48), coreMat);
    core.position.y = 1; core.castShadow = true;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.03, 8, 120), new THREE.MeshBasicMaterial({ color: 0xc0e6fd }));
    halo.position.y = 1; halo.rotation.x = Math.PI / 2;
    orbit.add(core, halo);
    const orbitGeos = [new THREE.OctahedronGeometry(0.4), new THREE.BoxGeometry(0.55, 0.55, 0.55), new THREE.TorusGeometry(0.32, 0.12, 12, 32), new THREE.IcosahedronGeometry(0.4)];
    const orbiters = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(orbitGeos[i % 4], steel([0x5b86b6, 0x80aad3, 0x3f6593, 0xc0e6fd][i % 4]));
      m.castShadow = true;
      m.userData = { a: (i / 8) * Math.PI * 2, r: 2.6 + (i % 2) * 0.8, h: 0.6 + (i % 3) * 0.5 };
      orbiters.push(m); orbit.add(m);
    }

    // ---------- Scene 1: Crystal ----------
    const crystal = new THREE.Group();
    const crystals = [];
    const cGeo = new THREE.OctahedronGeometry(1, 0);
    const cMat = [steel(0x80aad3, 0.12, 0.85), steel(0x3f6593, 0.18, 0.9), steel(0xc0e6fd, 0.1, 0.6)];
    const spots = [[0, 1.6, 0, 1, 2.2], [-1.5, .6, .6, .55, 1.4], [1.4, .7, -.3, .6, 1.6], [.6, .2, 1.4, .4, 1], [-.8, .1, -1.3, .45, 1.1], [2.2, 0, 1.1, .3, .8], [-2.3, -.1, -.6, .35, .9]];
    spots.forEach((s, i) => {
      const m = new THREE.Mesh(cGeo, cMat[i % 3]);
      m.position.set(s[0], s[1], s[2]); m.scale.set(s[3], s[4], s[3]);
      m.rotation.y = i; m.castShadow = true;
      m.userData = { y: s[1], ph: i };
      crystals.push(m); crystal.add(m);
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.1, 0.4, 6), steel(0x1b3554, 0.5, 0.5));
    pedestal.position.y = -1; pedestal.receiveShadow = true; pedestal.castShadow = true;
    crystal.add(pedestal);

    // ---------- Scene 2: Wave (instanced) ----------
    const wave = new THREE.Group();
    const N = isMobile ? 14 : 22, gap = 0.55;
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 1, 0.42), steel(0xffffff, 0.3, 0.55), N * N);
    inst.castShadow = true; inst.receiveShadow = true;
    const colors = [new THREE.Color(0x1b3554), new THREE.Color(0x3f6593), new THREE.Color(0x80aad3), new THREE.Color(0xc0e6fd)];
    const tmpC = new THREE.Color();
    const dummy = new THREE.Object3D();
    wave.add(inst);

    const groups = [orbit, crystal, wave];
    groups.forEach((g, i) => { g.visible = i === 0; scene.add(g); });

    // Particles
    const pc = isMobile ? 250 : 600;
    const pp = new Float32Array(pc * 3);
    for (let i = 0; i < pc; i++) { pp[i * 3] = (Math.random() - .5) * 22; pp[i * 3 + 1] = Math.random() * 9 - 1; pp[i * 3 + 2] = (Math.random() - .5) * 22; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xc0e6fd, size: 0.05, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(dust);

    // Interaction
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.5);
    const hit = new THREE.Vector3(0, 0, 0);
    let dragYaw = 0, dragTarget = 0, dragging = false, lastX = 0;

    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.ty = -((e.clientY - r.top) / r.height) * 2 + 1;
      if (dragging) { dragTarget += (e.clientX - lastX) * 0.008; lastX = e.clientX; }
    });
    canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; });
    window.addEventListener('pointerup', () => { dragging = false; });
    // On touch, a vertical swipe becomes a page scroll and fires pointercancel instead of pointerup
    canvas.addEventListener('pointercancel', () => { dragging = false; });
    canvas.addEventListener('pointerleave', () => { pointer.tx = 0; pointer.ty = 0; });

    let current = 0, busy = false;
    function show(i) {
      if (i === current || busy) return;
      busy = true;
      const from = groups[current], to = groups[i];
      const cam = CAMS[i];
      const done = () => { busy = false; };
      if (window.gsap && !reduce) {
        gsap.to(from.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.6, ease: 'power3.in', onComplete: () => { from.visible = false; from.scale.set(1, 1, 1); } });
        to.visible = true; to.scale.set(0.001, 0.001, 0.001);
        gsap.to(to.scale, { x: 1, y: 1, z: 1, duration: 1.1, delay: 0.45, ease: 'expo.out', onComplete: done });
        gsap.to(camera.position, { x: cam.pos[0], y: cam.pos[1], z: cam.pos[2], duration: 1.6, ease: 'power3.inOut' });
        gsap.to(lookAt, { x: cam.look[0], y: cam.look[1], z: cam.look[2], duration: 1.6, ease: 'power3.inOut' });
        if (captionEl) gsap.fromTo(captionEl, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power3.out' });
      } else {
        from.visible = false; to.visible = true;
        camera.position.set(...cam.pos); lookAt.set(...cam.look); done();
      }
      if (captionEl) captionEl.innerHTML = '<strong>' + CAPTIONS[i].title + '</strong><span>' + CAPTIONS[i].text + '</span>';
      current = i;
    }

    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w < 600 ? 58 : 45;
      camera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(resize); ro.observe(canvas);

    let visible = false, raf = 0;
    const clock = new THREE.Clock();
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) { clock.getDelta(); loop(); } }, { rootMargin: '100px' });
    io.observe(canvas);

    function loop() {
      if (!visible || document.hidden) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      const k = reduce ? 0.2 : 1;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      dragYaw += (dragTarget - dragYaw) * 0.08;

      groups.forEach((g) => { g.rotation.y = dragYaw + pointer.x * 0.35; });
      accent.position.x = pointer.x * 3; accent.position.z = -pointer.y * 3;

      if (orbit.visible) {
        core.position.y = 1 + Math.sin(t * 1.2) * 0.15 * k;
        halo.rotation.z = t * 0.5 * k; halo.rotation.y = Math.sin(t * .4) * .3;
        orbiters.forEach((m, i) => {
          const u = m.userData; const a = u.a + t * 0.35 * k * (i % 2 ? 1 : -0.8);
          m.position.set(Math.cos(a) * u.r, u.h + Math.sin(t * 1.4 + i) * 0.3 * k, Math.sin(a) * u.r);
          m.rotation.x += 0.01 * k; m.rotation.y += 0.015 * k;
        });
      }
      if (crystal.visible) {
        crystals.forEach((m) => {
          m.rotation.y += 0.004 * k;
          m.position.y = m.userData.y + Math.sin(t + m.userData.ph) * 0.08 * k;
        });
        sun.position.x = Math.cos(t * 0.3) * 7; sun.position.z = Math.sin(t * 0.3) * 7;
      } else { sun.position.set(5, 10, 6); }
      if (wave.visible) {
        ray.setFromCamera({ x: pointer.x, y: pointer.y }, camera);
        ray.ray.intersectPlane(plane, hit);
        let idx = 0;
        for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) {
          const px = (x - N / 2) * gap, pz = (z - N / 2) * gap;
          const d = Math.hypot(px - hit.x, pz - hit.z);
          const h = 0.4 + (Math.sin(px * 0.8 + t * 1.6 * k) + Math.cos(pz * 0.8 + t * 1.3 * k)) * 0.35 + Math.max(0, 1.8 - d) * 1.1;
          dummy.position.set(px, -1.2 + h / 2, pz);
          dummy.scale.set(1, Math.max(0.1, h), 1);
          dummy.updateMatrix();
          inst.setMatrixAt(idx, dummy.matrix);
          const c = Math.min(0.999, Math.max(0, h / 2.4)) * 3;
          tmpC.copy(colors[Math.floor(c)]).lerp(colors[Math.min(3, Math.floor(c) + 1)], c % 1);
          inst.setColorAt(idx, tmpC);
          idx++;
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      }

      dust.rotation.y = t * 0.02 * k;
      if (!busy || !window.gsap) {
        // gentle camera breathing toward the mouse
        const c = CAMS[current];
        camera.position.x += (c.pos[0] + pointer.x * 0.8 - camera.position.x) * 0.04;
        camera.position.y += (c.pos[1] + pointer.y * 0.5 - camera.position.y) * 0.04;
      }
      camera.lookAt(lookAt);
      renderer.render(scene, camera);
    }

    resize();
    return { show };
  }
  return { init };
})();
