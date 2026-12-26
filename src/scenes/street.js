/** The 3D street (three.js, moved with GSAP). To change the shop names, edit SHOPS. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import gsap from 'gsap';
import { isSmall, reducedMotion } from '../lib/utils';

const C = {
  cobalt: '#2e2aeb', deep: '#1a16b0', night: '#0f0c6b', lilac: '#a9a7ff',
  pale: '#dcdbff', white: '#ffffff', sun: '#ffde56', amber: '#ffb92e', red: '#d9213a',
};

// w = width, h = height, wall / trim colours, stripes = awning colours
const SHOPS = [
  { name: 'Market',     w: 2.8, h: 3.5, wall: C.pale,  trim: C.deep,  stripes: [C.sun, C.white] },
  { name: 'Hotel',      w: 3.0, h: 4.3, wall: C.deep,  trim: C.lilac, stripes: [C.white, C.lilac] },
  { name: 'School',     w: 2.9, h: 3.3, wall: C.sun,   trim: C.deep,  stripes: [C.white, C.cobalt] },
  { name: 'Clinic',     w: 2.6, h: 3.9, wall: C.lilac, trim: C.night, stripes: [C.white, C.red] },
  { name: 'Restaurant', w: 3.4, h: 3.5, wall: C.white, trim: C.deep,  stripes: [C.sun, C.white] },
  { name: 'kmglobal',   w: 3.0, h: 3.7, wall: C.deep,  trim: C.lilac, stripes: [C.lilac, C.white], mark: true },
  { name: 'Shop',       w: 2.7, h: 3.3, wall: C.sun,   trim: C.night, stripes: [C.red, C.white] },
  { name: 'Office',     w: 3.1, h: 4.3, wall: C.pale,  trim: C.deep,  stripes: [C.white, C.cobalt] },
  { name: 'Pharmacy',   w: 2.8, h: 3.4, wall: C.lilac, trim: C.night, stripes: [C.sun, C.white] },
  { name: 'Factory',    w: 3.0, h: 3.9, wall: C.white, trim: C.deep,  stripes: [C.red, C.white] },
  { name: 'Salon',      w: 2.8, h: 3.3, wall: C.deep,  trim: C.lilac, stripes: [C.sun, C.white] },
];

const MARK = [
  [[127, 106], [207, 106], [207, 265], [286, 265], [286, 344], [127, 344]],
  [[226, 169], [385, 169], [385, 406], [305, 406], [305, 248], [226, 248]],
];

/** The logo mark as a solid object, `size` units tall and centred. */
function buildMark(size, color) {
  const k = size / 300, g = new THREE.Group();
  MARK.forEach((points) => {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2((x - 256) * k, (256 - y) * k)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: size * 0.2, bevelEnabled: false });
    geo.translate(0, 0, -size * 0.1);
    const m = new THREE.Mesh(geo, lam(color));
    m.castShadow = true; g.add(m);
  });
  return g;
}

function texture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const stripeTexture = ([a, b]) => texture(512, 32, (g, w, h) => {
  const n = 9, s = w / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * s, 0, s + 1, h); }
});

const shutterTexture = () => texture(16, 256, (g, w, h) => {
  g.fillStyle = '#8e8bf0'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#6a66dd';
  for (let y = 0; y < h; y += 20) g.fillRect(0, y, w, 6);
});

const signTexture = (text, w) => texture(Math.round(w * 200), 110, (g, W, H) => {
  g.fillStyle = C.night; g.fillRect(0, 0, W, H);
  g.fillStyle = C.sun;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = 78;
  do { g.font = `700 ${size}px "Figtree Variable", sans-serif`; size -= 2; } while (g.measureText(text).width > W * 0.88);
  g.fillText(text, W / 2, H / 2 + 5);
});

