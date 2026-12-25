/* Shared 3D kit for every three.js scene on the site (owner, 19 Dec 2026): one van, one shop, one tree,
   one cloud, one set of clay materials, so a prop improved once is improved everywhere.
   three.js itself is the single vendored file in lib/vendor/three (from the shared dot-deps install). */

export type T3 = any; // three.js namespace, loosely typed on purpose

let threePromise: Promise<T3> | null = null;
/** Load three.js once per page, with one retry for a flaky network or a dev-server rebuild. */
export function loadThree(): Promise<T3> {
  const load = () => import("@/lib/vendor/three/three.module.min.js");
  threePromise ??= load().catch(() => new Promise((r) => setTimeout(r, 800)).then(load));
  threePromise.catch(() => { threePromise = null; });
  return threePromise;
}

let addonsPromise: Promise<T3> | null = null;
/** Post-processing and studio lighting add-ons (copied from the shared install into lib/vendor/three/addons). */
export function loadAddons(): Promise<T3> {
  addonsPromise ??= Promise.all([
    import("@/lib/vendor/three/addons/postprocessing/EffectComposer.js"),
    import("@/lib/vendor/three/addons/postprocessing/RenderPass.js"),
    import("@/lib/vendor/three/addons/postprocessing/GTAOPass.js"),
    import("@/lib/vendor/three/addons/postprocessing/OutputPass.js"),
    import("@/lib/vendor/three/addons/environments/RoomEnvironment.js"),
  ]).then(([ec, rp, gt, op, re]) => ({ ...ec, ...rp, ...gt, ...op, ...re }));
  addonsPromise.catch(() => { addonsPromise = null; });
  return addonsPromise;
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const easeOut = (u: number) => 1 - (1 - u) * (1 - u);
export const easeOutBack = (u: number) => { const c = 1.6; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
export const easeInOut = (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);

export function createKit(THREE: T3) {
  // Fine satin grain in the roughness, so clay surfaces catch light like real material instead of flat plastic.
  const grainCanvas = document.createElement("canvas");
  grainCanvas.width = grainCanvas.height = 256;
  const gctx = grainCanvas.getContext("2d")!;
  const img = gctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) { const v = 150 + Math.random() * 70; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  gctx.putImageData(img, 0, 0);
  const grain = new THREE.CanvasTexture(grainCanvas);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.repeat.set(3, 3);
  const clay = (color: number | string, o: Record<string, unknown> = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, roughnessMap: grain, clearcoat: 0.5, clearcoatRoughness: 0.28, sheen: 0.25, sheenRoughness: 0.6, sheenColor: 0xffffff, ...o });
  const matte = (color: number | string) => new THREE.MeshStandardMaterial({ color, roughness: 0.92 });
  const add = (m: T3, parent: T3, shadow = true) => {
    m.castShadow = shadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const ball = new THREE.SphereGeometry(1, 56, 36);

  /** A soft-edged box: a rounded rectangle extruded with a bevel, centred on the origin. */
  const rounded = (w: number, h: number, d: number, r: number, bevel = 0.03) => {
    const sh = new THREE.Shape();
    const x = -w / 2 + bevel, y = -h / 2 + bevel, W = w - bevel * 2, H = h - bevel * 2, R = Math.min(r, W / 2, H / 2);
    sh.moveTo(x + R, y);
    sh.lineTo(x + W - R, y);
    sh.quadraticCurveTo(x + W, y, x + W, y + R);
    sh.lineTo(x + W, y + H - R);
    sh.quadraticCurveTo(x + W, y + H, x + W - R, y + H);
    sh.lineTo(x + R, y + H);
    sh.quadraticCurveTo(x, y + H, x, y + H - R);
    sh.lineTo(x, y + R);
    sh.quadraticCurveTo(x, y, x + R, y);
    const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.001, d - bevel * 2), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 20 });
    g.center();
    return g;
  };
  /** A cylinder running from point a to point b. */
  const rod = (a: T3, b: T3, r: number, mat: T3) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 24), mat);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    m.castShadow = true;
    return m;
  };

  /** Shop facing +Z, standing on y = 0: rounded walls, sign board (no text), scalloped awning, window, door, planters. */
  function makeShop() {
    // Shop: rounded walls, a sign board, a scalloped striped awning, framed windows, a door and planters.
    const shop = new THREE.Group();
    const cream = clay(0xf3ead2, { clearcoat: 0.25 });
    const shopGreen = clay(0x4f9e2f);
    const dark = clay(0x2f6b22);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffe3a0, emissive: 0xffc24a, emissiveIntensity: 0.45, roughness: 0.1, clearcoat: 1 });
    add(new THREE.Mesh(rounded(1.8, 1.3, 1.2, 0.08, 0.04), cream), shop).position.y = 0.65;
    add(new THREE.Mesh(rounded(1.98, 0.14, 1.36, 0.05, 0.03), shopGreen), shop).position.y = 1.36;
    add(new THREE.Mesh(rounded(1.9, 0.1, 1.3, 0.04, 0.03), cream), shop).position.y = 1.47;
    const sign = add(new THREE.Mesh(rounded(1.1, 0.3, 0.08, 0.06, 0.02), shopGreen), shop);
    sign.position.set(0, 1.72, 0.45);
    const signFace = add(new THREE.Mesh(rounded(0.98, 0.19, 0.03, 0.04, 0.01), cream), shop, false);
    signFace.position.set(0, 1.72, 0.5);
    [-0.42, 0.42].forEach((x) => { const leg = add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 16), dark), shop); leg.position.set(x, 1.55, 0.45); });
    // Awning: alternating stripes with a scalloped front edge
    const awning = new THREE.Group();
    const stripe = rounded(0.255, 0.035, 0.6, 0.012, 0.012);
    const scallop = new THREE.CylinderGeometry(0.128, 0.128, 0.035, 40, 1, false, Math.PI / 2, Math.PI);
    for (let i = 0; i < 7; i++) {
      const mat = i % 2 ? cream : shopGreen;
      const st = add(new THREE.Mesh(stripe, mat), awning);
      st.position.x = -0.78 + i * 0.26;
      const sc = add(new THREE.Mesh(scallop, mat), awning);
      sc.position.set(-0.78 + i * 0.26, 0, 0.3);
    }
    awning.position.set(0, 1.12, 0.84);
    awning.rotation.x = 0.42;
    shop.add(awning);
    // Shop window with mullions, sill and a little display inside
    add(new THREE.Mesh(rounded(0.86, 0.58, 0.05, 0.03, 0.01), dark), shop).position.set(0.3, 0.62, 0.61);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.5, 0.02), glass), shop, false).position.set(0.3, 0.62, 0.635);
    [[0.3, 0.62, 0.03, 0.5], [0.3, 0.62, 0.78, 0.03]].forEach(([x, y, w, h]) => add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), dark), shop).position.set(x, y, 0.65));
    add(new THREE.Mesh(rounded(0.95, 0.06, 0.16, 0.02, 0.01), cream), shop).position.set(0.3, 0.3, 0.66);
    // Door with frame, panel, knob and step
    add(new THREE.Mesh(rounded(0.5, 0.86, 0.05, 0.04, 0.01), cream), shop).position.set(-0.45, 0.43, 0.61);
    add(new THREE.Mesh(rounded(0.42, 0.78, 0.05, 0.03, 0.012), clay(0x3f8a2a)), shop).position.set(-0.45, 0.4, 0.63);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.02), glass), shop, false).position.set(-0.45, 0.6, 0.66);
    const knob = add(new THREE.Mesh(new THREE.SphereGeometry(0.025, 20, 14), clay(0xe8c45a, { metalness: 0.6, roughness: 0.3 })), shop);
    knob.position.set(-0.31, 0.38, 0.67);
    add(new THREE.Mesh(rounded(0.6, 0.06, 0.24, 0.02, 0.01), clay(0xcfc7b0)), shop).position.set(-0.45, 0.03, 0.72);
    // Side window
    add(new THREE.Mesh(rounded(0.05, 0.4, 0.4, 0.02, 0.01), dark), shop).position.set(0.91, 0.75, 0);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.33, 0.33), glass), shop, false).position.set(0.93, 0.75, 0);
    // Terracotta planters with round bushes
    const pot = clay(0xc96f3b, { clearcoat: 0.3 });
    const bush = clay(0x3f8f2c, { roughness: 0.7, clearcoat: 0.2 });
    ([[-0.98, 0.7], [0.98, 0.7]] as const).forEach(([x, z]) => {
      const pt = add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.22, 40), pot), shop);
      pt.position.set(x, 0.11, z);
      const rimP = add(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 12, 40), pot), shop);
      rimP.rotation.x = Math.PI / 2;
      rimP.position.set(x, 0.22, z);
      ([[0, 0.36, 0, 0.17], [0.08, 0.3, 0.05, 0.12], [-0.08, 0.31, -0.03, 0.12]] as const).forEach(([bx, by, bz, r]) => { const b = add(new THREE.Mesh(ball, bush), shop); b.position.set(x + bx, by, z + bz); b.scale.setScalar(r); });
    });
    return shop;
  }

  /** Panel van facing +X, wheels on y = 0, about 1.8 long. */
  function makeVan() {
    // Van: a rounded panel-van body from a side profile, with glass, lights, grille, bumpers, mirrors,
    // a roof rack, a green side stripe and proper wheels (tyre, rim, hub cap and arch).
    const van = new THREE.Group();
    const white = clay(0xf6f4ee, { clearcoat: 0.85, clearcoatRoughness: 0.18, roughness: 0.32 });
    const grey = clay(0x5d6266, { roughness: 0.55 });
    const chrome = new THREE.MeshPhysicalMaterial({ color: 0xdfe3e6, metalness: 0.85, roughness: 0.22, clearcoat: 1 });
    const vanGlass = new THREE.MeshPhysicalMaterial({ color: 0x1f3a48, roughness: 0.08, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 });
    const prof = new THREE.Shape();
    prof.moveTo(-0.78, 0.2);
    prof.lineTo(0.74, 0.2);
    prof.quadraticCurveTo(0.86, 0.2, 0.86, 0.32);
    prof.lineTo(0.86, 0.5);
    prof.quadraticCurveTo(0.86, 0.6, 0.74, 0.62);
    prof.lineTo(0.62, 0.64);
    prof.quadraticCurveTo(0.56, 0.65, 0.53, 0.71);
    prof.lineTo(0.4, 0.93);
    prof.quadraticCurveTo(0.36, 1.0, 0.27, 1.0);
    prof.lineTo(-0.72, 1.0);
    prof.quadraticCurveTo(-0.86, 1.0, -0.86, 0.88);
    prof.lineTo(-0.86, 0.3);
    prof.quadraticCurveTo(-0.86, 0.2, -0.78, 0.2);
    const BODY_W = 0.74;
    const bodyGeo = new THREE.ExtrudeGeometry(prof, { depth: BODY_W, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 8, curveSegments: 28 });
    bodyGeo.translate(0, 0, -BODY_W / 2);
    add(new THREE.Mesh(bodyGeo, white), van);
    const SIDE = BODY_W / 2 + 0.052; // outer face of the body sides
    // Windscreen along the sloped front, slightly proud of the body
    const ws = add(new THREE.Mesh(rounded(0.27, 0.02, BODY_W - 0.02, 0.01, 0.008), vanGlass), van, false);
    ws.rotation.z = Math.atan2(0.22, -0.13); // along the slope from (0.53, 0.71) to (0.40, 0.93)
    ws.position.set(0.465 + 0.861 * 0.04, 0.82 + 0.509 * 0.04, 0); // nudged out along the slope's normal
    // Cab side windows (trapezoids) and door seams, on both sides
    const winShape = new THREE.Shape();
    winShape.moveTo(0.06, 0.66);
    winShape.lineTo(0.47, 0.66);
    winShape.lineTo(0.35, 0.9);
    winShape.lineTo(0.06, 0.9);
    winShape.closePath();
    const winGeo = new THREE.ExtrudeGeometry(winShape, { depth: 0.012, bevelEnabled: false });
    const seamMat = clay(0xc9c6bc, { roughness: 0.6, clearcoat: 0 });
    for (const sd of [1, -1]) {
      const w = add(new THREE.Mesh(winGeo, vanGlass), van, false);
      w.position.z = sd > 0 ? SIDE - 0.004 : -SIDE - 0.008;
      [[0.0, 0.58], [0.55, 0.36], [-0.42, 0.7]].forEach(([x, h]) => {
        const seam = add(new THREE.Mesh(new THREE.BoxGeometry(0.012, h, 0.006), seamMat), van, false);
        seam.position.set(x, 0.24 + h / 2, sd * (SIDE + 0.002));
      });
      const handle = add(new THREE.Mesh(rounded(0.09, 0.025, 0.02, 0.01, 0.006), chrome), van, false);
      handle.position.set(0.1, 0.6, sd * (SIDE + 0.01));
      const handle2 = handle.clone();
      handle2.position.set(-0.34, 0.6, sd * (SIDE + 0.01));
      van.add(handle2);
      const stripeG = add(new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.07, 0.006), clay(0x74c043)), van, false);
      stripeG.position.set(-0.08, 0.46, sd * (SIDE + 0.004));
      // Mirror on a short stalk
      const stalk = add(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.08), grey), van);
      stalk.position.set(0.5, 0.74, sd * (SIDE + 0.04));
      const mirror = add(new THREE.Mesh(rounded(0.05, 0.1, 0.07, 0.02, 0.01), grey), van);
      mirror.position.set(0.5, 0.76, sd * (SIDE + 0.09));
    }
    // Front: headlights, indicators, grille with slats, bumper; rear: tail lights, bumper, door seam
    for (const sd of [1, -1]) {
      const hl = add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 36), new THREE.MeshStandardMaterial({ color: 0xfffbe8, emissive: 0xfff2c0, emissiveIntensity: 0.8 })), van, false);
      hl.rotation.z = Math.PI / 2;
      hl.position.set(0.9, 0.47, sd * 0.27);
      const hlRim = add(new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 10, 36), chrome), van, false);
      hlRim.rotation.y = Math.PI / 2;
      hlRim.position.set(0.915, 0.47, sd * 0.27);
      const ind = add(new THREE.Mesh(rounded(0.02, 0.04, 0.07, 0.01, 0.005), new THREE.MeshStandardMaterial({ color: 0xffa630, emissive: 0xff8a00, emissiveIntensity: 0.3 })), van, false);
      ind.position.set(0.9, 0.38, sd * 0.33);
      const tl = add(new THREE.Mesh(rounded(0.025, 0.2, 0.08, 0.02, 0.006), new THREE.MeshStandardMaterial({ color: 0xd8312a, emissive: 0xb0201a, emissiveIntensity: 0.35, roughness: 0.3 })), van, false);
      tl.position.set(-0.91, 0.55, sd * 0.33);
    }
    add(new THREE.Mesh(rounded(0.03, 0.13, 0.36, 0.02, 0.008), clay(0x2a2d30)), van, false).position.set(0.905, 0.4, 0);
    [0.36, 0.4, 0.44].forEach((y) => add(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.32), chrome), van, false).position.set(0.925, y, 0));
    add(new THREE.Mesh(rounded(0.1, 0.1, BODY_W + 0.14, 0.04, 0.02), grey), van).position.set(0.89, 0.26, 0);
    add(new THREE.Mesh(rounded(0.1, 0.1, BODY_W + 0.14, 0.04, 0.02), grey), van).position.set(-0.89, 0.26, 0);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.68, 0.012), seamMat), van, false).position.set(-0.912, 0.6, 0);
    add(new THREE.Mesh(rounded(0.012, 0.07, 0.22, 0.01, 0.004), clay(0xf7f3df)), van, false).position.set(0.95, 0.26, 0);
    // Roof rack
    [-0.55, -0.1, 0.25].forEach((x) => add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, BODY_W + 0.04), grey), van).position.set(x, 1.07, 0));
    [1, -1].forEach((sd) => add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.03), grey), van).position.set(-0.15, 1.1, sd * (BODY_W / 2))); 
    // Wheels: tyre, rim, hub cap, five bolts, and a dark arch over each
    const tyre = new THREE.TorusGeometry(0.115, 0.07, 22, 48);
    const rimGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.1, 40);
    const capGeo = new THREE.SphereGeometry(0.06, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const boltGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.02, 10);
    const archGeo = new THREE.TorusGeometry(0.21, 0.03, 12, 40, Math.PI);
    const tyreMat = clay(0x222426, { roughness: 0.85, clearcoat: 0.1 });
    const archMat = clay(0x3a3d40, { roughness: 0.7 });
    ([[-0.52, 1], [-0.52, -1], [0.56, 1], [0.56, -1]] as const).forEach(([x, sd]) => {
      const z = sd * (SIDE - 0.02);
      const wheel = new THREE.Group();
      wheel.position.set(x, 0.185, z);
      add(new THREE.Mesh(tyre, tyreMat), wheel);
      const rimM = add(new THREE.Mesh(rimGeo, chrome), wheel);
      rimM.rotation.x = Math.PI / 2;
      const cap = add(new THREE.Mesh(capGeo, clay(0xf3ead2, { clearcoat: 0.9 })), wheel, false);
      cap.rotation.x = (sd * Math.PI) / 2;
      cap.position.z = sd * 0.05;
      cap.scale.set(1, 0.45, 1);
      for (let k = 0; k < 5; k++) {
        const b = add(new THREE.Mesh(boltGeo, grey), wheel, false);
        const a = (k / 5) * Math.PI * 2;
        b.rotation.x = Math.PI / 2;
        b.position.set(Math.cos(a) * 0.078, Math.sin(a) * 0.078, sd * 0.055);
      }
      van.add(wheel);
      const arch = add(new THREE.Mesh(archGeo, archMat), van, false);
      arch.position.set(x, 0.2, sd * (SIDE + 0.004));
    });
    return van;
  }

  /** Round clay tree, about 2 tall at scale 1. */
  function makeTree(leafColor = 0x3f8f2c) {
    const t = new THREE.Group();
    const tr = add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1, 24), matte(0x8a5a33)), t);
    tr.position.y = 0.5;
    const leaf = clay(leafColor, { roughness: 0.7, clearcoat: 0.2 });
    ([[0, 1.45, 0, 0.62], [0.32, 1.2, 0.1, 0.42], [-0.3, 1.25, -0.05, 0.45]] as const).forEach(([lx, ly, lz, r]) => {
      const l = add(new THREE.Mesh(ball, leaf), t);
      l.position.set(lx, ly, lz);
      l.scale.setScalar(r);
    });
    return t;
  }

  /** Puffy cloud made of four soft spheres. */
  function makeCloud() {
    const c = new THREE.Group();
    const mat = clay(0xffffff, { roughness: 0.85, clearcoat: 0 });
    ([[0, 0, 0, 0.7], [0.7, -0.1, 0, 0.55], [-0.7, -0.15, 0, 0.5], [0.3, 0.35, 0, 0.5]] as const).forEach(([cx, cy, cz, r]) => {
      const m = new THREE.Mesh(ball, mat);
      m.position.set(cx, cy, cz);
      m.scale.set(r * 1.2, r, r);
      c.add(m);
    });
    return c;
  }

  /** Classic map pin: a glossy drop with a hole, tip on y = 0, about 1 tall. */
  function makePin(color = 0x74c043) {
    const g = new THREE.Group();
    const mat = clay(color, { clearcoat: 0.9, clearcoatRoughness: 0.15, roughness: 0.3 });
    const profile: T3[] = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      // From the tip (0,0) up round the head (centre at y = 0.68, radius 0.32)
      if (u < 0.45) { const k = u / 0.45; profile.push(new THREE.Vector2(0.001 + 0.3 * Math.sin((k * Math.PI) / 2) ** 1.4, k * 0.62)); }
      else { const a = -0.35 + ((u - 0.45) / 0.55) * (Math.PI / 2 + 0.35); profile.push(new THREE.Vector2(Math.max(0.001, 0.32 * Math.cos(a)), 0.68 + 0.32 * Math.sin(a))); }
    }
    add(new THREE.Mesh(new THREE.LatheGeometry(profile, 72), mat), g);
    const hole = add(new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.045, 20, 48), clay(0xf6f4ee)), g);
    hole.position.set(0, 0.7, 0.27);
    const dot = add(new THREE.Mesh(new THREE.CircleGeometry(0.1, 48), clay(0x1d5029)), g, false);
    dot.position.set(0, 0.7, 0.285);
    return g;
  }

  return { clay, matte, add, ball, rounded, rod, makeShop, makeVan, makeTree, makeCloud, makePin };
}

