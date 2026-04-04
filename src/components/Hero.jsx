import { useEffect, useRef, useState, useCallback } from 'react';
import { useCounter } from '../hooks/useScrollReveal';

/* ═══════════════════════════════════════════════
   EASING HELPERS  (ported from demo.html)
═══════════════════════════════════════════════ */
const easeInOutCubic = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const easeOutCubic = t => 1 - (1 - t) ** 3;
const easeOutQuart = t => 1 - (1 - t) ** 4;
const ph = (e, s, n) => Math.max(0, Math.min(1, (e - s) / (n - s)));
const lerp = (a, b, t) => a + (b - a) * t;

/* ═══════════════════════════════════════════════
   TYPEWRITER HOOK  (unchanged from original)
═══════════════════════════════════════════════ */
function useTypewriter(words) {
  const elRef = useRef(null);
  useEffect(() => {
    let wIdx = 0, cIdx = 0, deleting = false, timer;
    function type() {
      const word = words[wIdx];
      if (!deleting) {
        elRef.current && (elRef.current.textContent = word.substring(0, cIdx + 1));
        cIdx++;
        if (cIdx === word.length) { deleting = true; timer = setTimeout(type, 1800); return; }
      } else {
        elRef.current && (elRef.current.textContent = word.substring(0, cIdx - 1));
        cIdx--;
        if (cIdx === 0) { deleting = false; wIdx = (wIdx + 1) % words.length; }
      }
      timer = setTimeout(type, deleting ? 60 : 95);
    }
    timer = setTimeout(type, 800);
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line
  return elRef;
}

/* ═══════════════════════════════════════════════
   STAT ITEM  (unchanged from original)
═══════════════════════════════════════════════ */
function StatItem({ target, label, color, suffix = '+' }) {
  const ref = useCounter(target, suffix);
  return (
    <div className="stat-card">
      <div ref={ref} style={{ fontFamily: "'Space Mono', monospace", fontSize: '2.2rem', fontWeight: 700, color, position: 'relative', zIndex: 1 }}>0</div>
      <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '0.3rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.05em', position: 'relative', zIndex: 1 }}>{label}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   LOADING OVERLAY  — Three.js intro animation
═══════════════════════════════════════════════ */
function LoadingOverlay({ onDone }) {
  const wrapRef = useRef(null);
  const brandRef = useRef(null);
  const taglineRef = useRef(null);
  const cursorRef = useRef(null);
  const [fading, setFading] = useState(false);
  const doneRef = useRef(false);

  const doTransition = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setFading(true);
    setTimeout(onDone, 1800);
  }, [onDone]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    /* ── Canvas screen texture ── */
    const CW = 1024, CH = 640;
    const scvs = document.createElement('canvas');
    scvs.width = CW; scvs.height = CH;
    const sctx = scvs.getContext('2d');
    let tex;

    function drawScreen(p) {
      sctx.clearRect(0, 0, CW, CH);
      const bg = sctx.createRadialGradient(CW / 2, CH / 2, 10, CW / 2, CH / 2, 560);
      bg.addColorStop(0, `rgba(9,2,28,${p})`);
      bg.addColorStop(1, `rgba(1,0,4,${p})`);
      sctx.fillStyle = bg; sctx.fillRect(0, 0, CW, CH);
      if (p < 0.04) { if (tex) tex.needsUpdate = true; return; }

      const a = easeOutCubic(ph(p, 0.04, 0.18));

      /* grid lines */
      sctx.save();
      sctx.globalAlpha = a * 0.12; sctx.strokeStyle = '#6640cc'; sctx.lineWidth = 0.5;
      for (let x = 0; x <= CW; x += 80) { sctx.beginPath(); sctx.moveTo(x, 0); sctx.lineTo(x, CH); sctx.stroke(); }
      for (let y = 0; y <= CH; y += 80) { sctx.beginPath(); sctx.moveTo(0, y); sctx.lineTo(CW, y); sctx.stroke(); }
      sctx.restore();

      const TERM_END = 0.62;
      const LOGO_START = 0.70;

      /* ── PHASE 1 : Terminal boot log ── */
      if (p < TERM_END + 0.1) {
        const termAlpha = p < TERM_END
          ? 1
          : 1 - easeOutCubic(ph(p, TERM_END, TERM_END + 0.1));

        const lines = [
          { text: '> Booting XINITY OS v3.0 ...', color: '#7af7a0', start: 0.04 },
          { text: '> Loading kernel modules ......... [OK]', color: '#7899bb', start: 0.09 },
          { text: '> Mounting filesystems ........... [OK]', color: '#7899bb', start: 0.15 },
          { text: '> Starting network services ...... [OK]', color: '#7899bb', start: 0.21 },
          { text: '> Calibrating neural cores ....... [OK]', color: '#a78bfa', start: 0.27 },
          { text: '> Loading community database ..... [OK]', color: '#a78bfa', start: 0.33 },
          { text: '> Connecting Marwadi University .. [OK]', color: '#a78bfa', start: 0.39 },
          { text: '> Verifying student credentials .. [OK]', color: '#7af7a0', start: 0.44 },
          { text: '> Syncing hackathon modules ...... [OK]', color: '#7af7a0', start: 0.49 },
          { text: '> All systems nominal.', color: '#ffffff', start: 0.54 },
          { text: '', color: '', start: 0.57 },
          { text: ':: Welcome to XINITY Community ::', color: '#c084fc', start: 0.58 },
        ];

        const SX = 55, SY = 58, LH = 42;

        sctx.save();
        sctx.font = '15px "Courier New",monospace';
        sctx.textAlign = 'left'; sctx.textBaseline = 'top';

        lines.forEach((line, idx) => {
          if (p < line.start || !line.text) return;
          const lineAlpha = easeOutCubic(Math.min((p - line.start) / 0.025, 1));
          const chars = Math.floor(Math.min((p - line.start) / 0.055, 1) * line.text.length);
          const shown = line.text.substring(0, chars);
          sctx.globalAlpha = lineAlpha * termAlpha;

          const okAt = shown.indexOf('[OK]');
          if (okAt !== -1) {
            const pre = shown.substring(0, okAt);
            sctx.fillStyle = '#7899bb'; sctx.fillText(pre, SX, SY + idx * LH);
            sctx.fillStyle = '#28c840'; sctx.fillText('[OK]', SX + sctx.measureText(pre).width, SY + idx * LH);
          } else {
            sctx.fillStyle = line.color; sctx.fillText(shown, SX, SY + idx * LH);
          }
        });

        /* blinking cursor */
        const visible = lines.filter(l => p >= l.start && l.text);
        if (visible.length && Math.floor(Date.now() / 500) % 2 === 0) {
          const last = visible[visible.length - 1];
          const lastIdx = lines.indexOf(last);
          const chars = Math.floor(Math.min((p - last.start) / 0.055, 1) * last.text.length);
          const tw = sctx.measureText(last.text.substring(0, chars)).width;
          sctx.globalAlpha = termAlpha;
          sctx.fillStyle = '#a855f7';
          sctx.fillRect(SX + tw + 3, SY + lastIdx * LH, 2, 17);
        }
        sctx.restore();
      }

      /* ── PHASE 2 : XINITY logo ── */
      if (p > LOGO_START) {
        const lA = easeOutCubic(ph(p, LOGO_START, 1));

        /* nebula glow */
        sctx.save();
        const nb = sctx.createRadialGradient(CW / 2, CH / 2 - 24, 0, CW / 2, CH / 2 - 24, 300);
        nb.addColorStop(0, `rgba(92,38,255,${lA * 0.32})`);
        nb.addColorStop(0.55, `rgba(65,18,210,${lA * 0.14})`);
        nb.addColorStop(1, 'rgba(0,0,0,0)');
        sctx.fillStyle = nb; sctx.fillRect(0, 0, CW, CH);
        sctx.restore();

        /* XINITY text */
        sctx.save();
        sctx.globalAlpha = lA;
        sctx.textAlign = 'center'; sctx.textBaseline = 'middle';
        sctx.font = '700 148px "Arial Black",Arial,sans-serif';
        [[100, 'rgba(75,25,255,.16)'], [60, 'rgba(105,45,255,.28)'],
        [30, 'rgba(148,72,255,.44)'], [10, 'rgba(198,125,255,.58)']].forEach(([b, c]) => {
          sctx.shadowBlur = b; sctx.shadowColor = c; sctx.fillStyle = c;
          sctx.fillText('XINITY', CW / 2, CH / 2 - 28);
        });
        sctx.shadowBlur = 0;
        const tg = sctx.createLinearGradient(235, CH / 2 - 82, 762, CH / 2 + 18);
        tg.addColorStop(0, '#ffffff'); tg.addColorStop(0.38, '#e2d0ff');
        tg.addColorStop(0.72, '#aa78ff'); tg.addColorStop(1, '#6633cc');
        sctx.fillStyle = tg;
        sctx.fillText('XINITY', CW / 2, CH / 2 - 28);
        sctx.font = '300 25px Arial,sans-serif';
        sctx.shadowBlur = 10; sctx.shadowColor = 'rgba(110,52,255,.58)';
        sctx.fillStyle = `rgba(168,128,255,${lA * 0.82})`;
        sctx.fillText('R E D E F I N E   T H E   F U T U R E', CW / 2, CH / 2 + 72);
        sctx.restore();
      }

      if (tex) tex.needsUpdate = true;
    }

    /* ── Dynamic three.js import (Vite code-splits this automatically) ── */
    let rafId, renderer, cleanup;

    import('three').then(THREE => {
      if (!wrapRef.current) return; // component unmounted

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(wrap.clientWidth, wrap.clientHeight);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      Object.assign(renderer.domElement.style, { position: 'absolute', top: '0', left: '0', width: '100%', height: '100%' });
      wrap.insertBefore(renderer.domElement, wrap.firstChild);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x000000);
      const cam = new THREE.PerspectiveCamera(42, wrap.clientWidth / wrap.clientHeight, 0.01, 100);
      cam.position.set(0, 0.25, 1.1);
      const LOOK = new THREE.Vector3(0, 0.18, 0);
      cam.lookAt(LOOK);

      /* Lights */
      scene.add(new THREE.AmbientLight(0x07081a, 3));
      const key = new THREE.DirectionalLight(0xfff5ee, 3.8);
      key.position.set(3.5, 7, 4.5); key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x2244ff, 2.4); rim.position.set(-4, 3, -3.5); scene.add(rim);
      const fill = new THREE.DirectionalLight(0x330d55, 2); fill.position.set(0, -1, 3.5); scene.add(fill);
      const glowL = new THREE.PointLight(0x7744ff, 0, 7); glowL.position.set(0, 1.2, 0.9); scene.add(glowL);

      /* Materials */
      const M = (c, m, r, x = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, ...x });
      tex = new THREE.CanvasTexture(scvs);
      tex.needsUpdate = true;
      drawScreen(0.1);
      renderer.render(scene, cam);
      console.log(tex);
      const screenMat = new THREE.MeshStandardMaterial({
        map: tex, emissiveMap: tex, emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0, roughness: 0.04, metalness: 0,
      });

      /* Laptop geometry */
      const laptop = new THREE.Group(); scene.add(laptop);
      laptop.rotation.y = -0.3;
      const addM = (geo, mat, x, y, z, parent = laptop) => {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
        parent.add(m); return m;
      };
      const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

      addM(box(2.2, 0.08, 1.5), M(0x1c1c1e, 0.93, 0.2), 0, 0, 0);
      addM(box(2.04, 0.003, 1.34), M(0x090909, 0.3, 0.92), 0, 0.041, 0.04);
      addM(box(1.72, 0.002, 0.84), M(0x0d0d0f, 0.18, 0.93), 0, 0.042, -0.07);
      addM(box(0.56, 0.002, 0.36), M(0x141417, 0.25, 0.78), 0, 0.042, 0.52);
      addM(box(0.15, 0.001, 0.84), M(0x080808, 0.08, 0.97), -0.91, 0.042, -0.07);
      addM(box(0.15, 0.001, 0.84), M(0x080808, 0.08, 0.97), 0.91, 0.042, -0.07);
      addM(box(2.2, 0.042, 0.064), M(0x222226, 0.95, 0.16), 0, 0.04, -0.75);

      // const pivot = new THREE.Group(); pivot.position.set(0, 0.04, -0.75); laptop.add(pivot);
      // addM(box(2.2, 0.058, 1.45), M(0x1c1c1e, 0.93, 0.2), 0, 0, 0.725, pivot);
      // addM(box(2.03, 0.009, 1.3), M(0x030305, 0.1, 0.94), 0, -0.034, 0.725, pivot);
      // const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.12), screenMat);
      // screenPlane.position.set(0, -0.036, 0.725); 
      // // screenPlane.rotation.x = Math.PI/2;
      // // pivot.add(screenPlane);
      // // const screenPlane = new THREE.Mesh(
      // //   new THREE.PlaneGeometry(1.88, 1.12),
      // //   new THREE.MeshBasicMaterial({
      // //     map: tex,
      // //     side: THREE.DoubleSide   // 🔥 important
      // //   })
      // // );
      // // screenPlane.position.set(0, 0.0, 0.74);   // thoda bahar (screen surface pe)
      // screenPlane.rotation.set(-90, Math.PI, 280);  // camera ki taraf face kare
      // // screenPlane.material.wireframe = true;
      // screenMat.emissiveIntensity = 1.5;
      // screenMat.toneMapped = false;
      // tex.needsUpdate = true;
      // pivot.add(screenPlane);

        const pivot = new THREE.Group();
pivot.position.set(0, 0.04, -0.75);
laptop.add(pivot);

// 👉 Lid (store reference)
const lid = addM(
  box(2.2, 0.058, 1.45),
  M(0x1c1c1e, 0.93, 0.2),
  0, 0, 0.725,
  pivot
);

// 👉 Inner panel
addM(
  box(2.03, 0.009, 1.3),
  M(0x030305, 0.1, 0.94),
  0, -0.034, 0.725,
  pivot
);

// 👉 Screen
const screenPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(1.88, 1.12),
  screenMat
);

