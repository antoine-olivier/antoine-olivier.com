// Reusable 3D CV 2026-11 specimens (pure three.js geometry, zero external 3D models, flicker-free).
import * as THREE from 'three';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { makeSafetyLab } from './safety-lab.js';

function cast(o) {
  o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return o;
}

export function makePlinthDisc(r, h = 0.075, baseCol = 0x26140f, metalCol = 0xc89b4f) {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(r, r * 1.07, h, 48),
    new THREE.MeshStandardMaterial({ color: baseCol, roughness: 0.5, metalness: 0.05 })
  );
  disc.position.y = h / 2;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(r * 1.045, 0.009, 10, 64),
    new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.94, roughness: 0.28, envMapIntensity: 1.25 })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = h * 0.8;
  g.add(disc, ring);
  return g;
}

// ---------- Specimen I: 4-Column Calibrated Brass & Crystal Oversight Gauge (ZERO sphere!) ----------
// Represents the 4 models in code-oversight-bench (Qwen 7B, Haiku 4.5, Qwen 14B, Sonnet 5.5).
// Clicking evaluation arms in the drawer smoothly animates the 4 physical 3D columns in real time!
export function createSafetySpecimen(opts = {}) {
  const metalCol = opts.metalCol ?? 0xd4a657;
  const baseCol = opts.baseCol ?? 0x221510;
  const metal = new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.94, roughness: 0.28, envMapIntensity: 1.25 });
  const ebony = new THREE.MeshStandardMaterial({ color: baseCol, roughness: 0.52, metalness: 0.05 });
  const slateBack = new THREE.MeshStandardMaterial({ color: 0x151d36, roughness: 0.65, metalness: 0.12 });

  const g = new THREE.Group();

  // Beveled rectangular ebony & brass instrument base
  const plinth = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.085, 0.44, 3, 0.018), ebony);
  plinth.position.y = 0.0425;
  const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.79, 0.016, 0.47), metal);
  baseTrim.position.y = 0.018;
  baseTrim.castShadow = false;
  g.add(plinth, baseTrim);

  // Calibrated rectangular brass architectural frame (left/right pillars + top crown + back scale plate)
  const frameH = 0.80;
  const frameY0 = 0.085;
  const frameW = 0.66;
  [-frameW / 2, frameW / 2].forEach((x) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, frameH, 16), metal);
    pillar.position.set(x, frameY0 + frameH / 2, 0);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), metal);
    finial.position.set(x, frameY0 + frameH + 0.03, 0);
    g.add(pillar, finial);
  });
  const topBar = new THREE.Mesh(new RoundedBoxGeometry(frameW + 0.08, 0.036, 0.14, 2, 0.008), metal);
  topBar.position.set(0, frameY0 + frameH + 0.005, 0);
  g.add(topBar);

  // Recessed calibration scale backing plate with crisp engraved 0% / 25% / 50% / 75% / 100% brass ticks
  const backPlate = new THREE.Mesh(new THREE.BoxGeometry(frameW - 0.05, frameH - 0.06, 0.024), slateBack);
  backPlate.position.set(0, frameY0 + frameH / 2, -0.075);
  g.add(backPlate);

  const colMaxH = 0.66;
  const colBaseY = frameY0 + 0.045;
  [0.25, 0.5, 0.75, 1.0].forEach((frac) => {
    const wire = new THREE.Mesh(new THREE.BoxGeometry(frameW - 0.06, 0.006, 0.008), metal);
    wire.position.set(0, colBaseY + frac * colMaxH, -0.055);
    wire.castShadow = false;
    g.add(wire);
  });

  // 4 Glass tubes + 4 animated physical telemetry columns (Qwen 7B, Haiku 4.5, Qwen 14B, Sonnet 5.5)
  const xs = [-0.21, -0.07, 0.07, 0.21];
  const tubeMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.06, transparent: true, opacity: 0.18,
    envMapIntensity: 1.1, clearcoat: 1, side: THREE.FrontSide, depthWrite: false,
  });

  const barMeshes = [];
  const barCaps = [];
  const barMats = [];
  const targetFracs = [0.89, 0.80, 0.38, 0.08];
  const currentFracs = [0.89, 0.80, 0.38, 0.08];
  const initialCols = [0xe85d44, 0xee8a38, 0xdba53a, 0x3ec48f];

  xs.forEach((x, idx) => {
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.038, 24), metal);
    socket.position.set(x, frameY0 + 0.019, 0.02);
    g.add(socket);

    const bMat = new THREE.MeshStandardMaterial({
      color: initialCols[idx], emissive: initialCols[idx], emissiveIntensity: 0.24,
      roughness: 0.32, metalness: 0.15,
    });
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1, 24), bMat);
    bar.position.set(x, colBaseY, 0.02);
    bar.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.018, 24), metal);
    cap.position.set(x, colBaseY, 0.02);
    g.add(bar, cap);
    barMeshes.push(bar);
    barCaps.push(cap);
    barMats.push(bMat);

    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, colMaxH + 0.03, 28, 1, true), tubeMat);
    tube.position.set(x, colBaseY + (colMaxH + 0.03) / 2, 0.02);
    tube.castShadow = false;
    tube.renderOrder = 2;
    g.add(tube);
  });

  function applyHeights() {
    for (let i = 0; i < 4; i++) {
      const h = Math.max(0.028, currentFracs[i] * colMaxH);
      barMeshes[i].scale.y = h;
      barMeshes[i].position.y = colBaseY + h / 2;
      barCaps[i].position.y = colBaseY + h + 0.009;
    }
  }
  applyHeights();

  function setArmBars(rows) {
    const colMap = { bad: 0xe85d44, mid: 0xee9538, '': 0x3ec48f };
    rows.forEach(([, pct, , cls], i) => {
      if (i >= 4) return;
      targetFracs[i] = Math.max(0.02, Math.min(1, pct / 100));
      const hex = colMap[cls] ?? 0x3ec48f;
      barMats[i].color.setHex(hex);
      barMats[i].emissive.setHex(hex);
    });
  }

  function update(dt, instant = false) {
    const k = instant ? 1 : 1 - Math.exp(-dt * 7.5);
    let dirty = false;
    for (let i = 0; i < 4; i++) {
      const d = targetFracs[i] - currentFracs[i];
      if (Math.abs(d) > 0.0005) { currentFracs[i] += d * k; dirty = true; }
    }
    if (dirty) applyHeights();
  }

  // Slight angled presentation so the brass instrument reads with rich 3D depth
  g.rotation.y = 0.24;
  // Keep compatible API (.spin stub + .setArmBars + .update)
  return { group: cast(g), spin: { rotation: { y: 0 } }, setArmBars, setAnomalyRate: () => {}, update };
}