/** Renderer tuned for "HD": up to 2x pixel density, MSAA, ACES tone mapping, soft shadows. */
export function createRenderer(THREE: T3, canvas: HTMLCanvasElement, { alpha = false, supersample = 1 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, powerPreference: "high-performance" });
  // supersample > 1 renders above screen density and lets the browser scale down: crisper edges and detail.
  renderer.setPixelRatio(Math.min((window.devicePixelRatio || 1) * supersample, 3));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return renderer;
}

/** Soft reflections for glossy clay, from a small two-colour room (top colour, bottom colour). */
export function softEnvironment(THREE: T3, renderer: T3, top = 0xbfe4ff, bottom = 0x6fae4a) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true }));
  const cols: number[] = [];
  const p = sphere.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 10;
    const c = new THREE.Color(y > 0 ? top : bottom).lerp(new THREE.Color(0xffffff), Math.max(0, y) * 0.6);
    cols.push(c.r, c.g, c.b);
  }
  sphere.geometry.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  envScene.add(sphere);
  const texture = pmrem.fromScene(envScene, 0.04).texture;
  sphere.geometry.dispose();
  sphere.material.dispose();
  return { texture, dispose: () => { texture.dispose(); pmrem.dispose(); } };
}

/** Free every geometry, material and texture under an object. */
export function disposeTree(root: T3) {
  root.traverse((o: T3) => {
    o.geometry?.dispose?.();
    const m = o.material;
    (Array.isArray(m) ? m : m ? [m] : []).forEach((mm: T3) => { mm.map?.dispose?.(); mm.dispose?.(); });
  });
}

