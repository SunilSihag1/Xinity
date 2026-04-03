import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

export default function XinityAnimation() {
  const containerRef = useRef(null);
  const rafRef = useRef(0);

  const E = {
    io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    o3: (t) => 1 - Math.pow(1 - t, 3),
    o4: (t) => 1 - Math.pow(1 - t, 4),
    io4: (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2),
  };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const ph = (e, s, n) => clamp((e - s) / (n - s), 0, 1);
  const lerp = (a, b, t) => a + (b - a) * t;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const wrap = container.querySelector("#wrap");
    if (!wrap) return;

    const CW = 1024;
    const CH = 640;
    const scvs = document.createElement("canvas");
    scvs.width = CW;
    scvs.height = CH;
    const sctx = scvs.getContext("2d");
    let tex;

    const drawScreen = (p) => {
      sctx.clearRect(0, 0, CW, CH);
      const bg = sctx.createRadialGradient(CW / 2, CH / 2, 10, CW / 2, CH / 2, 560);
      bg.addColorStop(0, `rgba(9,2,28,${p})`);
      bg.addColorStop(1, `rgba(1,0,4,${p})`);
      sctx.fillStyle = bg;
      sctx.fillRect(0, 0, CW, CH);
      if (p < 0.04) {
        if (tex) tex.needsUpdate = true;
        return;
      }
      const a = E.o3(ph(p, 0.04, 1));
      sctx.save();
      sctx.globalAlpha = a * 0.12;
      sctx.strokeStyle = "#6640cc";
      sctx.lineWidth = 0.5;
      for (let x = 0; x <= CW; x += 80) {
        sctx.beginPath();
        sctx.moveTo(x, 0);
        sctx.lineTo(x, CH);
        sctx.stroke();
      }
      for (let y = 0; y <= CH; y += 80) {
        sctx.beginPath();
        sctx.moveTo(0, y);
        sctx.lineTo(CW, y);
        sctx.stroke();
      }
      sctx.restore();
      sctx.save();
      const nb = sctx.createRadialGradient(CW / 2, CH / 2 - 24, 0, CW / 2, CH / 2 - 24, 300);
      nb.addColorStop(0, `rgba(92,38,255,${a * 0.32})`);
      nb.addColorStop(0.55, `rgba(65,18,210,${a * 0.14})`);
      nb.addColorStop(1, "rgba(0,0,0,0)");
      sctx.fillStyle = nb;
      sctx.fillRect(0, 0, CW, CH);
      sctx.restore();
      sctx.save();
      sctx.globalAlpha = a;
      sctx.textAlign = "center";
      sctx.textBaseline = "middle";
      sctx.font = '700 148px "Arial Black",Arial,sans-serif';
      [[100, "rgba(75,25,255,.16)"], [60, "rgba(105,45,255,.28)"], [30, "rgba(148,72,255,.44)"], [10, "rgba(198,125,255,.58)"]].forEach(([b, c]) => {
        sctx.shadowBlur = b;
        sctx.shadowColor = c;
        sctx.fillStyle = c;
        sctx.fillText("XINITY", CW / 2, CH / 2 - 28);
      });
      sctx.shadowBlur = 0;
      const tg = sctx.createLinearGradient(235, CH / 2 - 82, 762, CH / 2 + 18);
      tg.addColorStop(0, "#ffffff");
      tg.addColorStop(0.38, "#e2d0ff");
      tg.addColorStop(0.72, "#aa78ff");
      tg.addColorStop(1, "#6633cc");
      sctx.fillStyle = tg;
      sctx.fillText("XINITY", CW / 2, CH / 2 - 28);
      sctx.font = '300 25px Arial,sans-serif';
      sctx.shadowBlur = 10;
      sctx.shadowColor = "rgba(110,52,255,.58)";
      sctx.fillStyle = `rgba(168,128,255,${a * 0.82})`;
      sctx.fillText("R E D E F I N E   T H E   F U T U R E", CW / 2, CH / 2 + 72);
      sctx.restore();
      if (tex) tex.needsUpdate = true;
    };

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    Object.assign(renderer.domElement.style, { position: "absolute", top: "0", left: "0", width: "100%", height: "100%" });
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    const cam = new THREE.PerspectiveCamera(42, wrap.clientWidth / wrap.clientHeight, 0.01, 100);
    cam.position.set(0, 0.25, 1.1);
    const LOOK = new THREE.Vector3(0, 0.18, 0);
    cam.lookAt(LOOK);

    scene.add(new THREE.AmbientLight(0x07081a, 3));
    const key = new THREE.DirectionalLight(0xfff5ee, 3.8);
    key.position.set(3.5, 7, 4.5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 30;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x2244ff, 2.4);
    rim.position.set(-4, 3, -3.5);
    scene.add(rim);
    const fillL = new THREE.DirectionalLight(0x330d55, 2);
    fillL.position.set(0, -1, 3.5);
    scene.add(fillL);
    const glowL = new THREE.PointLight(0x7744ff, 0, 7);
    glowL.position.set(0, 1.2, 0.9);
    scene.add(glowL);

    const M = (c, m, r, x = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, ...x });
    const chassis = M(0x1c1c1e, 0.93, 0.2);
    const innerTop = M(0x090909, 0.3, 0.92);
    const kbMat = M(0x0d0d0f, 0.18, 0.93);
    const tpMat = M(0x141417, 0.25, 0.78);
    const bezelM = M(0x030305, 0.1, 0.94);
    const hingeMt = M(0x222226, 0.95, 0.16);
    tex = new THREE.CanvasTexture(scvs);
    drawScreen(0);
    const screenMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0,
      roughness: 0.04,
      metalness: 0,
    });

    const laptop = new THREE.Group();
    scene.add(laptop);
    laptop.rotation.y = -0.3;
    const addMesh = (geo, mat, px, py, pz, parent = laptop) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(px, py, pz);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
    addMesh(box(2.2, 0.08, 1.5), chassis, 0, 0, 0);
    addMesh(box(2.04, 0.003, 1.34), innerTop, 0, 0.041, 0.04);
    addMesh(box(1.72, 0.002, 0.84), kbMat, 0, 0.042, -0.07);
    addMesh(box(0.56, 0.002, 0.36), tpMat, 0, 0.042, 0.52);
    addMesh(box(0.15, 0.001, 0.84), M(0x080808, 0.08, 0.97), -0.91, 0.042, -0.07);
    addMesh(box(0.15, 0.001, 0.84), M(0x080808, 0.08, 0.97), 0.91, 0.042, -0.07);
    addMesh(box(2.2, 0.042, 0.064), hingeMt, 0, 0.04, -0.75);
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.04, -0.75);
    laptop.add(pivot);
    pivot.rotation.x = 0;
    addMesh(box(2.2, 0.058, 1.45), chassis, 0, 0, 0.725, pivot);
    addMesh(box(2.03, 0.009, 1.3), bezelM, 0, -0.034, 0.725, pivot);
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.12), screenMat);
    screenPlane.position.set(0, -0.036, 0.725);
    screenPlane.rotation.x = Math.PI / 2;
    pivot.add(screenPlane);
    const logo = new THREE.Mesh(new THREE.CircleGeometry(0.088, 40), M(0x484848, 0.97, 0.06));
    logo.position.set(0, 0.032, 0.72);
    logo.rotation.x = -Math.PI / 2;
    pivot.add(logo);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), M(0x020205, 0.88, 0.42));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.042;
    ground.receiveShadow = true;
    scene.add(ground);

    const NP = 420;
    const ppos = new Float32Array(NP * 3);
    for (let i = 0; i < NP; i++) {
      ppos[i * 3] = (Math.random() - 0.5) * 24;
      ppos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      ppos[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(ppos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x8855ff, size: 0.026, transparent: true, opacity: 0, sizeAttenuation: true });
    const pts = new THREE.Points(pGeo, pMat);
    scene.add(pts);

    let mx = 0;
    let my = 0;
    let smx = 0;
    let smy = 0;
    const cursorEl = document.getElementById("cursor");
    const onMouseMove = useCallback((ev) => {
      const r = wrap.getBoundingClientRect();
      mx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
      my = -((ev.clientY - r.top) / r.height - 0.5) * 2;
      if (cursorEl) {
        cursorEl.style.left = ev.clientX - r.left + "px";
        cursorEl.style.top = ev.clientY - r.top + "px";
      }
    }, []);
    const onMouseEnter = useCallback(() => {
      if (cursorEl) cursorEl.style.opacity = "1";
    }, []);
    const onMouseLeave = useCallback(() => {
      if (cursorEl) cursorEl.style.opacity = "0";
    }, []);
    wrap.addEventListener("mousemove", onMouseMove);
    wrap.addEventListener("mouseenter", onMouseEnter);
    wrap.addEventListener("mouseleave", onMouseLeave);

    let waitT = null;
    let t0 = null;
    let uiDone = false;
let particleMatRef = null; // forward declare

    const animate = (ts) => {
      rafRef.current = requestAnimationFrame(animate);

      if (!waitT) waitT = ts;
      if (ts - waitT < 700) {
        renderer.render(scene, cam);
        return;
      }
      if (!t0) t0 = ts;
      const e = (ts - t0) / 1000;

      const tC = E.io3(ph(e, 0, 3.8));
      cam.position.set(0, lerp(0.25, 0.55, tC), lerp(1.1, 4.5, tC));

      const tL = E.io3(ph(e, 0.4, 2.9));
      pivot.rotation.x = -tL * 2.08;
      screenMat.emissiveIntensity = tL * 0.18;
      glowL.intensity = tL * 2.2;

      if (e < 3.2) laptop.rotation.y = lerp(-0.3, 0, E.o4(ph(e, 0, 3.2)));

      const tS = E.o3(ph(e, 2.6, 4.8));
      if (tS > 0) {
        drawScreen(tS);
        screenMat.emissiveIntensity = 0.18 + tS * 0.68;
        glowL.intensity = 2.2 + tS * 6;
      }

if (particleMatRef) particleMatRef.opacity = E.o3(ph(e, 2, 4.5)) * 0.28;

      if (e > 3.6 && !uiDone) {
        uiDone = true;
        const brandEl = document.getElementById("brand");
        const taglineEl = document.getElementById("tagline");
        if (brandEl) brandEl.style.opacity = "1";
        if (taglineEl) taglineEl.style.opacity = "1";
      }

      smx += (mx - smx) * 0.055;
      smy += (my - smy) * 0.055;
      if (e > 3.8) {
        const pa = Math.min((e - 3.8) / 1.4, 1);
        laptop.rotation.y += (smx * 0.14 * pa - laptop.rotation.y) * 0.042;
        laptop.rotation.x += (smy * 0.045 * pa - laptop.rotation.x) * 0.042;
      }

      if (e > 5) laptop.position.y = Math.sin((e - 5) * 0.55) * 0.013;
      pts.rotation.y += 0.00028;

      cam.lookAt(LOOK);
      renderer.render(scene, cam);
    };
    animate(0);

    const onResize = useCallback(() => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      renderer.setSize(w, h);
    }, [cam]);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      wrap.removeEventListener("mousemove", onMouseMove);
      wrap.removeEventListener("mouseenter", onMouseEnter);
      wrap.removeEventListener("mouseleave", onMouseLeave);
      if (wrap.contains(renderer.domElement)) wrap.removeChild(renderer.domElement);
      renderer.dispose();
      if (pGeo) pGeo.dispose();