// ---------- Specimen II: 82-Vertex Cohn Spherical Code Polyhedron + Stealthy Brass Rings ----------
function sphericalPoints(n = 82) {
  const P = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), th = i * Math.PI * (3 - Math.sqrt(5));
    P.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r));
  }
  const F = P.map(() => new THREE.Vector3());
  const d = new THREE.Vector3();
  for (let it = 0; it < 260; it++) {
    for (const f of F) f.set(0, 0, 0);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      d.subVectors(P[i], P[j]);
      const l2 = d.lengthSq(), w = 1 / (l2 * Math.sqrt(l2));
      F[i].addScaledVector(d, w); F[j].addScaledVector(d, -w);
    }
    for (let i = 0; i < n; i++) P[i].addScaledVector(F[i], 0.6 / n).normalize();
  }
  return P;
}

export function createMathSpecimen(opts = {}) {
  const hullCol = opts.hullCol ?? 0xa6742e;
  const hullMetal = opts.hullMetal ?? 0.85;
  const metalCol = opts.metalCol ?? 0xd4a657;
  const baseCol = opts.baseCol ?? 0x221510;
  const pearlCol = opts.pearlCol ?? 0xf4ede1;

  const metal = new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.94, roughness: 0.28, envMapIntensity: 1.25 });
  const g = new THREE.Group();
  const R = 0.35;
  const pts = sphericalPoints().map((p) => p.multiplyScalar(R));
  const hull = new THREE.Mesh(new ConvexGeometry(pts), new THREE.MeshStandardMaterial({
    color: hullCol, metalness: hullMetal, roughness: 0.34, flatShading: true, envMapIntensity: 1.25,
  }));
  const pearlGeo = new THREE.SphereGeometry(0.017, 12, 8);
  const pearlMat = new THREE.MeshStandardMaterial({ color: pearlCol, roughness: 0.32, metalness: 0.05 });
  const pearls = new THREE.InstancedMesh(pearlGeo, pearlMat, pts.length);
  pearls.castShadow = false;
  const m = new THREE.Matrix4();
  pts.forEach((p, i) => { m.makeTranslation(p.x * 1.016, p.y * 1.016, p.z * 1.016); pearls.setMatrixAt(i, m); });

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(R * 1.22, 0.007, 10, 64), metal);
  ringA.rotation.set(1.15, 0.3, 0); ringA.castShadow = false;
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(R * 1.33, 0.0055, 10, 64), metal);
  ringB.rotation.set(-0.9, 0.7, 0.2); ringB.castShadow = false;

  const head = new THREE.Group();
  head.add(hull, pearls, ringA, ringB);
  head.position.y = 0.075 + 0.28 + R;
  head.rotation.set(0.32, 0.4, 0.08);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.3, 16), metal);
  rod.position.y = 0.075 + 0.15;
  g.add(makePlinthDisc(0.28, 0.075, baseCol, metalCol), rod, head);

  let spinVel = 0;
  function kick() {
    spinVel = Math.min(spinVel + 3.4, 7.0);
  }
  function update(dt, reduced = false) {
    if (reduced) return;
    head.rotation.y += dt * (0.13 + spinVel);
    ringA.rotation.z -= dt * (0.09 + spinVel * 0.65);
    ringB.rotation.x += dt * (0.07 + spinVel * 0.48);
    if (spinVel > 0.001) spinVel *= Math.exp(-dt * 2.1);
    else spinVel = 0;
  }
  return { group: cast(g), spin: head, kick, update };
}