/** Studio reflections (three.js RoomEnvironment): soft boxes and bounce light, like a product photo studio. */
export function studioEnvironment(THREE: T3, A: T3, renderer: T3) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new A.RoomEnvironment();
  const texture = pmrem.fromScene(room, 0.03).texture;
  disposeTree(room);
  return { texture, dispose: () => { texture.dispose(); pmrem.dispose(); } };
}

/**
 * HD pipeline: 4x MSAA scene render, GTAO ambient occlusion (soft shading where surfaces meet, the thing that
 * makes 3D look real rather than flat), then tone mapping and colour output.
 */
export function createPost(THREE: T3, A: T3, renderer: T3, scene: T3, camera: T3, { aoRadius = 0.3, samples = 16 } = {}) {
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new A.EffectComposer(renderer, target);
  composer.addPass(new A.RenderPass(scene, camera));
  const ao = new A.GTAOPass(scene, camera, 1, 1);
  ao.output = A.GTAOPass.OUTPUT.Default;
  ao.blendIntensity = 1;
  ao.updateGtaoMaterial({ radius: aoRadius, distanceExponent: 1.6, thickness: 1.2, scale: 1.15, samples, distanceFallOff: 1 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples });
  composer.addPass(ao);
  composer.addPass(new A.OutputPass());
  return {
    render: () => composer.render(),
    setSize: (w: number, h: number) => { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); },
    dispose: () => { ao.dispose?.(); composer.dispose?.(); target.dispose(); },
  };
}