// what you see through the window once the shutter is up
const interiorTexture = (seed) => texture(320, 200, (g, w, h) => {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#fff3bd'); grad.addColorStop(1, '#ffcf3f');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(160,92,0,.42)';
  if (seed % 2) {
    [58, 108].forEach((y, r) => {
      g.fillRect(24, y, w - 48, 6);
      for (let i = 0; i < 9; i++) { const bh = 16 + ((i * 7 + seed * 5 + r * 3) % 4) * 6; g.fillRect(34 + i * 29, y - bh, 16, bh); }
    });
    g.fillRect(24, 156, w - 48, 44);
  } else {
    [70, 160, 250].forEach((x) => {
      g.fillRect(x - 1, 0, 3, 40); g.beginPath(); g.arc(x, 52, 17, Math.PI, 0); g.fill();
      g.fillRect(x - 30, 138, 60, 7); g.fillRect(x - 3, 138, 6, 62);
    });
  }
});

const glowTexture = () => texture(128, 128, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(255,222,86,.95)'); r.addColorStop(1, 'rgba(255,222,86,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, w);
});

const lam = (color, map) => new THREE.MeshLambertMaterial({ color, map: map || null });

function box(parent, w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}

function buildShop(spec, i, shared, reduced) {
  const { w, h } = spec, D = 2.4;
  const g = new THREE.Group();
  const wall = lam(spec.wall), trim = lam(spec.trim);

  box(g, w, h, D, wall, 0, h / 2, -D / 2);
  box(g, w + 0.12, 0.16, D + 0.12, trim, 0, h + 0.08, -D / 2);       // parapet
  box(g, w + 0.02, 0.18, 0.08, trim, 0, 0.09, 0.03);                 // plinth
  if (spec.mark) {
    const mark = buildMark(1.1, C.sun);
    mark.position.set(0, h + 0.74, -0.6);
    mark.name = 'mark';
    mark.traverse((o) => { if (o.material) { o.material.emissive.set(C.sun); o.material.emissiveIntensity = 0; } }); g.add(mark);
  } else if (i % 3 === 0) box(g, 0.7, 0.45, 0.6, trim, w * 0.22, h + 0.38, -D * 0.6);
  else if (i % 3 === 1) {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.6, 20), lam(spec.wall === C.sun ? C.white : C.sun));
    tank.position.set(-w * 0.25, h + 0.46, -D * 0.6); tank.castShadow = true; g.add(tank);
  }

  // shopfront: frame, lit interior, shutter
  const fw = w * 0.8, fh = 1.42, fy = 0.18;
  box(g, fw + 0.14, fh + 0.1, 0.06, trim, 0, fy + fh / 2, 0.02);
  const inside = new THREE.MeshBasicMaterial({ map: interiorTexture(i) });
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), inside);
  pane.position.set(0, fy + fh / 2, 0.056); g.add(pane);
  box(g, 0.06, fh, 0.05, trim, fw * 0.16, fy + fh / 2, 0.07);        // door post

  const shutterGeo = new THREE.BoxGeometry(fw, fh, 0.05);
  shutterGeo.translate(0, -fh / 2, 0);
  const shutter = new THREE.Mesh(shutterGeo, lam('#ffffff', shared.shutter));
  shutter.position.set(0, fy + fh, 0.11); g.add(shutter);

  // awning, hinged at the wall
  const hinge = new THREE.Group();
  hinge.position.set(0, fy + fh + 0.3, 0.17);
  const cloth = lam('#ffffff', stripeTexture(spec.stripes));
  const awGeo = new THREE.BoxGeometry(fw + 0.3, 0.05, 0.95);
  awGeo.translate(0, 0, 0.475);
  const awning = new THREE.Mesh(awGeo, cloth);
  awning.castShadow = true; hinge.add(awning); g.add(hinge);

  // sign
  const sw = Math.min(w * 0.86, 2.9);
  const sign = new THREE.MeshBasicMaterial({ map: signTexture(spec.name, sw) });
  const board = box(g, sw, 0.5, 0.1, trim, 0, fy + fh + 0.68, 0.08);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(sw - 0.06, 0.46), sign);
  face.position.set(0, board.position.y, 0.14); g.add(face);

  // upper windows
  const lights = new THREE.MeshBasicMaterial();
  const cols = Math.max(2, Math.round(w / 1.05));
  for (let y = 3.02; y < h - 0.35; y += 0.92) {
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * (w * 0.84 / cols);
      box(g, 0.5, 0.64, 0.05, trim, x, y, 0.02).castShadow = false;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.54), lights);
      p.position.set(x, y, 0.05); g.add(p);
    }
  }

  // light spilling on the pavement
  const glow = new THREE.MeshBasicMaterial({ map: shared.glow, transparent: true, depthWrite: false });
  const spill = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.15, 2.1), glow);
  spill.rotation.x = -Math.PI / 2; spill.position.set(0, 0.052, 0.75); g.add(spill);

  const off = { inside: new THREE.Color('#3b36a8'), sign: new THREE.Color('#5a57a8'), lights: new THREE.Color('#5d59d6') };
  const on = { inside: new THREE.Color('#ffffff'), sign: new THREE.Color('#ffffff'), lights: new THREE.Color('#ffe88a') };
  const state = { shutter: 0, sign: 0, lights: 0 };

  const apply = () => {
    shutter.scale.y = 1 - 0.94 * state.shutter;
    inside.color.lerpColors(off.inside, on.inside, state.shutter);
    glow.opacity = 0.75 * state.shutter;
    sign.color.lerpColors(off.sign, on.sign, state.sign);
    hinge.rotation.x = 1.45 - 0.98 * state.sign;
    lights.color.lerpColors(off.lights, on.lights, state.lights);
  };
  apply();

  const shop = { group: g, state, apply, open: false };
  shop.set = (to, delay = 0) => {
    if (reduced) { Object.assign(state, to); apply(); return; }
    if ('lights' in to) gsap.to(state, { lights: to.lights, duration: 0.25, delay, onUpdate: apply, overwrite: 'auto' });
    if ('shutter' in to) gsap.to(state, { shutter: to.shutter, duration: 1.1, delay: delay + 0.1, ease: 'power3.inOut', onUpdate: apply, overwrite: 'auto' });
    if ('sign' in to) gsap.to(state, { sign: to.sign, duration: 0.9, delay: delay + 0.35, ease: to.sign ? 'back.out(1.6)' : 'power2.in', onUpdate: apply, overwrite: 'auto' });
  };
  shop.toggle = (openIt, delay) => {
    shop.open = openIt;
    const v = openIt ? 1 : 0;
    shop.set({ shutter: v, sign: v, lights: v }, delay);
  };
  g.traverse((o) => { o.userData.shop = shop; });
  return shop;
}