// ---------- Specimen III: AZERTY Global 4-Pillar Matte PBT Mechanical Keycaps ----------
// Verified canonical mappings from AZERTY Global.json:
// É (E02 Caps+é), œ (D09 AltGr+o), « (B01 AltGr+w), { (C03 AltGr+d)
function keyTopTexture(glyph, sub, bg, fg, subCol) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 512);
  // Subtle machined keycap dish rim
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 14; ctx.strokeRect(18, 18, 476, 476);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 4; ctx.strokeRect(30, 30, 452, 452);

  ctx.fillStyle = fg;
  ctx.font = '600 250px "Besley", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, 256, 218);

  ctx.fillStyle = subCol;
  ctx.font = '600 54px "Martian Mono", monospace';
  ctx.fillText(sub, 256, 412);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function createAzertySpecimen(opts = {}) {
  const accentBg = opts.accentBg ?? '#c95632';
  const accentFg = opts.accentFg ?? '#fdf7ee';
  const darkBg = opts.darkBg ?? '#1d2a57';
  const darkFg = opts.darkFg ?? '#f7f0e2';
  const lightBg = opts.lightBg ?? '#e5dac4';
  const lightFg = opts.lightFg ?? '#192242';
  const baseCol = opts.baseCol ?? 0x221510;
  const metalCol = opts.metalCol ?? 0xd4a657;

  const g = new THREE.Group();
  const ebony = new THREE.MeshStandardMaterial({ color: baseCol, roughness: 0.55, metalness: 0.05 });
  const metal = new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.92, roughness: 0.3, envMapIntensity: 1.2 });

  const pad = new THREE.Group();
  pad.position.set(0, 0.05, 0);
  const tilt = 0.42;

  const plinth = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.13, 0.78, 4, 0.028), ebony);
  plinth.position.y = 0.085; plinth.rotation.x = tilt;
  // Recessed brass switch plate cleanly raised above plinth
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.018, 0.70), metal);
  bezel.position.set(0, 0.158, -0.032); bezel.rotation.x = tilt; bezel.castShadow = false;
  pad.add(plinth, bezel);

  // 4 canonical AZERTY Global keys: French accented cap, typographic ligature, French guillemet, dev home-row brace
  const keys = [
    { g: 'É', s: 'Caps+é',  x: -0.175, z: -0.155, bg: accentBg, fg: accentFg, sub: '#ffd9c7' },
    { g: 'œ', s: 'AltGr+o', x:  0.175, z: -0.155, bg: lightBg,  fg: '#121a36', sub: '#2f3854' },
    { g: '«', s: 'AltGr+w', x: -0.175, z:  0.165, bg: lightBg,  fg: '#121a36', sub: '#2f3854' },
    { g: '{', s: 'AltGr+d', x:  0.175, z:  0.165, bg: darkBg,   fg: darkFg,   sub: '#c8d2ea' },
  ];

  const keyGroup = new THREE.Group();
  keyGroup.position.set(0, 0.23, -0.062); keyGroup.rotation.x = tilt;
  const keyCaps = [];
  keys.forEach((k, idx) => {
    const sideMat = new THREE.MeshStandardMaterial({ color: k.bg, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.15 });
    const topMat = new THREE.MeshStandardMaterial({ map: keyTopTexture(k.g, k.s, k.bg, k.fg, k.sub), roughness: 0.92, metalness: 0.0, envMapIntensity: 0.12 });
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.13, 0.26), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    cap.position.set(k.x, 0, k.z);
    cap.userData.keyIndex = idx;
    cap.userData.keyInfo = { glyph: k.g, combo: k.s };
    keyGroup.add(cap);
    keyCaps.push({ mesh: cap, topMat, depth: 0, vel: 0, flash: 0, info: { glyph: k.g, combo: k.s } });
  });
  pad.add(keyGroup);
  pad.rotation.y = -0.18;

  g.add(pad);
  let lastIdx = -1;
  function pressKey(idx) {
    const i = typeof idx === 'number' && idx >= 0 && idx < keyCaps.length ? idx : (lastIdx + 1) % keyCaps.length;
    lastIdx = i;
    const item = keyCaps[i];
    item.depth = 0.056;
    item.vel = -0.18;
    item.flash = 1;
    return item.info;
  }
  function update(dt, reduced = false) {
    keyCaps.forEach((item) => {
      if (reduced) { item.depth = 0; item.vel = 0; item.flash = 0; item.mesh.position.y = 0; return; }
      if (item.depth > 0.0005 || Math.abs(item.vel) > 0.0005) {
        const spring = -item.depth * 140 - item.vel * 18;
        item.vel += spring * dt;
        item.depth = Math.max(0, item.depth + item.vel * dt);
        item.mesh.position.y = -item.depth;
      } else if (item.mesh.position.y !== 0) {
        item.mesh.position.y = 0;
      }
      if (item.flash > 0.001) {
        item.flash = Math.max(0, item.flash - dt * 3.5);
        item.topMat.emissive.setHex(0xffb47d);
        item.topMat.emissiveIntensity = item.flash * 0.28;
      } else if (item.topMat.emissiveIntensity !== 0) {
        item.topMat.emissiveIntensity = 0;
      }
    });
  }
  return { group: cast(g), spin: pad, pressKey, update };
}

