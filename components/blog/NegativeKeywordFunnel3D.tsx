"use client";

/* Negative keywords as a real 3D scene, drawn and animated in the browser with three.js (owner, 19 Dec 2026).
   Green search tokens fall into a funnel, pass through and roll along the road to a local shop. Grey "wrong
   search" tokens hit a glass shield and drop into a bin. No text, no logos. three.js loads only when the
   figure comes near the screen, plays only while it is on screen, and shows one still frame for readers who
   prefer reduced motion. */

import { useEffect, useRef, useState } from "react";
import { clamp, createKit, createRenderer, disposeTree, easeInOut, easeOut, loadThree, softEnvironment, type T3 } from "@/components/three/kit";

const PERIOD = 8; // seconds; every token's path repeats on this loop
const COIN_R = 0.33;
const FUNNEL_X = -0.5;


function iconTexture(THREE: T3, bg: string, kind: "search" | "cross") {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#ffffff";
  g.lineCap = "round";
  g.lineWidth = 24;
  g.beginPath();
  if (kind === "search") {
    g.arc(112, 112, 46, 0, Math.PI * 2);
    g.moveTo(146, 146);
    g.lineTo(184, 184);
  } else {
    g.moveTo(84, 84);
    g.lineTo(172, 172);
    g.moveTo(172, 84);
    g.lineTo(84, 172);
  }
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function stripeTexture(THREE: T3, a: string, b: string, n: number, holes = false) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  if (holes) {
    g.fillStyle = a;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = b;
    for (let y = 10; y < 256; y += 21) for (let x = (y / 21) % 2 ? 20 : 10; x < 256; x += 21) { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill(); }
  } else {
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * 256) / n, 0, 256 / n + 1, 256); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildScene(THREE: T3, mobile: boolean) {
  const scene = new THREE.Scene();

  // Sky: a soft vertical gradient, like the article's hero illustration.
  const sky = document.createElement("canvas");
  sky.width = 4;
  sky.height = 256;
  const sg = sky.getContext("2d")!;
  const grad = sg.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#3fa9f5");
  grad.addColorStop(0.7, "#9fd8ff");
  grad.addColorStop(1, "#d9f1ff");
  sg.fillStyle = grad;
  sg.fillRect(0, 0, 4, 256);
  const skyTex = new THREE.CanvasTexture(sky);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  scene.background = skyTex;
  scene.fog = new THREE.Fog(0xcfeaff, 16, 34);

  const K = createKit(THREE);
  const { clay, matte, rounded, rod, ball } = K;
  const add = (m: T3, parent: T3 = scene, shadow = true) => K.add(m, parent, shadow);

  // Ground and hills
  const ground = add(new THREE.Mesh(new THREE.PlaneGeometry(80, 80), matte(0x5fb23c)), scene, false);
  ground.rotation.x = -Math.PI / 2;
  const hillGeo = new THREE.SphereGeometry(1, 40, 20);
  ([[-7, -9, 7, 2.6, 4, 0x55a536], [1, -11, 9, 3.2, 4, 0x4c9a31], [9, -8, 7, 2.4, 4, 0x5aac38], [-12, -4, 5, 1.6, 4, 0x63b53f], [13, -3, 5, 1.4, 3, 0x63b53f]] as const).forEach(([x, z, sx, sy, sz, col]) => {
    const h = add(new THREE.Mesh(hillGeo, matte(col)), scene, false);
    h.position.set(x, 0, z);
    h.scale.set(sx, sy, sz);
  });

  // Trees
  ([[-4.9, -2.6, 1], [-2.6, -4.6, 1.2], [1.4, -3.6, 0.9], [5.6, -2.4, 1.1], [6.6, -5, 1.3], [-6.4, -5.4, 1.2]] as const).forEach(([x, z, s]) => {
    const t = K.makeTree();
    t.position.set(x, 0, z);
    t.scale.setScalar(s);
    scene.add(t);
  });

  // Clouds
  const clouds: T3[] = [];
  ([[-5.5, 6.6, -6, 1], [3.8, 7.4, -7, 1.2], [8.5, 5.6, -8, 0.9], [-1, 8.2, -9, 0.8]] as const).forEach(([x, y, z, s]) => {
    const c = K.makeCloud();
    c.position.set(x, y, z);
    c.scale.setScalar(s);
    c.userData.x0 = x;
    clouds.push(c);
    scene.add(c);
  });

  // Funnel: a lathed cone with a thick rim, a spout and a perforated sieve inside.
  const funnel = new THREE.Group();
  funnel.position.x = FUNNEL_X;
  const green = clay(0x74c043);
  const profile = [new THREE.Vector2(0.3, 1.0), new THREE.Vector2(0.3, 1.65), new THREE.Vector2(0.62, 2.0), new THREE.Vector2(1.55, 3.3)];
  add(new THREE.Mesh(new THREE.LatheGeometry(profile, 72), clay(0x74c043, { side: THREE.DoubleSide })), funnel);
  const rim = add(new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.09, 16, 72), green), funnel);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 3.3;
  const spoutLip = add(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 12, 40), green), funnel);
  spoutLip.rotation.x = Math.PI / 2;
  spoutLip.position.y = 1.0;
  const band = add(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 40), clay(0x5aa834)), funnel);
  band.position.y = 1.55;
  const sieveTex = stripeTexture(THREE, "#efe6cc", "#a89c78", 0, true);
  sieveTex.wrapS = sieveTex.wrapT = THREE.RepeatWrapping;
  sieveTex.repeat.set(2, 2);
  const sieve = add(new THREE.Mesh(new THREE.CircleGeometry(1.2, 48), new THREE.MeshStandardMaterial({ map: sieveTex, roughness: 0.8 })), funnel, false);
  sieve.rotation.x = -Math.PI / 2;
  sieve.position.y = 2.85;
  scene.add(funnel);

  // Glass shield on the funnel's left: wrong searches bounce off it.
  const shieldGeo = new THREE.CylinderGeometry(1.95, 1.6, 1.3, 32, 1, true, Math.PI * 1.5 - 0.8, 1.6);
  const shield = new THREE.Mesh(shieldGeo, new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.38, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
  shield.position.set(FUNNEL_X, 4.05, 0);
  scene.add(shield);
  const shieldEdge = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.035, 8, 32, 1.6), clay(0xd9eefc));
  shieldEdge.rotation.set(Math.PI / 2, 0, -(Math.PI * 1.5 - 0.8) + Math.PI / 2 - 1.6);
  shieldEdge.position.set(FUNNEL_X, 4.7, 0);
  scene.add(shieldEdge);
  // A light frame around the glass, so it reads as a real shield.
  const frameMat = clay(0xd9eefc, { roughness: 0.25, clearcoat: 0.9 });
  const th0 = Math.PI * 1.5 - 0.8;
  [th0, th0 + 1.6].forEach((th) => {
    const lo = new THREE.Vector3(FUNNEL_X + 1.6 * Math.sin(th), 3.4, 1.6 * Math.cos(th));
    const hi = new THREE.Vector3(FUNNEL_X + 1.95 * Math.sin(th), 4.7, 1.95 * Math.cos(th));
    scene.add(rod(lo, hi, 0.035, frameMat));
    const cap = add(new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), frameMat));
    cap.position.copy(hi);
  });
  const shieldBase = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.035, 8, 32, 1.6), frameMat);
  shieldBase.rotation.set(Math.PI / 2, 0, -th0 + Math.PI / 2 - 1.6);
  shieldBase.position.set(FUNNEL_X, 3.4, 0);
  scene.add(shieldBase);
  // Two green brackets hold the shield on the rim
  [th0 + 0.35, th0 + 1.25].forEach((th) => {
    const h = add(new THREE.Mesh(rounded(0.14, 0.2, 0.14, 0.05, 0.02), green));
    h.position.set(FUNNEL_X + 1.6 * Math.sin(th), 3.35, 1.6 * Math.cos(th));
    h.rotation.y = th;
  });

  // Wooden bin
  const BIN = new THREE.Vector3(-3.25, 0, 0.9);
  const bin = new THREE.Group();
  bin.position.copy(BIN);
  const woodTex = stripeTexture(THREE, "#c58a4c", "#a8703a", 18);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.62, 1.1, 32, 1, true), new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.75, side: THREE.DoubleSide })), bin).position.y = 0.55;
  const binBase = add(new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), matte(0x8a5a2e)), bin, false);
  binBase.rotation.x = -Math.PI / 2;
  binBase.position.y = 0.02;
  ([[0.22, 0.65], [0.95, 0.735]] as const).forEach(([y, r]) => {
    const hoop = add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 10, 40), clay(0x7a4a22)), bin);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = y;
  });
  scene.add(bin);

  // Road from the spout to the shop door
  const road = new THREE.CatmullRomCurve3([
    new THREE.Vector3(FUNNEL_X, 0, 0.05),
    new THREE.Vector3(0.15, 0, 1.05),
    new THREE.Vector3(1.4, 0, 1.35),
    new THREE.Vector3(2.2, 0, 0.75),
    new THREE.Vector3(2.62, 0, -0.45),
  ]);
  const N = 90;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const p = road.getPointAt(u);
    const t = road.getTangentAt(u);
    const nx = -t.z, nz = t.x;
    const w = 0.42;
    pos.push(p.x + nx * w, 0.015, p.z + nz * w, p.x - nx * w, 0.015, p.z - nz * w);
    if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  roadGeo.setIndex(idx);
  roadGeo.computeVertexNormals();
  const roadMesh = new THREE.Mesh(roadGeo, new THREE.MeshStandardMaterial({ color: 0x3d4043, roughness: 0.85, side: THREE.DoubleSide }));
  roadMesh.receiveShadow = true;
  scene.add(roadMesh);
  // Kerbs along both edges
  const kerbPos: number[] = [];
  const kerbIdx: number[] = [];
  let kv = 0;
  for (const side of [1, -1]) {
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const p = road.getPointAt(u);
      const t = road.getTangentAt(u);
      const nx = -t.z * side, nz = t.x * side;
      kerbPos.push(p.x + nx * 0.42, 0.045, p.z + nz * 0.42, p.x + nx * 0.5, 0.045, p.z + nz * 0.5);
      if (i < N) { const a = kv + i * 2; kerbIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    kv += (N + 1) * 2;
  }
  const kerbGeo = new THREE.BufferGeometry();
  kerbGeo.setAttribute("position", new THREE.Float32BufferAttribute(kerbPos, 3));
  kerbGeo.setIndex(kerbIdx);
  kerbGeo.computeVertexNormals();
  const kerb = new THREE.Mesh(kerbGeo, new THREE.MeshStandardMaterial({ color: 0xd8d6cc, roughness: 0.8, side: THREE.DoubleSide }));
  kerb.receiveShadow = true;
  scene.add(kerb);

  // Grass tufts and pebbles scattered over the meadow (one instanced mesh each)
  const rnd = (() => { let x = 7; return () => ((x = (x * 16807) % 2147483647) / 2147483647); })();
  const tuftGeo = new THREE.ConeGeometry(0.045, 0.22, 5);
  const tufts = new THREE.InstancedMesh(tuftGeo, clay(0x4c9a2e, { roughness: 0.8, clearcoat: 0 }), 210);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  for (let i = 0; i < 70; i++) {
    let x = 0, z = 0;
    do { x = -5.2 + rnd() * 10.4; z = -1.6 + rnd() * 4.4; } while (Math.hypot(x - 1, (z - 0.9) * 1.4) < 1.7 && rnd() < 0.85);
    for (let k = 0; k < 3; k++) {
      e.set((rnd() - 0.5) * 0.6, rnd() * 3, (rnd() - 0.5) * 0.6);
      q.setFromEuler(e);
      const sc = 0.6 + rnd() * 0.7;
      m4.compose(new THREE.Vector3(x + (rnd() - 0.5) * 0.12, 0.08 * sc, z + (rnd() - 0.5) * 0.12), q, new THREE.Vector3(sc, sc, sc));
      tufts.setMatrixAt(i * 3 + k, m4);
    }
  }
  tufts.receiveShadow = true;
  scene.add(tufts);
  const pebbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), clay(0xb9b4a6, { roughness: 0.7, clearcoat: 0.1 }), 18);
  for (let i = 0; i < 18; i++) {
    const u = 0.05 + (i / 18) * 0.9;
    const p = road.getPointAt(u);
    const t = road.getTangentAt(u);
    const side = i % 2 ? 1 : -1;
    const off = 0.62 + rnd() * 0.25;
    const sc = 0.04 + rnd() * 0.04;
    m4.compose(new THREE.Vector3(p.x - t.z * side * off, sc * 0.5, p.z + t.x * side * off), q.setFromEuler(e.set(0, rnd() * 3, 0)), new THREE.Vector3(sc * 1.4, sc, sc));
    pebbles.setMatrixAt(i, m4);
  }
  pebbles.castShadow = true;
  scene.add(pebbles);

  const dashGeo = new THREE.BoxGeometry(0.06, 0.01, 0.2);
  const dashMat = new THREE.MeshStandardMaterial({ color: 0xf4f4ee, roughness: 0.6 });
  for (let u = 0.12; u < 0.95; u += 0.08) {
    const d = new THREE.Mesh(dashGeo, dashMat);
    const p = road.getPointAt(u);
    const t = road.getTangentAt(u);
    d.position.set(p.x, 0.025, p.z);
    d.rotation.y = Math.atan2(t.x, t.z);
    scene.add(d);
  }

  // Shop and van from the shared kit
  const shop = K.makeShop();
  shop.position.set(3.0, 0, -1.35);
  scene.add(shop);
  const van = K.makeVan();
  van.position.set(3.85, 0, 0.75);
  van.rotation.y = -0.72;
  scene.add(van);

  // A few flowers
  const petal = clay(0xffffff, { clearcoat: 0.1 });
  const centre = clay(0xf5c518);
  ([[-2.4, 1.9], [-2.1, 2.2], [0.9, 2.3], [2.4, 1.9], [-4.3, 1.6]] as const).forEach(([x, z]) => {
    const f = new THREE.Group();
    for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(ball, petal); const a = (i / 5) * Math.PI * 2; p.position.set(Math.cos(a) * 0.07, 0.1, Math.sin(a) * 0.07); p.scale.set(0.055, 0.025, 0.055); f.add(p); }
    const c = new THREE.Mesh(ball, centre); c.position.y = 0.11; c.scale.setScalar(0.04); f.add(c);
    f.position.set(x, 0, z);
    scene.add(f);
  });

  // Tokens: coins with a rounded edge and an icon on each face.
  const coinBody = new THREE.CylinderGeometry(COIN_R, COIN_R, 0.12, 40);
  coinBody.rotateX(Math.PI / 2); // faces point along +Z, towards the camera
  const coinEdge = new THREE.TorusGeometry(COIN_R, 0.06, 12, 40);
  const makeCoin = (good: boolean) => {
    const col = good ? 0x7cc644 : 0x8b8e8c;
    const face = new THREE.MeshPhysicalMaterial({ map: iconTexture(THREE, good ? "#7cc644" : "#8b8e8c", good ? "search" : "cross"), roughness: 0.4, clearcoat: 0.6 });
    const side = clay(col);
    const root = new THREE.Group();
    const spin = new THREE.Group();
    const body = add(new THREE.Mesh(coinBody, [side, face, face]), spin);
    body.castShadow = true;
    add(new THREE.Mesh(coinEdge, side), spin);
    root.add(spin);
    scene.add(root);
    return { root, spin };
  };
  const GX = [-0.55, 0.35, -0.1, 0.6, -0.4, 0.15, 0.7, -0.7];
  const GZ = [0.2, -0.3, 0.45, 0.1, -0.15, 0.6, -0.1, -0.35];
  const goods = GX.map((x, i) => ({ ...makeCoin(true), offset: (i * PERIOD) / GX.length, a0: i * 1.9, xs: FUNNEL_X + x, zs: GZ[i] }));
  const BZ = [0.25, -0.2, 0.05, 0.4, -0.05, 0.3];
  const bads = BZ.map((z, i) => ({ ...makeCoin(false), offset: 1.1 + (i * PERIOD) / BZ.length, zs: z }));

  // Wrong searches already caught, resting in the bin
  ([[-0.2, 0.95, 0.1, 0.5, 0.2], [0.22, 0.92, -0.08, -0.4, 0.7], [0.02, 1.02, 0.2, 0.2, -0.5], [-0.05, 0.9, -0.22, 1.1, 0.3]] as const).forEach(([x, y, z, rx, rz]) => {
    const c = makeCoin(false);
    c.root.position.set(BIN.x + x, y, BIN.z + z);
    c.spin.rotation.set(rx + Math.PI / 2, 0, rz);
  });

  // Lights
  scene.add(new THREE.HemisphereLight(0xd6eeff, 0x4d7f2c, 0.95));
  const sun = new THREE.DirectionalLight(0xfff3df, 2.4);
  sun.position.set(5, 10, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
  sun.shadow.bias = -0.0004;
  sun.shadow.radius = 3;
  scene.add(sun);

  const contact = new THREE.Vector3(FUNNEL_X - 1.8, 4.14, 0);
  const binTop = new THREE.Vector3(BIN.x, 1.3, BIN.z);

  /** Pose every moving thing for time t (seconds). Pure function of t, so the loop is seamless. */
  const pose = (t: number) => {
    clouds.forEach((c, i) => { c.position.x = c.userData.x0 + Math.sin(t * 0.05 + i) * 0.6; });

    for (const g of goods) {
      const s = (t + g.offset) % PERIOD;
      const { root, spin } = g;
      root.visible = s < 5.4;
      if (!root.visible) continue;
      root.scale.setScalar(1);
      root.rotation.set(0, 0, 0);
      spin.rotation.set(0, 0, 0);
      if (s < 1.1) {
        const u = s / 1.1;
        root.position.set(g.xs, 6.3 - 3.35 * u * u, g.zs);
        spin.rotation.set(Math.sin(s * 3 + g.a0) * 0.25, Math.sin(s * 2 + g.a0) * 0.3, s * 1.5);
      } else if (s < 1.9) {
        const u = (s - 1.1) / 0.8;
        const r0 = Math.hypot(g.xs - FUNNEL_X, g.zs);
        const a = g.a0 + u * 7;
        const r = r0 * (1 - u);
        root.position.set(FUNNEL_X + Math.cos(a) * r, 2.91 - 1.65 * easeInOut(u), Math.sin(a) * r);
        spin.rotation.set(-Math.PI / 2 * u, 0, a);
      } else if (s < 2.25) {
        const u = (s - 1.9) / 0.35;
        root.position.set(FUNNEL_X, 1.1 - (1.1 - COIN_R - 0.06) * u * u, 0.05);
        root.rotation.y = Math.atan2(road.getTangentAt(0).x, road.getTangentAt(0).z) + Math.PI / 2;
      } else {
        const u = easeOut(clamp((s - 2.25) / 2.75));
        const p = road.getPointAt(u * 0.995);
        const tan = road.getTangentAt(u * 0.995);
        root.position.set(p.x, COIN_R + 0.06, p.z);
        root.rotation.y = Math.atan2(tan.x, tan.z) + Math.PI / 2;
        spin.rotation.z = -(u * road.getLength()) / (COIN_R + 0.06);
        if (s > 5) root.scale.setScalar(1 - (s - 5) / 0.4);
      }
    }

    for (const b of bads) {
      const s = (t + b.offset) % PERIOD;
      const { root, spin } = b;
      root.visible = s < 2.2;
      if (!root.visible) continue;
      root.rotation.set(0, 0, 0);
      if (s < 0.9) {
        const u = s / 0.9;
        root.position.set(contact.x, 6.3 - (6.3 - contact.y) * u * u, b.zs);
        spin.rotation.set(Math.sin(s * 3) * 0.2, 0, -s);
      } else if (s < 1.9) {
        const u = (s - 0.9) / 1.0;
        root.position.set(contact.x + (binTop.x - contact.x) * u, contact.y + (binTop.y - contact.y) * u + Math.sin(u * Math.PI) * 0.9, b.zs + (binTop.z - b.zs) * u);
        spin.rotation.set(u * 2.5, u * 1.5, -0.9 - u * 6);
      } else {
        const u = (s - 1.9) / 0.3;
        root.position.set(binTop.x, binTop.y - 0.5 * u, binTop.z);
        spin.rotation.set(Math.PI / 2, 0, 0);
      }
    }
  };

  return { scene, pose };
}