function buildVan() {
  const g = new THREE.Group();
  const body = lam(C.sun), dark = lam(C.night);
  const cargo = new THREE.Mesh(new RoundedBoxGeometry(1.7, 1.15, 0.95, 3, 0.08), body);
  cargo.position.set(-0.3, 0.86, 0); g.add(cargo);
  const cab = new THREE.Mesh(new RoundedBoxGeometry(0.85, 0.82, 0.93, 3, 0.1), body);
  cab.position.set(0.82, 0.69, 0); g.add(cab);
  box(g, 0.42, 0.32, 0.95, dark, 0.98, 0.86, 0);
  const logo = buildMark(0.7, C.cobalt);
  logo.scale.z = 0.2; logo.position.set(-0.3, 0.88, 0.48); g.add(logo);
  [-0.75, 0.8].forEach((x) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1.0, 20), dark);
    wheel.rotation.x = Math.PI / 2; wheel.position.set(x, 0.25, 0); g.add(wheel);
  });
  g.traverse((o) => { o.castShadow = true; });
  return g;
}

function buildPerson(color, skin) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 4, 12), lam(color));
  body.position.y = 0.36;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), lam(skin));
  head.position.y = 0.86;
  g.add(body, head);
  g.traverse((o) => { o.castShadow = true; });
  return g;
}