// ---------- Seamless Single-Mesh Glass Cloche (LatheGeometry, FrontSide -> ZERO sorting flicker!) ----------
export function createGlassBell(radius = 0.56, height = 0.84, metalCol = 0xd4a657) {
  const g = new THREE.Group();
  const pts = [];
  pts.push(new THREE.Vector2(radius, 0.015));
  pts.push(new THREE.Vector2(radius, height));
  const steps = 20;
  for (let i = 1; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.002, Math.cos(a) * radius), height + Math.sin(a) * radius));
  }
  const glassGeo = new THREE.LatheGeometry(pts, 64);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4efe6, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.2,
    envMapIntensity: 1.7, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.FrontSide, depthWrite: false,
  });
  const shell = new THREE.Mesh(glassGeo, glassMat);
  shell.castShadow = false;
  shell.receiveShadow = false;
  shell.renderOrder = 4;

  // Fresnel edge: real glass reads by its bright silhouette, not its face. Grazing angles glow, the centre stays clear.
  const edgeMat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(0xfff1d6) }, uStrength: { value: 0.75 } },
    vertexShader: /* glsl */`
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uStrength;
      varying vec3 vN; varying vec3 vV;
      void main() {
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6);
        gl_FragColor = vec4(uColor, f * uStrength);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
  });
  const edge = new THREE.Mesh(glassGeo, edgeMat);
  edge.renderOrder = 5;
  edge.castShadow = false;
  shell.add(edge);

  const metal = new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.94, roughness: 0.25, envMapIntensity: 1.35 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.013, 12, 64), metal);
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.016; rim.castShadow = false;
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.042, 20, 14), metal);
  knob.position.y = height + radius + 0.028; knob.castShadow = false;

  g.add(shell, rim, knob);
  // t = 0 resting, 1 fully lifted: a lifted bell crosses the central medallion on screen, so its glass softens.
  g.userData.setLiftFade = (t) => {
    const k = 1 - 0.5 * Math.min(1, Math.max(0, t));
    glassMat.opacity = 0.2 * k;
    edgeMat.uniforms.uStrength.value = 0.75 * k;
  };
  return g;
}

// ---------- Specimen IV: AI & Benchmark Audits (Stacked Audit Papers + Brass Loupe) ----------
export function createAuditsSpecimen(opts = {}) {
  const metalCol = opts.metalCol ?? 0xd4a657;
  const baseCol = opts.baseCol ?? 0x221510;
  const metal = new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.94, roughness: 0.26, envMapIntensity: 1.3 });
  const paper = new THREE.MeshStandardMaterial({ color: 0xefe6d5, roughness: 0.88, metalness: 0.02 });
  const redInk = new THREE.MeshStandardMaterial({ color: 0xc94228, emissive: 0xc94228, emissiveIntensity: 0.25, roughness: 0.4 });
  const lensGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdff2ff, roughness: 0.04, transparent: true, opacity: 0.42, clearcoat: 1, metalness: 0.05,
  });

  const g = new THREE.Group();
  g.add(makePlinthDisc(0.38, 0.075, baseCol, metalCol));

  // Neat stepped stack of 5 parchment audit sheets with slight organic rotation
  const stack = new THREE.Group();
  stack.position.y = 0.075;
  for (let i = 0; i < 5; i++) {
    const sheet = new THREE.Mesh(new RoundedBoxGeometry(0.54, 0.032, 0.42, 2, 0.006), paper);
    sheet.position.set(0, 0.018 + i * 0.034, 0);
    sheet.rotation.y = (i % 2 === 0 ? 1 : -1) * (0.04 + i * 0.012);
    stack.add(sheet);
  }
  // Red verification stamp seal on top sheet
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.016, 24), redInk);
  seal.position.set(-0.14, 0.195, 0.09);
  stack.add(seal);
  g.add(stack);

  // Tilted brass magnifying loupe resting on top of the audit stack
  const loupe = new THREE.Group();
  loupe.position.set(0.08, 0.36, 0.02);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 16, 48), metal);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.018, 32), lensGlass);
  glass.rotation.x = Math.PI / 2;
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.26, 16), metal);
  handle.position.set(0.19, -0.19, 0);
  handle.rotation.z = Math.PI / 4;
  loupe.add(rim, glass, handle);
  loupe.rotation.set(-0.55, 0.35, -0.15);
  g.add(loupe);

  let bobVel = 0, bobPos = 0;
  function kick() { bobVel = 2.4; }
  function update(dt, reduced = false) {
    if (reduced) return;
    if (Math.abs(bobPos) > 0.0005 || Math.abs(bobVel) > 0.0005) {
      bobVel += (-bobPos * 60 - bobVel * 8) * dt;
      bobPos += bobVel * dt;
      loupe.position.y = 0.36 + bobPos * 0.06;
      loupe.rotation.z = -0.15 + bobPos * 0.14;
    }
  }
  return { group: cast(g), kick, update };
}

// ---------- Specimen V: Astronomy & Space Data (Illuminated Celestial Globe + Brass Meridian) ----------
function starGlobeTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  const grd = ctx.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, '#10214a'); grd.addColorStop(0.5, '#193572'); grd.addColorStop(1, '#0e1b3d');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, 512, 256);

  // Fine golden celestial grid lines
  ctx.strokeStyle = 'rgba(212, 166, 87, 0.28)'; ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke(); }
  for (let y = 32; y < 256; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }

  // Deterministic star field & constellation arcs
  let seed = 42;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const stars = [];
  for (let i = 0; i < 160; i++) {
    const sx = rand() * 512, sy = 16 + rand() * 224, sr = 0.7 + rand() * 1.9;
    stars.push([sx, sy]);
    ctx.fillStyle = sr > 2.0 ? '#ffe5a3' : '#dce8ff';
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255, 224, 150, 0.45)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 24; i++) {
    const a = stars[i * 3], b = stars[i * 3 + 1];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 95) {
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createAstronomySpecimen(opts = {}) {
  const metalCol = opts.metalCol ?? 0xd4a657;
  const baseCol = opts.baseCol ?? 0x221510;
  const metal = new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.94, roughness: 0.25, envMapIntensity: 1.3 });

  const g = new THREE.Group();
  g.add(makePlinthDisc(0.29, 0.075, baseCol, metalCol));

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.032, 0.22, 20), metal);
  stem.position.y = 0.075 + 0.11;
  g.add(stem);

  const cradle = new THREE.Group();
  cradle.position.y = 0.075 + 0.22 + 0.34;
  cradle.rotation.z = -0.34;

  const meridian = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.016, 12, 48, Math.PI * 1.15), metal);
  meridian.rotation.z = -Math.PI * 0.58;
  const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.78, 12), metal);
  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(0.31, 36, 28),
    new THREE.MeshStandardMaterial({ map: starGlobeTexture(), roughness: 0.38, metalness: 0.12, envMapIntensity: 0.9 })
  );
  const eqRing = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.008, 10, 64), metal);
  eqRing.rotation.x = Math.PI / 2;

  cradle.add(meridian, axis, globe, eqRing);
  g.add(cradle);

  let spinVel = 0;
  function kick() { spinVel = Math.min(spinVel + 3.2, 6.5); }
  function update(dt, reduced = false) {
    if (reduced) return;
    globe.rotation.y += dt * (0.18 + spinVel);
    if (spinVel > 0.001) spinVel *= Math.exp(-dt * 2.2);
    else spinVel = 0;
  }
  return { group: cast(g), kick, update };
}

// ---------- Specimen VI: Formal Proofs Lean 4 (Antique Brass Twin-Pan Balance Scale) ----------
export function createLeanSpecimen(opts = {}) {
  const metalCol = opts.metalCol ?? 0xd4a657;
  const baseCol = opts.baseCol ?? 0x221510;
  const metal = new THREE.MeshStandardMaterial({ color: metalCol, metalness: 0.95, roughness: 0.24, envMapIntensity: 1.35 });
  const weightMat = new THREE.MeshStandardMaterial({ color: 0xe8c476, metalness: 0.92, roughness: 0.28 });

  const g = new THREE.Group();
  g.add(makePlinthDisc(0.32, 0.075, baseCol, metalCol));

  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.036, 0.76, 20), metal);
  pillar.position.y = 0.075 + 0.38;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 12), metal);
  finial.position.y = 0.075 + 0.78;
  g.add(pillar, finial);

  const beamGroup = new THREE.Group();
  beamGroup.position.y = 0.075 + 0.72;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.026, 0.026), metal);
  beamGroup.add(beam);

  const pans = [];
  [-0.29, 0.29].forEach((x) => {
    const panGroup = new THREE.Group();
    panGroup.position.set(x, 0, 0);
    // 3 fine suspension rods
    for (let a = 0; a < 3; a++) {
      const ang = (a / 3) * Math.PI * 2;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.34, 8), metal);
      rod.position.set(Math.cos(ang) * 0.055, -0.17, Math.sin(ang) * 0.055);
      rod.rotation.z = Math.cos(ang) * 0.3;
      rod.rotation.x = -Math.sin(ang) * 0.3;
      panGroup.add(rod);
    }
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.085, 0.022, 28), metal);
    dish.position.y = -0.34;
    const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.08, 20), weightMat);
    weight.position.y = -0.29;
    panGroup.add(dish, weight);
    beamGroup.add(panGroup);
    pans.push(panGroup);
  });
  g.add(beamGroup);

  let tiltAngle = 0, tiltVel = 0;
  function kick() { tiltVel = 1.6; }
  function update(dt, reduced = false) {
    if (reduced) return;
    if (Math.abs(tiltAngle) > 0.0004 || Math.abs(tiltVel) > 0.0004) {
      tiltVel += (-tiltAngle * 28 - tiltVel * 3.2) * dt;
      tiltAngle += tiltVel * dt;
      beamGroup.rotation.z = tiltAngle;
      pans.forEach((p) => { p.rotation.z = -tiltAngle; });
    }
  }
  return { group: cast(g), kick, update };
}
