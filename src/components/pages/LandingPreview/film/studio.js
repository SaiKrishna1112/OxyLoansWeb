import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import logo from "../assets/hero-platform.webp";
import lender from "./lender.webp";
import borrower from "./borrower.webp";

export function makeStudio(scene, renderer) {
  const resources = new Set();
  const keep = (value) => {
    resources.add(value);
    return value;
  };
  const mat = (color, metalness = 0.18, roughness = 0.36) =>
    keep(new THREE.MeshStandardMaterial({ color, metalness, roughness }));
  const m = {
    enamel: mat(0x086450, 0.38),
    ink: mat(0x163d39),
    rim: mat(0xb6d8b5, 0.68),
    jade: mat(0x58b69a, 0.32),
    deep: mat(0x183e36, 0.34),
    cream: mat(0xfff1cd),
    brass: mat(0xf3bb62, 0.76, 0.24),
    gold: mat(0xffdc86, 0.64, 0.22),
    white: mat(0xf2f7ed),
    blue: mat(0x4e98ab),
    dark: mat(0x152d31),
    light: keep(new THREE.MeshBasicMaterial({ color: 0xdafc99 })),
  };
  const env = document.createElement("canvas");
  env.width = 256;
  env.height = 128;
  const ctx = env.getContext("2d");
  const wash = ctx.createLinearGradient(0, 0, 0, 128);
  [
    [0, "#ecffd9"],
    [0.27, "#b5d9d3"],
    [0.49, "#3f6e69"],
    [0.63, "#142b22"],
    [1, "#85987e"],
  ].forEach(([at, color]) => wash.addColorStop(at, color));
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#ffedbd";
  ctx.fillRect(44, 14, 17, 79);
  ctx.fillStyle = "#f3ffff";
  ctx.fillRect(172, 18, 34, 54);
  const et = keep(new THREE.CanvasTexture(env));
  et.colorSpace = THREE.SRGBColorSpace;
  et.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = keep(pmrem.fromEquirectangular(et));
  pmrem.dispose();
  scene.environment = target.texture;
  scene.environmentIntensity = 0.8;
  scene.add(new THREE.HemisphereLight(0xf5ffed, 0x233e37, 1.25));
  for (const [x, y, z, color, power] of [
    [-3, 7, 5, 0xffefcb, 2.6],
    [4, 3, -3, 0x9bf7c2, 3.2],
  ]) {
    const lamp = new THREE.DirectionalLight(color, power);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }

  const group = (parent, x = 0, y = 0, z = 0) => {
    const node = new THREE.Group();
    node.position.set(x, y, z);
    parent.add(node);
    return node;
  };
  const mesh = (parent, geom, material, x = 0, y = 0, z = 0) => {
    const node = new THREE.Mesh(geom, material);
    node.position.set(x, y, z);
    parent.add(node);
    return node;
  };
  const unitCylinder = keep(new THREE.CylinderGeometry(1, 1, 1, 56));
  const disc = (parent, r, h, material, x = 0, y = 0, z = 0) => {
    const node = mesh(parent, unitCylinder, material, x, y, z);
    node.scale.set(r, h, r);
    return node;
  };
  const cache = new Map();
  const box = (parent, w, h, d, material, x = 0, y = 0, z = 0, r = 0.06) => {
    const key = [w, h, d, r].join("/");
    if (!cache.has(key))
      cache.set(
        key,
        keep(
          new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)),
        ),
      );
    return mesh(parent, cache.get(key), material, x, y, z);
  };
  const line = (parent, points, r, material) => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(...p)),
    );
    return mesh(
      parent,
      keep(new THREE.TubeGeometry(curve, 32, r, 6, false)),
      material,
    );
  };
  const plane = keep(new THREE.PlaneGeometry(1, 1));
  const stamp = (parent, value, w, h, x, y, z, ink = "#224c42", bg = null) => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const c = canvas.getContext("2d");
    if (bg) {
      c.fillStyle = bg;
      c.fillRect(0, 0, 512, 128);
    }
    c.fillStyle = ink;
    c.font = "bold 84px Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(value, 256, 70, 496);
    const tex = keep(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    const node = mesh(
      parent,
      plane,
      keep(
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
          toneMapped: false,
        }),
      ),
      x,
      y,
      z,
    );
    node.scale.set(w, h, 1);
    return node;
  };
  const shadeCanvas = document.createElement("canvas");
  shadeCanvas.width = shadeCanvas.height = 64;
  const sc = shadeCanvas.getContext("2d");
  const fade = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, "rgba(0,20,16,.66)");
  fade.addColorStop(0.48, "rgba(0,20,16,.28)");
  fade.addColorStop(1, "rgba(0,20,16,0)");
  sc.fillStyle = fade;
  sc.fillRect(0, 0, 64, 64);
  const shade = keep(
    new THREE.MeshBasicMaterial({
      map: keep(new THREE.CanvasTexture(shadeCanvas)),
      transparent: true,
      depthWrite: false,
    }),
  );
  function shadow(parent, x, y, z, w, d) {
    const node = mesh(parent, plane, shade, x, y, z);
    node.rotation.x = -Math.PI / 2;
    node.scale.set(w, d, 1);
    return node;
  }
  const loader = new THREE.TextureLoader();
  const textures = [];
  const ready = Promise.all(
    [lender, borrower, logo].map(
      (url) =>
        new Promise((resolve, reject) => {
          const t = keep(loader.load(url, resolve, undefined, reject));
          t.colorSpace = THREE.SRGBColorSpace;
          textures.push(t);
        }),
    ),
  );
  const [man, woman, brand] = textures;
  function picture(parent, texture, w, h, x, y, z) {
    const material = keep(
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        alphaTest: 0.025,
        toneMapped: false,
        side: THREE.DoubleSide,
      }),
    );
    const node = mesh(parent, plane, material, x, y, z);
    node.scale.set(w, h, 1);
    return node;
  }
  function figure(parent, isLender, x, y, z, height) {
    shadow(parent, x, y + 0.009, z, height * 0.52, height * 0.27);
    return picture(
      parent,
      isLender ? man : woman,
      (height * (isLender ? 284 : 337)) / 766,
      height,
      x,
      y + height / 2,
      z,
    );
  }
  function coin(parent, x, y, z, r = 0.37) {
    const node = group(parent, x, y, z);
    const body = disc(node, r, 0.095, m.brass);
    body.rotation.x = Math.PI / 2;
    const face = disc(node, r * 0.88, 0.1, m.gold);
    face.rotation.x = Math.PI / 2;
    stamp(node, "₹", r * 1.1, r * 1.33, 0, 0, 0.054, "#775321");
    return node;
  }
  function page(parent, x, y, z, type = "ID") {
    const g = group(parent, x, y, z);
    box(g, 1.16, 1.44, 0.065, m.cream);
    box(g, 0.94, 0.23, 0.025, m.enamel, 0, 0.48, 0.045);
    stamp(g, type, 0.77, 0.19, 0, 0.48, 0.066, "#ffffff");
    [0, 0.22, -0.22].forEach((v, i) =>
      box(
        g,
        i === 2 ? 0.52 : 0.82,
        0.055,
        0.023,
        m.jade,
        i === 2 ? -0.15 : 0,
        v,
        0.05,
        0.02,
      ),
    );
    box(g, 0.25, 0.12, 0.03, m.brass, 0.3, -0.46, 0.05);
    return g;
  }
  function phone(parent, x, y, z, label, shade = m.enamel) {
    const g = group(parent, x, y, z);
    box(g, 0.96, 1.8, 0.15, m.rim, 0, 0, 0, 0.14);
    box(g, 0.9, 1.73, 0.1, m.dark, 0, 0, 0.07, 0.12);
    box(g, 0.79, 1.51, 0.04, shade, 0, 0, 0.13, 0.08);
    stamp(g, label, 0.62, 0.16, 0, 0.25, 0.156, "#ffffff");
    for (let i = 0; i < 3; i++)
      box(
        g,
        0.51 - 0.09 * i,
        0.038,
        0.026,
        m.cream,
        0,
        -0.08 - i * 0.15,
        0.153,
        0.012,
      );
    box(g, 0.2, 0.035, 0.026, m.ink, 0, 0.7, 0.156);
    return g;
  }
  const logoTile = (parent, w, x, y, z) =>
    picture(parent, brand, w, (w * 621) / 640, x, y, z);
  function dispose() {
    scene.clear();
    for (const resource of resources) resource.dispose();
  }
  const ownedGeometry = (parent, geometry, ...args) =>
    mesh(parent, keep(geometry), ...args);
  return {
    m,
    group,
    disc,
    box,
    line,
    stamp,
    shadow,
    figure,
    coin,
    page,
    phone,
    logoTile,
    dispose,
    ready,
    ownedGeometry,
  };
}