if (particleMatRef) particleMatRef.dispose();
      screenMat.dispose();
      tex.dispose();
    };
  }, []);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        #wrap {
          width: 100%;
          height: 580px;
          position: relative;
          background: #000;
          overflow: hidden;
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Helvetica, sans-serif;
        }
        .ui {
          position: absolute;
          pointer-events: none;
          opacity: 0;
          transition: opacity 1.6s ease;
        }
        #brand {
          top: 5%;
          left: 5%;
          font-size: 11px;
          letter-spacing: 0.55em;
          color: rgba(170, 130, 255, 0.55);
          font-weight: 300;
          text-transform: uppercase;
        }
        #tagline {
          bottom: 7%;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        #tl1 {
          font-size: 10px;
          letter-spacing: 0.55em;
          color: rgba(190, 155, 255, 0.45);
          font-weight: 300;
          text-transform: uppercase;
        }
        #tl-bar {
          width: 42px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(160, 110, 255, 0.5), transparent);
        }
        #tl-pills {
          display: flex;
          gap: 26px;
        }
        .pill {
          font-size: 9px;
          letter-spacing: 0.35em;
          color: rgba(140, 110, 220, 0.3);
          text-transform: uppercase;
        }
        #vignette {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(ellipse 80% 90% at 50% 50%, transparent 55%, rgba(0, 0, 0, .82) 100%);
        }
        #cursor {
          position: absolute;
          width: 5px;
          height: 5px;
          background: rgba(180, 140, 255, 0.65);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          mix-blend-mode: screen;
          opacity: 0;
          transition: opacity 0.3s;
        }
      `}</style>
      <div ref={containerRef} style={{ width: '100%', height: '100vh', position: 'relative', background: '#000', overflow: 'hidden' }}>
        <div id="wrap">
          <div id="brand" className="ui">
            XINITY™
          </div>
          <div id="tagline" className="ui">
            <div id="tl1">Next-Gen Performance</div>
            <div id="tl-bar"></div>
            <div id="tl-pills">
              <span className="pill">Performance</span>
              <span className="pill">Design</span>
              <span className="pill">Innovation</span>
            </div>
          </div>
          <div id="vignette"></div>
          <div id="cursor"></div>
        </div>
      </div>
    </>
  );
}