// 🔥 IMPORTANT — attach to lid
lid.add(screenPlane);

// ✅ Perfect alignment (auto stick)
screenPlane.position.set(0, 0, lid.geometry.parameters.depth / 2 + 0.002);

// ✅ Correct rotation (radians)
screenPlane.rotation.set(180, Math.PI, 90);

// 🔥 Material tweaks
screenMat.emissiveIntensity = 1.5;
screenMat.toneMapped = false;

// 🔄 Texture update
tex.needsUpdate = true;


      const logoDisc = new THREE.Mesh(new THREE.CircleGeometry(0.088, 40), M(0x484848, 0.97, 0.06));
      logoDisc.position.set(0, 0.032, 0.72); logoDisc.rotation.x = -Math.PI / 2; pivot.add(logoDisc);

      const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), M(0x020205, 0.88, 0.42));
      ground.rotation.x = -Math.PI / 2; ground.position.y = -0.042; ground.receiveShadow = true;
      scene.add(ground);

      /* Particles */
      const NP = 420;
      const ppos = new Float32Array(NP * 3);
      for (let i = 0; i < NP; i++) {
        ppos[i * 3] = (Math.random() - 0.5) * 24;
        ppos[i * 3 + 1] = (Math.random() - 0.5) * 11;
        ppos[i * 3 + 2] = (Math.random() - 0.5) * 24;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(ppos, 3));
      const pMat = new THREE.PointsMaterial({ color: 0x8855ff, size: 0.026, transparent: true, opacity: 0, sizeAttenuation: true });
      scene.add(new THREE.Points(pGeo, pMat));

      /* Mouse parallax */
      let mx = 0, my = 0, smx = 0, smy = 0;
      const cursorEl = cursorRef.current;
      const onMove = ev => {
        const r = wrap.getBoundingClientRect();
        mx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
        my = -((ev.clientY - r.top) / r.height - 0.5) * 2;
        if (cursorEl) { cursorEl.style.left = (ev.clientX - r.left) + 'px'; cursorEl.style.top = (ev.clientY - r.top) + 'px'; }
      };
      const onEnter = () => { if (cursorEl) cursorEl.style.opacity = '1'; };
      const onLeave = () => { if (cursorEl) cursorEl.style.opacity = '0'; };
      wrap.addEventListener('mousemove', onMove);
      wrap.addEventListener('mouseenter', onEnter);
      wrap.addEventListener('mouseleave', onLeave);

      /* Animation loop */
      let waitT = null, t0 = null, uiDone = false, autoDone = false;

      function tick(ts) {
        rafId = requestAnimationFrame(tick);
        if (!waitT) waitT = ts;
        if (ts - waitT < 700) { renderer.render(scene, cam); return; }
        if (!t0) t0 = ts;
        const e = (ts - t0) / 1000;

        if (e > 6.8 && !autoDone) { autoDone = true; doTransition(); }

        const tC = easeInOutCubic(ph(e, 0, 3.8));
        cam.position.set(0, lerp(0.25, 0.55, tC), lerp(1.1, 4.5, tC));
        const tL = easeInOutCubic(ph(e, 0.4, 2.9));
        pivot.rotation.x = -tL * 2.08;
        screenMat.emissiveIntensity = tL * 0.18;
        glowL.intensity = tL * 2.2;
        if (e < 3.2) laptop.rotation.y = lerp(-0.3, 0, easeOutQuart(ph(e, 0, 3.2)));
        const tS = easeOutCubic(ph(e, 2.6, 4.8));
        if (tS > 0) { drawScreen(tS); screenMat.emissiveIntensity = 0.18 + tS * 0.68; glowL.intensity = 2.2 + tS * 6; }
        pMat.opacity = easeOutCubic(ph(e, 2, 4.5)) * 0.28;
        if (e > 3.6 && !uiDone) {
          uiDone = true;
          if (brandRef.current) brandRef.current.style.opacity = '1';
          if (taglineRef.current) taglineRef.current.style.opacity = '1';
        }
        smx += (mx - smx) * 0.055; smy += (my - smy) * 0.055;
        if (e > 3.8) {
          const pa = Math.min((e - 3.8) / 1.4, 1);
          laptop.rotation.y += (smx * 0.14 * pa - laptop.rotation.y) * 0.042;
          laptop.rotation.x += (smy * 0.045 * pa - laptop.rotation.x) * 0.042;
        }
        if (e > 5) laptop.position.y = Math.sin((e - 5) * 0.55) * 0.013;
        new THREE.Points().rotation; // dummy — keeps linter happy
        pMat.opacity && (scene.getObjectByProperty('type', 'Points').rotation.y += 0.00028);
        cam.lookAt(LOOK);
        renderer.render(scene, cam);
      }
      rafId = requestAnimationFrame(tick);

      /* Resize */
      const onResize = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        cam.aspect = w / h; cam.updateProjectionMatrix(); renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      cleanup = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        wrap.removeEventListener('mousemove', onMove);
        wrap.removeEventListener('mouseenter', onEnter);
        wrap.removeEventListener('mouseleave', onLeave);
        renderer.dispose();
        if (wrap.contains(renderer.domElement)) wrap.removeChild(renderer.domElement);
      };
    });

    return () => { cleanup?.(); };
  }, [doTransition]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 900, background: '#000',
      opacity: fading ? 0 : 1,
      visibility: fading ? 'hidden' : 'visible',
      transition: 'opacity 1.8s cubic-bezier(.4,0,.2,1), visibility 1.8s ease',
      pointerEvents: fading ? 'none' : 'all',
    }}>
      {/* Three.js mount point */}
      <div ref={wrapRef} style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', background: '#000' }}>

        {/* Brand label */}
        <div ref={brandRef} style={{
          position: 'absolute', top: '5%', left: '5%',
          fontSize: 11, letterSpacing: '0.55em', color: 'rgba(170,130,255,.55)',
          fontWeight: 300, textTransform: 'uppercase',
          fontFamily: "'JetBrains Mono', monospace",
          opacity: 0, transition: 'opacity 0.5s', pointerEvents: 'none',
        }}>XINITY™</div>

        {/* Tagline */}
        <div ref={taglineRef} style={{
          position: 'absolute', bottom: '7%', width: '100%',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
          opacity: 0, transition: 'opacity 0.5s', pointerEvents: 'none',
        }}>
          <div style={{ fontSize: 10, letterSpacing: '0.55em', color: 'rgba(190,155,255,.45)', fontWeight: 300, textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
            Next-Gen Performance
          </div>
          <div style={{ width: 42, height: 1, background: 'linear-gradient(90deg,transparent,rgba(160,110,255,.5),transparent)' }} />
          <div style={{ display: 'flex', gap: 26 }}>
            {['Performance', 'Design', 'Innovation'].map(p => (
              <span key={p} style={{ fontSize: 9, letterSpacing: '0.35em', color: 'rgba(140,110,220,.3)', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>{p}</span>
            ))}
          </div>
        </div>

        {/* Vignette */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 90% at 50% 50%,transparent 55%,rgba(0,0,0,.82) 100%)' }} />

        {/* Custom cursor dot */}
        <div ref={cursorRef} style={{
          position: 'absolute', width: 5, height: 5,
          background: 'rgba(180,140,255,.65)', borderRadius: '50%',
          pointerEvents: 'none', transform: 'translate(-50%,-50%)',
          mixBlendMode: 'screen', opacity: 0, transition: 'opacity .3s',
        }} />
      </div>

      {/* Skip button */}
      <button
        onClick={doTransition}
        className="loading-skip-btn"
        onMouseOver={e => { e.currentTarget.style.color = '#a855f7'; e.currentTarget.style.borderColor = 'rgba(168,85,247,.4)'; }}
        onMouseOut={e => { e.currentTarget.style.color = 'rgba(168,85,247,.45)'; e.currentTarget.style.borderColor = 'rgba(168,85,247,.18)'; }}
      >
        Skip Intro →
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   XINITY AI — system prompt
═══════════════════════════════════════════════ */
const SYSTEM_PROMPT = `You are Xinity AI — the official assistant for Xinity Community.....

About Xinity:
• Founded 2022 by passionate MU students
• 500+ students reached, 6+ hackathons hosted, 120+ projects built, 30+ active members  
• Mission: bridge classroom learning and industry-ready skills
• Past hackathons: HackXnity v1.0 (Feb 2023, Smart Campus), AIThon 2023 (AI for Social Good), GreenHack 2024 (Tech for Planet), WebWave 2024 (Next-Gen Web), CyberXnity 2024 (Cybersecurity CTF)
• UPCOMING: HackXnity v3.0 — "Build for Bharat" 48-hour mega event
• Core team: Arjun Mehta (Lead), Priya Sharma (Tech Lead), Karan Patel (Events)
• Contact: xnity@community.com | Instagram: @xnity_community | Location: Marwadi University, Rajkot 360003
• All events FREE for MU students; teams of 2-4; open to all branches

Be warm, witty, concise. Max 2-3 sentences per reply. Use emojis sparingly.
Help with: hackathon info, tech questions, coding advice, student life, and community info.`;

/* ═══════════════════════════════════════════════
   INTERACTIVE LAPTOP  — CSS laptop + AI chat
═══════════════════════════════════════════════ */
function InteractiveLaptop() {
  const [zoomed, setZoomed] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: 'ai', text: "Hey! 👋 I'm <strong>Xinity AI</strong> — your guide to the Xinity Community. Click the laptop to start chatting! ✨", ts: '' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [busy, setBusy] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const msgsRef = useRef(null);
  const inputRef = useRef(null);
  const liRef = useRef(null);
  const convRef = useRef([]); // full conversation history for API

  const now = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  /* Scroll messages to bottom whenever they update */
  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [msgs]);

  /* ESC key to close */
  useEffect(() => {
    const fn = e => { if (e.key === 'Escape' && zoomed) doZoomOut(); };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [zoomed]); // eslint-disable-line

  const doZoomIn = () => {
    if (zoomed) return;
    setZoomed(true);
    setShowHint(false);
    setTimeout(() => inputRef.current?.focus(), 450);
  };

  const doZoomOut = () => {
    setZoomed(false);
    inputRef.current?.blur();
  };

  const sendMsg = async () => {
    if (busy || !inputVal.trim() || !zoomed) return;
    const text = inputVal.trim();
    setInputVal('');
    setBusy(true);
    const userTs = now();

    setMsgs(prev => [...prev, { role: 'user', text, ts: userTs }]);
    convRef.current.push({ role: 'user', content: text });

    // Typing indicator
    setMsgs(prev => [...prev, { role: 'typing', text: '', ts: '' }]);

    try {
      /*
       * NOTE: For production, proxy this through your own backend to
       * protect your API key. For dev/demo, set VITE_ANTHROPIC_API_KEY
       * in a .env file at project root:  VITE_ANTHROPIC_API_KEY=sk-ant-...
       */
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY ?? '',
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 800,
          system: SYSTEM_PROMPT,
          messages: convRef.current,
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text ?? "Connection hiccup! Try again. 🔧";
      convRef.current.push({ role: 'assistant', content: reply });
      setMsgs(prev => prev.filter(m => m.role !== 'typing').concat({ role: 'ai', text: reply, ts: now() }));
    } catch {
      setMsgs(prev => prev.filter(m => m.role !== 'typing').concat({ role: 'ai', text: "Network issue — please try again. 🔧", ts: now() }));
    }

    setBusy(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  /* Hover parallax (only when not zoomed) */
  const onMouseMove = e => {
    if (zoomed || !liRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const my = -((e.clientY - r.top) / r.height - 0.5) * 2;
    liRef.current.style.transform = `perspective(2200px) rotateX(${5 + my * 1.5}deg) rotateY(${mx * 2}deg)`;
  };
  const onMouseLeave = () => {
    if (zoomed || !liRef.current) return;
    liRef.current.style.transform = '';
  };

  return (
    <>
      {/* Backdrop overlay when zoomed */}
      {zoomed && (
        <div onClick={doZoomOut} style={{
          position: 'fixed', inset: 0, zIndex: 10,
          background: 'rgba(1,0,10,.72)',
          backdropFilter: 'blur(10px) saturate(.4)',
        }} />
      )}

      {/* Laptop outer wrapper — fixed + centred when zoomed */}
      <div style={zoomed ? {
        position: 'fixed', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 20,
        filter: 'drop-shadow(0 30px 80px rgba(80,20,200,.5)) drop-shadow(0 0 40px rgba(168,85,247,.25))',
      } : {
        position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        filter: 'drop-shadow(0 22px 55px rgba(80,20,200,.35)) drop-shadow(0 0 25px rgba(168,85,247,.1))',
        transition: 'filter .65s ease',
      }}>
        <div
          style={{ cursor: zoomed ? 'default' : 'pointer', position: 'relative' }}
          onClick={() => !zoomed && doZoomIn()}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
        >
          {/* Inner — levitate animation + perspective tilt */}
          <div
            ref={liRef}
            style={{
              transform: 'perspective(2200px) rotateX(5deg)',
              animation: zoomed ? 'none' : 'levitate 5s ease-in-out infinite',
              transition: 'transform .5s ease',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', userSelect: 'none' }}>

              {/* ── LID ── */}
              <div style={{
                width: 440, height: 278,
                background: 'linear-gradient(155deg,#252530 0%,#1b1b24 45%,#141420 100%)',
                borderRadius: '12px 12px 3px 3px',
                padding: '10px 12px 12px',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.07),0 0 0 1px rgba(0,0,0,.9),0 30px 90px rgba(0,0,0,.95),0 0 60px rgba(100,30,220,.1)',
                position: 'relative',
              }}>
                {/* top-edge glint */}
                <div style={{ position: 'absolute', top: 0, left: '12%', right: '12%', height: 1, background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent)' }} />

                {/* Screen bezel */}
                <div style={{
                  width: '100%', height: '100%',
                  background: '#040310', borderRadius: 5,
                  overflow: 'hidden', position: 'relative',
                  boxShadow: zoomed ? 'inset 0 0 30px rgba(124,58,255,.14)' : 'none',
                  transition: 'box-shadow .6s',
                }}>
                  {/* ── CHAT UI ── */}
                  <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#03020e' }}>

                    {/* Top bar */}
                    <div style={{
                      height: 30, flexShrink: 0,
                      background: 'rgba(16,8,38,.96)',
                      borderBottom: '1px solid rgba(168,85,247,.1)',
                      display: 'flex', alignItems: 'center', padding: '0 10px', gap: 8,
                    }}>
                      <div style={{ display: 'flex', gap: 5 }}>
                        {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                          <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                        ))}
                      </div>
                      <div style={{
                        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                        fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem',
                        letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(195,160,255,.6)',
                      }}>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#28c840', boxShadow: '0 0 5px #28c840', animation: 'ai-pulse 2.2s ease-in-out infinite' }} />
                        Xnity AI
                      </div>
                    </div>

                    {/* Messages */}
                    <div
                      ref={msgsRef}
                      onClick={e => zoomed && e.stopPropagation()}
                      style={{
                        flex: 1, overflowY: 'auto', padding: '8px 10px',
                        display: 'flex', flexDirection: 'column', gap: 6,
                        scrollbarWidth: 'thin', scrollbarColor: 'rgba(124,58,255,.22) transparent',
                      }}
                    >
                      {/* Welcome header */}
                      <div style={{ textAlign: 'center', padding: '10px 6px 4px' }}>
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '1.1rem', fontWeight: 700, color: '#a855f7', textShadow: '0 0 18px rgba(168,85,247,.45)', marginBottom: 3 }}>XINITY</div>
                        <div style={{ fontSize: '0.5rem', color: 'rgba(168,85,247,.45)', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em', textTransform: 'uppercase' }}>Community AI Assistant</div>
                      </div>
                      <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(168,85,247,.18),transparent)', margin: '4px 0' }} />

                      {/* Message bubbles */}
                      {msgs.map((m, i) => {
                        if (m.role === 'typing') return (
                          <div key={`t-${i}`} style={{
                            alignSelf: 'flex-start', display: 'flex', gap: 3, alignItems: 'center',
                            padding: '7px 11px',
                            background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)',
                            borderRadius: '10px 10px 10px 2px',
                          }}>
                            {[0, 0.2, 0.4].map((d, j) => (
                              <div key={j} style={{
                                width: 4, height: 4, borderRadius: '50%',
                                background: 'rgba(168,85,247,.6)',
                                animation: `tb 1.2s ease-in-out ${d}s infinite`,
                              }} />
                            ))}
                          </div>
                        );
                        const isUser = m.role === 'user';
                        return (
                          <div key={i} style={{
                            display: 'flex', flexDirection: 'column', gap: 2,
                            maxWidth: '88%',
                            alignSelf: isUser ? 'flex-end' : 'flex-start',
                            animation: 'msg-pop .28s cubic-bezier(.34,1.56,.64,1)',
                          }}>
                            <div style={{
                              padding: '6px 10px', fontSize: '0.66rem', lineHeight: 1.55,
                              fontFamily: "'Syne', sans-serif",
                              ...(isUser ? {
                                background: 'linear-gradient(135deg,rgba(124,58,255,.52),rgba(168,85,247,.42))',
                                border: '1px solid rgba(168,85,247,.28)',
                                borderRadius: '10px 10px 2px 10px', color: '#ede0ff',
                              } : {
                                background: 'rgba(255,255,255,.04)',
                                border: '1px solid rgba(255,255,255,.07)',
                                borderRadius: '10px 10px 10px 2px', color: '#c0b0de',
                              }),
                            }}
                              // AI responses from our controlled API — safe to render HTML
                              dangerouslySetInnerHTML={{ __html: m.text }}
                            />
                            <div style={{
                              fontSize: '0.5rem', color: 'rgba(150,130,200,.3)',
                              fontFamily: "'JetBrains Mono', monospace",
                              textAlign: isUser ? 'right' : 'left',
                            }}>
                              {isUser ? 'You' : 'Xnity AI'}{m.ts ? ` · ${m.ts}` : ''}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Input row */}
                    <div
                      onClick={e => zoomed && e.stopPropagation()}
                      style={{
                        flexShrink: 0, padding: '6px 8px',
                        background: 'rgba(255,255,255,.015)',
                        borderTop: '1px solid rgba(255,255,255,.05)',
                        display: 'flex', gap: 6, alignItems: 'center',
                      }}
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        value={inputVal}
                        onChange={e => setInputVal(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg(); } }}
                        disabled={!zoomed || busy}
                        placeholder={zoomed ? 'Ask Xnity AI anything...' : 'Click laptop to unlock...'}
                        style={{
                          flex: 1,
                          background: zoomed ? 'rgba(124,58,255,.07)' : 'rgba(255,255,255,.04)',
                          border: `1px solid ${zoomed ? 'rgba(124,58,255,.28)' : 'rgba(255,255,255,.08)'}`,
                          borderRadius: 14, padding: '5px 10px', fontSize: '0.64rem',
                          color: '#e8d8ff', fontFamily: "'Syne', sans-serif", outline: 'none',
                          transition: 'border-color .3s, background .3s',
                        }}
                      />
                      <button
                        onClick={e => { e.stopPropagation(); sendMsg(); }}
                        disabled={!zoomed || busy}
                        style={{
                          width: 26, height: 26, flexShrink: 0, borderRadius: '50%',
                          background: 'rgba(124,58,255,.22)',
                          border: '1px solid rgba(168,85,247,.3)',
                          color: '#a855f7', cursor: zoomed && !busy ? 'pointer' : 'default',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all .22s', opacity: zoomed && !busy ? 1 : 0.22,
                        }}
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── HINGE ── */}
              <div style={{
                width: 468, height: 6,
                background: 'linear-gradient(180deg,#0e0e18 0%,#090912 100%)',
                borderTop: '1px solid rgba(0,0,0,.9)',
                borderBottom: '1px solid rgba(255,255,255,.02)',
              }} />

              {/* ── BASE ── */}
              <div style={{
                width: 468, height: 38,
                background: 'linear-gradient(155deg,#1e1e2a 0%,#161622 60%,#111118 100%)',
                borderRadius: '0 0 12px 12px', overflow: 'hidden', position: 'relative',
                boxShadow: '0 25px 70px rgba(0,0,0,.7)',
              }}>
                <div style={{ position: 'absolute', top: 0, left: '6%', right: '6%', height: 1, background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)' }} />
                <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, padding: '0 28px' }}>
                  {/* keyboard row 1 */}
                  <div style={{ display: 'flex', gap: 2, width: '100%', justifyContent: 'center' }}>
                    {Array.from({ length: 22 }).map((_, i) => (
                      <div key={i} style={{ height: 5, flex: 1, maxWidth: 18, background: 'linear-gradient(160deg,#2c2c3a,#1e1e28)', borderRadius: 1.5, border: '.5px solid rgba(255,255,255,.03)' }} />
                    ))}
                  </div>
                  {/* keyboard row 2 with wide spacebar */}
                  <div style={{ display: 'flex', gap: 2, width: '100%', justifyContent: 'center' }}>
                    {Array.from({ length: 15 }).map((_, i) => (
                      <div key={i} style={{ height: 5, flex: 1, maxWidth: 18, background: 'linear-gradient(160deg,#2c2c3a,#1e1e28)', borderRadius: 1.5, border: '.5px solid rgba(255,255,255,.03)' }} />
                    ))}
                    <div style={{ height: 5, flex: 1, maxWidth: 52, background: 'linear-gradient(160deg,#2c2c3a,#1e1e28)', borderRadius: 1.5, border: '.5px solid rgba(255,255,255,.03)' }} />
                  </div>
                  {/* trackpad */}
                  <div style={{ width: 95, height: 9, marginTop: 1, background: 'linear-gradient(155deg,#1a1a26,#14141e)', borderRadius: 3, border: '.5px solid rgba(255,255,255,.04)' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Click hint */}
          {showHint && !zoomed && (
            <div style={{
              position: 'absolute', bottom: -32, left: '50%', transform: 'translateX(-50%)',
              fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem',
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'rgba(168,85,247,.42)',
              display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap',
              animation: 'hint-p 2.8s ease-in-out infinite',
            }}>
              <span style={{ display: 'block', width: 14, height: 1, background: 'rgba(168,85,247,.28)' }} />
              Click to interact
              <span style={{ display: 'block', width: 14, height: 1, background: 'rgba(168,85,247,.28)' }} />
            </div>
          )}
        </div>
      </div>

      {/* ESC badge */}
      {zoomed && (
        <div onClick={doZoomOut} style={{
          position: 'fixed', top: '1.5rem', right: '2rem', zIndex: 25,
          fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          color: 'rgba(200,170,255,.45)', background: 'rgba(6,2,18,.88)',
          border: '1px solid rgba(168,85,247,.18)', padding: '0.44rem 0.9rem',
          borderRadius: 4, backdropFilter: 'blur(14px)', cursor: 'pointer',
          transition: 'color .25s',
        }}>
          ESC — Close
        </div>
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════
   HERO  (updated — uses LoadingOverlay + InteractiveLaptop)
═══════════════════════════════════════════════ */
export default function Hero() {
  const [loadingDone, setLoadingDone] = useState(false);
  const typeRef = useTypewriter(['join community', 'build something', 'hack the planet', 'win prizes', 'learn & grow']);

  return (
    <>
      {/* ── Full-screen loading animation ── */}
      {!loadingDone && <LoadingOverlay onDone={() => setLoadingDone(true)} />}

      <section
        className="grid-bg"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,245,255,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(168,85,247,0.08) 0%, transparent 50%), var(--bg)',
          minHeight: '100vh', display: 'flex', alignItems: 'center',
          paddingTop: '5rem', position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Decorative hexagons */}
        <div className="hex" style={{ top: '15%', right: '8%', width: 80, height: 80, animationDelay: '0s' }} />
        <div className="hex" style={{ top: '60%', right: '18%', width: 45, height: 45, animationDelay: '2s', opacity: 0.4 }} />
        <div className="hex" style={{ top: '30%', left: '4%', width: 55, height: 55, animationDelay: '1s', opacity: 0.3 }} />
        <div className="hex" style={{ bottom: '20%', left: '10%', width: 35, height: 35, animationDelay: '3s', opacity: 0.2 }} />

        {/* Ambient glow orbs */}
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, background: 'radial-gradient(circle,rgba(0,245,255,0.05) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: 0, width: 400, height: 400, background: 'radial-gradient(circle,rgba(168,85,247,0.06) 0%,transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>

            {/* ── Left: copy ── */}
            <div>

              <h1 className="section-title animate-slide-up delay-200"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', marginBottom: '1.5rem' }}>
                Build.<br />
                <span style={{ color: 'var(--cyan)' }} className="glow-cyan">Hack.</span><br />
                <span style={{ color: 'var(--purple)' }} className="glow-purple">Innovate.</span>
              </h1>

              <p className="animate-slide-up delay-300"
                style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 480, marginBottom: '2rem' }}>
                Xnity Community is Rajkot's premier tech collective — where students break limits, build the future, and compete on the biggest stages.
              </p>

              {/* Terminal */}
              <div className="animate-slide-up delay-400"
                style={{ background: 'var(--surface)', border: '1px solid rgba(0,245,255,0.15)', padding: '1rem 1.4rem', maxWidth: 420, marginBottom: '2.5rem' }}>
                <span style={{ color: 'var(--green)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }}>$</span>
                <span style={{ color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }}> xnity --</span>
                <span ref={typeRef} style={{ color: 'var(--cyan)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }} />
                <span className="cursor" style={{ color: 'var(--cyan)', fontFamily: "'JetBrains Mono', monospace" }}>|</span>
              </div>

              <div className="animate-slide-up delay-500" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <a href="#join" className="btn-primary" onClick={e => { e.preventDefault(); document.querySelector('#join')?.scrollIntoView({ behavior: 'smooth' }); }}>Join the Community</a>
                <a href="#hackathons" className="btn-secondary" onClick={e => { e.preventDefault(); document.querySelector('#hackathons')?.scrollIntoView({ behavior: 'smooth' }); }}>View Hackathons</a>
              </div>
            </div>

            {/* ── Right: Interactive Laptop (replaces animated logo) ── */}
            <div className="animate-slide-up delay-500" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 380 }}>
              <InteractiveLaptop />
            </div>
          </div>

          {/* Stats bar */}
          <div className="animate-slide-up delay-700"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginTop: '4rem' }}>
            <StatItem target={6} label="Hackathons Hosted" color="var(--cyan)" suffix="" />
            <StatItem target={500} label="Students Reached" color="var(--purple)" />
            <StatItem target={120} label="Projects Built" color="var(--green)" />
            <StatItem target={30} label="Active Members" color="var(--orange)" suffix="" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', opacity: 0.4 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--muted)' }}>SCROLL</span>
          <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
        </div>
      </section>
    </>
  );
}