export function NegativeKeywordFunnel3D({ fallback, alt }: { fallback: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      let THREE: T3;
      try {
        THREE = await loadThree();
      } catch {
        setState("failed");
        return;
      }
      if (disposed) return;
      const canvas = document.createElement("canvas");
      if (!canvas.getContext("webgl2") && !canvas.getContext("webgl")) { setState("failed"); return; }

      const mobile = el.clientWidth < 640;
      const renderer = createRenderer(THREE, canvas);
      canvas.setAttribute("aria-hidden", "true");
      canvas.className = "absolute inset-0 h-full w-full";
      el.appendChild(canvas);

      const { scene, pose } = buildScene(THREE, mobile);

      const env = softEnvironment(THREE, renderer);
      scene.environment = env.texture;
      scene.environmentIntensity = 0.55;

      const camera = new THREE.PerspectiveCamera(34, 1.5, 0.1, 100);
      const fit = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const narrow = camera.aspect < 1.3;
        camera.fov = narrow ? 40 : 33;
        camera.position.set(0.35, 4.7, narrow ? 11.8 : 11.2);
        camera.lookAt(0.2, 2.5, 0);
        camera.updateProjectionMatrix();
      };
      fit();

      const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
      let raf = 0;
      let visible = false;
      let last = performance.now();
      let t = 1.6; // start mid-flow, so tokens are already moving on the first frame
      const frame = (now: number) => {
        t += Math.min(0.05, (now - last) / 1000);
        last = now;
        pose(t);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(frame);
      };
      const still = () => { pose(2.6); renderer.render(scene, camera); };
      const play = () => {
        cancelAnimationFrame(raf);
        if (calm.matches || !visible || document.hidden) { still(); return; }
        last = performance.now();
        raf = requestAnimationFrame(frame);
      };
      still();
      setState("ready");

      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }, { threshold: 0.15 });
      io.observe(el);
      const ro = new ResizeObserver(() => { fit(); if (!raf || calm.matches) still(); });
      ro.observe(el);
      document.addEventListener("visibilitychange", play);
      calm.addEventListener("change", play);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", play);
        calm.removeEventListener("change", play);
        disposeTree(scene);
        (scene.background as T3)?.dispose?.();
        env.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    // Load three.js only when the figure is close to the screen.
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { near.disconnect(); start(); }
    }, { rootMargin: "400px 0px" });
    near.observe(el);

    return () => { disposed = true; near.disconnect(); cleanup(); };
  }, []);

  return (
    <div ref={box} role="img" aria-label={alt} className="relative aspect-[3/2] w-full overflow-hidden rounded-[10px] bg-[#cfeaff] max-sm:aspect-[4/3.4]">
      {state !== "ready" && (
        // Before the scene is ready, or if the browser cannot draw 3D, show the still illustration.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={fallback} alt="" width={1536} height={1024} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${state === "failed" ? "" : "opacity-90"}`} />
      )}
    </div>
  );
}
