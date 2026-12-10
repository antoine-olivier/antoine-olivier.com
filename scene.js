// Concept 2 — 3/4 Overhead Circular Walnut & Brass Turntable with 6 Concrete 3D Bell Jars.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createSafetySpecimen,
  createAuditsSpecimen,
  createAstronomySpecimen,
  createLeanSpecimen,
  createMathSpecimen,
  createAzertySpecimen,
  createGlassBell,
} from './specimens.js';

function makeMedallionTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const grd = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
  grd.addColorStop(0, '#dfc07c');
  grd.addColorStop(0.75, '#c59d4e');
  grd.addColorStop(1, '#8c6928');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(35, 22, 8, 0.45)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(256, 256, 232, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(256, 256, 214, 0, Math.PI * 2); ctx.stroke();

  ctx.fillStyle = '#2b1b0a';
  ctx.font = '600 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Antoine Olivier', 256, 256);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function initCircularTable({ canvas, jars, initialIdx = 0, onSelectJar }) {
  const params = new URLSearchParams(location.search);
  const shot = params.has('shot');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('static') || shot;
  let framesLeft = Infinity;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x0d1326, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0d1326, 14, 34);
  const camera = new THREE.PerspectiveCamera(31, window.innerWidth / window.innerHeight, 0.1, 80);
  // Dramatic 3/4 overhead framing (~48 deg looking down) with generous breathing room around all 6 bell jars.
  // layoutCamera() (called from resize) re-centres the table in the area left of the right side panel and below the top bar.
  const CAM_TARGET = new THREE.Vector3(0, -0.45, 0.2);
  const CAM_BASE = new THREE.Vector3(0, 8.2, 9.5);
  const TOPBAR_H = 58;
  function layoutCamera() {
    const w = window.innerWidth, h = window.innerHeight;
    const panel = document.getElementById('side-panel');
    const panelW = panel && getComputedStyle(panel).display !== 'none' ? panel.getBoundingClientRect().width : 0;
    // At k = 1 the table spans ~81 % of the full width; back the camera off when the free area is narrower than that.
    const k = Math.max(1, (0.81 * w) / Math.max(1, w - panelW));
    camera.position.copy(CAM_TARGET).addScaledVector(CAM_BASE.clone().sub(CAM_TARGET), k);
    camera.lookAt(CAM_TARGET);
    camera.setViewOffset(w, h, panelW / 2, -TOPBAR_H / 2, w, h);
  }
  layoutCamera();

  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  function loadWood(name, srgb) {
    const t = loader.load(`./assets/tex/dark_wood_${name}.jpg`);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.5, 2.5); t.anisotropy = maxAniso;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const walnutMat = new THREE.MeshStandardMaterial({
    color: 0x8d634b, map: loadWood('diff', true), normalMap: loadWood('nor_gl', false),
    roughnessMap: loadWood('rough', false), roughness: 0.72, metalness: 0.06, envMapIntensity: 0.95,
  });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a657, metalness: 0.92, roughness: 0.26, envMapIntensity: 1.35 });
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x0b1020, roughness: 0.88, metalness: 0.04 });

  // Architectural gallery floor with subtle inlaid brass ring
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.y = -2.2; floor.receiveShadow = true;
  const floorRing = new THREE.Mesh(new THREE.RingGeometry(4.45, 4.49, 96), brassMat);
  floorRing.rotation.x = -Math.PI / 2; floorRing.position.y = -2.19;
  scene.add(floor, floorRing);

  // Rotating Circular Walnut & Brass Museum Table
  const turntable = new THREE.Group();
  scene.add(turntable);

  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(3.55, 3.62, 0.22, 84), walnutMat);
  tableTop.position.y = -0.11; tableTop.receiveShadow = true; tableTop.castShadow = true;
  const tableRim = new THREE.Mesh(new THREE.TorusGeometry(3.56, 0.032, 16, 96), brassMat);
  tableRim.rotation.x = Math.PI / 2; tableRim.position.y = -0.02;
  const innerInlay = new THREE.Mesh(new THREE.RingGeometry(3.26, 3.29, 96), brassMat);
  innerInlay.rotation.x = -Math.PI / 2; innerInlay.position.y = 0.004;
  const pedColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 2.0, 48), walnutMat);
  pedColumn.position.y = -1.2;

  // Central Engraved Brass Medallion ("Antoine Olivier")
  const medRim = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.022, 14, 64), brassMat);
  medRim.rotation.x = Math.PI / 2; medRim.position.y = 0.012;
  const medallion = new THREE.Mesh(
    new THREE.CylinderGeometry(0.90, 0.90, 0.022, 64),
    new THREE.MeshStandardMaterial({ map: makeMedallionTexture(), metalness: 0.78, roughness: 0.32, envMapIntensity: 1.15 })
  );
  medallion.position.y = 0.011;
  turntable.add(tableTop, tableRim, innerInlay, pedColumn, medRim, medallion);

  // 6 Concrete 3D Specimens arranged in a 60-degree clock dial (index 0 starts at 6 o'clock = angle 0)
  const factories = {
    'ai-safety': () => createSafetySpecimen({ metalCol: 0xd9a959, baseCol: 0x201510 }),
    'audits': () => createAuditsSpecimen({ metalCol: 0xd9a959, baseCol: 0x201510 }),
    'astronomy': () => createAstronomySpecimen({ metalCol: 0xd9a959, baseCol: 0x201510 }),
    'lean-proofs': () => createLeanSpecimen({ metalCol: 0xd9a959, baseCol: 0x201510 }),
    'math-tables': () => createMathSpecimen({ hullCol: 0xa6742e, metalCol: 0xd9a959, baseCol: 0x201510 }),
    'software-tools': () => createAzertySpecimen({ accentBg: '#a43a1c', accentFg: '#fff8ef', darkBg: '#152046', lightBg: '#cbbda5', baseCol: 0x201510, metalCol: 0xd9a959 }),
  };

  const R = 2.28;
  const FRONT_LIFT = 0.82; // bell bottom clears the tallest specimen
  const HOVER_LIFT = 0.22;
  const jarNodes = [];
  const pickables = [];

  jars.forEach((jar, idx) => {
    const angle = (idx / jars.length) * Math.PI * 2; // 0 = front (+Z)
    const x = Math.sin(angle) * R;
    const z = Math.cos(angle) * R;

    const holder = new THREE.Group();
    holder.position.set(x, 0, z);
    // Face outward toward viewer when rotated to front
    holder.rotation.y = angle;

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.14, 48), walnutMat);
    plinth.position.y = 0.07; plinth.castShadow = true; plinth.receiveShadow = true;
    const plinthRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.015, 12, 56), brassMat);
    plinthRing.rotation.x = Math.PI / 2; plinthRing.position.y = 0.12;
    holder.add(plinth, plinthRing);

    const spec = factories[jar.id]();
    spec.group.position.y = 0.145;
    spec.group.scale.setScalar(0.94);
    spec.group.traverse((o) => { o.userData.jarIdx = idx; });
    holder.add(spec.group);

    const bellH = jar.id === 'software-tools' ? 0.62 : 0.80;
    const bell = createGlassBell(0.55, bellH, 0xd4a657);
    bell.position.y = 0.145;
    bell.traverse((o) => { o.userData.jarIdx = idx; });
    holder.add(bell);

    turntable.add(holder);
    pickables.push(spec.group, bell);
    jarNodes.push({ idx, angle, holder, spec, bell, baseY: 0.145, lift: 0 });
  });

  // Warm Museum Lighting + Front Active Spotlight (always illuminates the 6 o'clock active bell jar!)
  scene.add(new THREE.HemisphereLight(0x6478c9, 0x0b0f1e, 1.3));
  const keyLight = new THREE.DirectionalLight(0xffdcb0, 2.2);
  keyLight.position.set(-5.5, 9.5, 6.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2; keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -5.5; keyLight.shadow.camera.right = 5.5;
  keyLight.shadow.camera.top = 5.5; keyLight.shadow.camera.bottom = -5.5;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const frontSpot = new THREE.SpotLight(0xffe1b0, 48, 16, 0.42, 0.72, 1.35);
  frontSpot.position.set(0, 5.2, 4.4);
  frontSpot.target.position.set(0, 0.45, R);
  scene.add(frontSpot, frontSpot.target);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envReady = new HDRLoader().loadAsync('./assets/hdr/museum_of_ethnography.hdr').then((hdr) => {
    scene.environment = pmrem.fromEquirectangular(hdr).texture;
    scene.environmentIntensity = 0.42;
    hdr.dispose();
  }).catch(() => {
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.36;
  });

  // Shortest-angle damped turntable rotation
  let activeIdx = initialIdx;
  let targetRotY = -jarNodes[initialIdx].angle;
  let currentRotY = targetRotY;
  let hoverIdx = -1;

  function focusJar(idx) {
    activeIdx = idx;
    const desired = -jarNodes[idx].angle;
    let delta = desired - targetRotY;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    targetRotY += delta;
  }

  // Click + Drag-to-spin interaction
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const drag = { active: false, moved: false, startX: 0, lastX: 0 };
  let justDragged = false;

  function pickJar(e) {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, true)[0];
    return hit && typeof hit.object.userData.jarIdx === 'number' ? hit.object.userData.jarIdx : -1;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag.active = true; drag.moved = false;
    drag.startX = drag.lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (drag.active) {
      const dx = e.clientX - drag.lastX;
      drag.lastX = e.clientX;
      if (!drag.moved && Math.abs(e.clientX - drag.startX) > 6) {
        drag.moved = true; canvas.classList.add('is-dragging');
      }
      if (drag.moved) targetRotY += dx * 0.008;
      return;
    }
    hoverIdx = pickJar(e);
    canvas.style.cursor = hoverIdx >= 0 ? 'pointer' : 'grab';
  });

  function endDrag(e) {
    if (!drag.active) return;
    if (drag.moved) {
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 60);
      // Snap to nearest bell jar facing 6 o'clock
      const norm = ((-targetRotY % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const nearest = Math.round((norm / (Math.PI * 2)) * jars.length) % jars.length;
      focusJar(nearest);
      if (onSelectJar) onSelectJar(nearest);
    }
    drag.active = false; drag.moved = false;
    canvas.classList.remove('is-dragging');
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener('click', (e) => {
    if (justDragged) return;
    const hitIdx = pickJar(e);
    if (hitIdx < 0) return;
    if (hitIdx !== activeIdx) {
      focusJar(hitIdx);
      if (onSelectJar) onSelectJar(hitIdx);
    } else if (jarNodes[hitIdx].spec.kick) {
      jarNodes[hitIdx].spec.kick();
    } else if (jarNodes[hitIdx].spec.pressKey) {
      jarNodes[hitIdx].spec.pressKey();
    }
  });

  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    layoutCamera(); // also updates the projection matrix (setViewOffset)
    renderer.render(scene, camera);
  }
  window.addEventListener('resize', resize);
  resize();
  renderer.render(scene, camera);

  const clock = new THREE.Clock();
  function loop() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const k = reduced ? 1 : 1 - Math.exp(-dt * 6.0);

    currentRotY += (targetRotY - currentRotY) * k;
    turntable.rotation.y = currentRotY;
    // Keep engraved central medallion horizontal & readable facing the visitor!
    medallion.rotation.y = -currentRotY + Math.PI / 2;

    jarNodes.forEach((n) => {
      n.spec.update(dt, reduced);
      const isFront = n.idx === activeIdx;
      const isHover = n.idx === hoverIdx && !isFront && !drag.active && !reduced;
      // Front bell clears its specimen entirely (bell bottom above the object's top); hover gives a visible hint.
      const goalLift = isFront ? FRONT_LIFT : (isHover ? HOVER_LIFT : 0);
      n.lift += (goalLift - n.lift) * k;
      n.bell.position.y = n.baseY + n.lift;
      n.bell.userData.setLiftFade?.(n.lift / FRONT_LIFT);
    });

    renderer.render(scene, camera);
    if (--framesLeft > 0) requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
  Promise.allSettled([envReady, document.fonts.ready]).then(() => {
    window.__sceneReady = true;
    if (shot) framesLeft = 24;
  });

  return { focusJar };
}