/**
 * mode 'street': the home page, a row of shops that open for business.
 * mode 'single': Why us, one shop driven by setState(0-3).
 */
export async function createStreet(el, mode) {
  const reduced = reducedMotion();
  const small = isSmall();
  const listeners = new AbortController();
  const { signal } = listeners;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) { return null; } // no WebGL: the still image stays

  try { await document.fonts.load('700 40px "Figtree Variable"'); } catch (e) { /* falls back to sans-serif */ }

  const single = mode === 'single';
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.shadowMap.enabled = true;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  el.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(16, 1, 1, 200);
  const skyLight = new THREE.HemisphereLight('#ffffff', '#b9b6ff', 2.5);
  scene.add(skyLight);
  const sunLight = new THREE.DirectionalLight('#fffaf0', 1.75);
  sunLight.position.set(-9, 13, 12);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(small ? 1024 : 2048, small ? 512 : 1024);
  Object.assign(sunLight.shadow.camera, { left: small ? -14 : -19, right: small ? 14 : 19, top: 9, bottom: -9, near: 1, far: 50 });
  sunLight.shadow.bias = -0.0006;
  sunLight.shadow.normalBias = 0.03;
  scene.add(sunLight);

  const shared = { shutter: shutterTexture(), glow: glowTexture() };
  const specs = single ? [{ ...SHOPS[4], name: 'Your business', h: 4.1, stripes: [C.sun, C.white] }] : small && innerHeight > innerWidth ? SHOPS.slice(1, 10) : SHOPS;
  const gap = 0.14;
  const total = specs.reduce((s, x) => s + x.w + gap, -gap);
  // centre the row on the restaurant, office and shop
  let x = -total / 2;
  const shops = specs.map((spec, i) => {
    const shop = buildShop(spec, i + (single ? 4 : 0), shared, reduced);
    shop.group.position.x = x + spec.w / 2;
    x += spec.w + gap;
    scene.add(shop.group);
    return shop;
  });

  if (single) {
    box(scene, 6.2, 0.3, 5.4, lam(C.lilac), 0, -0.1, -0.5);
  } else {
    box(scene, 120, 0.3, 5, lam(C.lilac), 0, -0.1, -0.7);            // pavement
    box(scene, 120, 0.1, 40, lam(C.deep), 0, -0.2, 21.6);            // road
    const dash = lam(C.lilac);
    for (let d = -30; d <= 30; d += 2.4) box(scene, 1.1, 0.02, 0.1, dash, d, -0.13, 4.1).castShadow = false;
  }

  const mark = scene.getObjectByName('mark');
  // the network: a glowing line hops from the kmglobal roof to every other roof, carrying light
  const hub = specs.findIndex((s) => s.mark);
  const hops = [];
  if (!single) {
    const roof = (k) => new THREE.Vector3(shops[k].group.position.x + (k === hub ? 0 : 0.35), specs[k].h + 0.26, 0.02);
    const line = new THREE.MeshBasicMaterial({ color: C.sun });
    const spark = new THREE.MeshBasicMaterial({ color: C.white });
    const link = (from, to, order) => {
      const a = roof(from), b = roof(to);
      const top = new THREE.Vector3((a.x + b.x) / 2, Math.max(a.y, b.y) + 0.85, 0.02);
      const curve = new THREE.QuadraticBezierCurve3(a, top, b);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.035, 6), line);
      tube.geometry.setDrawRange(0, 0);
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), spark);
      pulse.visible = false;
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), line);
      node.position.copy(b); node.scale.setScalar(0.001);
      scene.add(tube, pulse, node);
      const hop = { curve, pulse, node, order, to, on: 0, draw: { v: 0 } };
      hop.apply = () => tube.geometry.setDrawRange(0, Math.floor(hop.draw.v * 40) * 36);
      hops.push(hop);
    };
    for (let k = hub; k < specs.length - 1; k++) link(k, k + 1, k - hub);
    for (let k = hub; k > 0; k--) link(k, k - 1, hub - k);
  }

  const van = buildVan();
  const people = [];
  if (!single) {
    van.position.set(-6.2, -0.15, 2.9); scene.add(van);
    [[C.sun, '#7a4a2b'], [C.white, '#5a3420'], [C.night, '#c98d62'], [C.red, '#4a2a1a'], [C.white, '#8d5a38'], [C.sun, '#e0ad86'], [C.night, '#6b3f26']]
      .forEach(([col, skin], i) => {
        const p = buildPerson(col, skin);
        p.position.set(-15 + i * 4.7, 0.05, 1.1 + (i % 3) * 0.2);
        p.userData.v = (i % 2 ? -1 : 1) * (0.34 + (i % 3) * 0.09);
        scene.add(p); people.push(p);
      });
  }

  // three arcs above the roof: "the Wi-Fi works"
  const arcs = [];
  if (single) {
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(0.22 + i * 0.24, 0.05, 10, 32, Math.PI / 2), new THREE.MeshBasicMaterial({ color: C.sun }));
      m.rotation.z = Math.PI / 4; m.position.set(0.9, 4.5, -0.5); m.scale.setScalar(0.001);
      scene.add(m); arcs.push(m);
    }
  }

  const view = { az: single ? 0.5 : -0.16, el: single ? 0.24 : 0.17, zoom: 1, x: 0, pan: 0 };
  const eased = { px: 0, py: 0 }, pointer = { x: 0, y: 0 };
  let W = 0, H = 0;

  const place = () => {
    const span = single ? Math.max(7.4, 8.4 * H / W) : 6.3;            // world units, top to bottom
    const dist = span / 2 / Math.tan(THREE.MathUtils.degToRad(8)) / view.zoom;
    const az = view.az + eased.px * 0.07, e = view.el + eased.py * 0.03;
    const ty = single ? 2.3 : 2.05;
    const x = view.x + view.pan;
    camera.position.set(x + Math.sin(az) * Math.cos(e) * dist, ty + Math.sin(e) * dist, Math.cos(az) * Math.cos(e) * dist);
    camera.lookAt(x, ty, 0);
  };
  const render = () => { place(); renderer.render(scene, camera); };

  const resize = () => {
    W = el.clientWidth; H = el.clientHeight;
    if (!W || !H) return;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    render();
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(el);
  resize();

  let visible = true, last = 0;
  const born = performance.now() + 4500;
  const frame = (t) => {
    if (small && t - last < 30) return; // 30 frames a second is plenty on a phone, and kinder to the battery
    const dt = Math.min((t - last) / 1000, 0.05); last = t;
    eased.px += (pointer.x - eased.px) * 0.05; eased.py += (pointer.y - eased.py) * 0.05;
    if (mark) mark.rotation.y = Math.sin(t / 1600) * 0.55;
    hops.forEach((hop) => {
      if (!hop.on) return;
      // pulses leave the office and pass from roof to roof
      const p = (t / 1000 * 0.75 - hop.order) % 4;
      hop.pulse.visible = p >= 0 && p <= 1;
      if (hop.pulse.visible) hop.curve.getPoint(p, hop.pulse.position);
    });
    if (!single && small) view.pan = t < born ? 0 : Math.sin((t - born) / 5200) * 4.6; // phones see a few buildings at a time, so stroll past the rest
    if (!single) {
      van.position.x += dt * 1.5; if (van.position.x > 22) van.position.x = -22;
      people.forEach((p, i) => {
        p.position.x += p.userData.v * dt;
        if (Math.abs(p.position.x) > 17) p.position.x = -Math.sign(p.position.x) * 17;
        p.position.y = 0.05 + Math.abs(Math.sin(t / 190 + i)) * 0.045;
      });
    }
    render();
  };
  const run = () => renderer.setAnimationLoop(visible && !document.hidden && !reduced ? frame : null);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  seen.observe(el);
  document.addEventListener('visibilitychange', run, { signal });

  if (!reduced) addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1;
  }, { passive: true, signal });

  // click a shop to open or close it
  if (!single) {
    const ray = new THREE.Raycaster(), v = new THREE.Vector2();
    const pick = (e) => {
      const r = canvas.getBoundingClientRect();
      v.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(v, camera);
      return ray.intersectObjects(shops.map((s) => s.group), true)[0]?.object.userData.shop;
    };
    canvas.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') canvas.style.cursor = pick(e) ? 'pointer' : ''; });
    canvas.addEventListener('click', (e) => { const s = pick(e); if (s) { s.toggle(!s.open); if (reduced) render(); } });
  }

  el.classList.add('is-live');

  const api = {
    view, render, canvas,
    /** The office opens, then switches on its neighbours one after another along the network. */
    openAll() {
      const finish = () => hops.forEach((h) => { h.draw.v = 1; h.apply(); h.node.scale.setScalar(1); });
      if (reduced) { shops.forEach((s) => s.toggle(true)); finish(); render(); return; }
      shops[hub].toggle(true, 0.5);
      hops.forEach((h) => {
        const at = 1.5 + h.order * 0.55;
        gsap.to(h.draw, { v: 1, duration: 0.55, delay: at, ease: 'none', onUpdate: h.apply });
        gsap.to(h.node.scale, { x: 1, y: 1, z: 1, duration: 0.4, delay: at + 0.5, ease: 'back.out(3)', onStart: () => { h.on = 1; } });
        shops[h.to].toggle(true, at + 0.45);
      });
    },
    setNight(on) {
      // the logo on the roof lights up at night
      mark?.traverse((o) => { if (o.material) gsap.to(o.material, { emissiveIntensity: on ? 0.5 : 0, duration: 0.9, overwrite: true }); });
      gsap.to(skyLight, { intensity: on ? 1.7 : 2.5, duration: 0.9, overwrite: true });
      gsap.to(skyLight.color, { ...new THREE.Color(on ? '#d9ccff' : '#ffffff'), duration: 0.9, overwrite: true });
      gsap.to(sunLight, { intensity: on ? 0.45 : 1.75, duration: 0.9, overwrite: true });
    },
    destroy() {
      listeners.abort(); sizes.disconnect(); seen.disconnect();
      renderer.setAnimationLoop(null);
      shops.forEach((s) => gsap.killTweensOf(s.state));
      hops.forEach((h) => gsap.killTweensOf([h.draw, h.node.scale]));
      arcs.forEach((a) => gsap.killTweensOf(a.scale));
      gsap.killTweensOf([skyLight, skyLight.color, sunLight]);
      scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
      renderer.dispose(); renderer.forceContextLoss();
      canvas.remove(); el.classList.remove('is-live');
    },
    // Why us: 0 closed, 1 open, 2 + sign and awning, 3 + lights and Wi-Fi
    setState(n) {
      shops[0].set({ shutter: n >= 1 ? 1 : 0, sign: n >= 2 ? 1 : 0, lights: n >= 3 ? 1 : 0 });
      arcs.forEach((a, i) => {
        const s = n >= 3 ? 1 : 0.001;
        if (reduced) a.scale.setScalar(s);
        else gsap.to(a.scale, { x: s, y: s, z: s, duration: 0.5, delay: n >= 3 ? 0.2 + i * 0.12 : 0, ease: 'back.out(2)', overwrite: true });
      });
      if (reduced) render();
    },
  };
  return api;
}
