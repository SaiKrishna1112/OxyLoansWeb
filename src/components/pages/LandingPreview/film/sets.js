import * as THREE from "three";

const ease = (t) => THREE.MathUtils.smoothstep(t, 0, 1);
const mix = THREE.MathUtils.lerp;

function island(s, parent, x, radius) {
  const { disc, m } = s;
  disc(parent, radius * 0.8, 0.28, m.deep, x, -0.42);
  disc(parent, radius, 0.22, m.enamel, x, -0.24);
  disc(parent, radius * 1.005, 0.045, m.brass, x, -0.116);
  disc(parent, radius * 0.98, 0.12, m.jade, x, -0.05);
  disc(parent, radius * 0.87, 0.032, m.cream, x, 0.018);
}

function world(s, root) {
  const { group, disc, m } = s;
  const set = group(root);
  island(s, set, -2.48, 1.18);
  island(s, set, 2.48, 1.18);
  disc(set, 1.04, 0.3, m.deep, 0, -0.86);
  disc(set, 1.03, 0.065, m.brass, 0, -0.67);
  disc(set, 0.98, 0.17, m.enamel, 0, -0.56);
  const shore = disc(set, 3.62, 0.085, m.deep, 0, -0.99);
  shore.scale.z = 1.72;
  const inlet = disc(set, 3.54, 0.036, m.jade, 0, -0.93);
  inlet.scale.z = 1.66;
  const pier = group(set, 0, -0.47, 0);
  disc(pier, 0.66, 0.47, m.ink, 0, 0.17);
  disc(pier, 0.74, 0.08, m.brass, 0, 0.42);
  disc(pier, 0.72, 0.08, m.enamel, 0, 0.48);
  s.shadow(set, 0, 0.057, 0.12, 1.35, 0.82);
  // Terraced banks give the crossing a shoreline and a visible drop beneath the deck.
  for (const sign of [-1, 1]) {
    const bank = group(set, sign * 2.55, -0.48, -0.62);
    for (let i = 0; i < 3; i++)
      disc(
        bank,
        0.61 - i * 0.13,
        0.23,
        m.enamel,
        sign * i * 0.34,
        i * 0.15,
        -i * 0.24,
      );
  }
  return {
    positions: [-2.48, 2.48],
    floor: 0.045,
    figHeight: 2.63,
    actionY: 0.91,
    stage(i, p) {
      pier.scale.y =
        i === 4
          ? 1 - 0.72 * ease(p / 0.55)
          : i === 3
            ? 1 + 0.76 * ease(p / 0.3)
            : 1;
    },
  };
}

function filmSet(s, root) {
  const { group, box, m, line } = s;
  const set = group(root);
  const top = box(set, 7.65, 0.19, 2.52, m.ink, 0, -0.105, 0, 0.16);
  box(set, 7.48, 0.075, 2.35, m.brass, 0, -0.23, 0);
  box(set, 7.26, 0.21, 2.13, m.deep, 0, -0.35, 0);
  box(set, 3.35, 0.038, 1.65, m.enamel, 0, 0.004, 0.05, 0.1);
  const pools = [-1, 1].map((side) => {
    const light = new THREE.PointLight(side < 0 ? 0xffce88 : 0x99e8ff, 3, 6);
    light.position.set(side * 1.8, 2.2, 1.1);
    root.add(light);
    return light;
  });
  for (const x of [-3.38, 3.38]) {
    line(
      top,
      [
        [x, 0.11, 0.94],
        [x + 0.09, 0.11, 0.64],
        [x + 0.11, 0.11, 0.39],
      ],
      0.01,
      m.gold,
    );
  }
  return {
    positions: [-2.42, 2.42],
    floor: 0.014,
    figHeight: 2.7,
    actionY: 0.98,
    stage(i, p) {
      const focus = [0, 0.25, 1, 0.8, 0.48, 0.5][i];
      pools[0].intensity = 3.6 * (1 - focus) + 0.4 * p;
      pools[1].intensity = 3.6 * focus + 0.4 * p;
    },
  };
}

function mobileSet(s, root) {
  const { group, box, m, stamp } = s;
  const chassis = group(root);
  box(chassis, 7.65, 0.33, 3.1, m.rim, 0, -0.28, 0.02, 0.23);
  box(chassis, 7.52, 0.23, 2.99, m.dark, 0, -0.105, 0.02, 0.2);
  box(chassis, 7.21, 0.055, 2.71, m.enamel, 0, 0.023, 0.02, 0.16);
  box(chassis, 0.15, 0.045, 0.7, m.ink, -3.34, 0.06, 0);
  box(chassis, 0.88, 0.055, 0.05, m.white, 0, 0.059, 1.23);
  [1.2, 0.64].forEach((z) =>
    box(chassis, 0.08, 0.12, 0.38, m.rim, 3.83, -0.22, z),
  );
  const home = stamp(chassis, "OXYLOANS", 1.03, 0.2, 0, -0.2, 1.59, "#14423a");
  home.rotation.x = -0.08;
  // A camera aperture beneath the display opens to expose the verification module.
  const blades = [],
    rails = [];
  for (let i = 0; i < 6; i++) {
    const wheel = group(chassis, 0, 0.09, 0);
    wheel.rotation.y = (i * Math.PI) / 3;
    const leaf = box(wheel, 0.56, 0.036, 0.24, m.jade, 0.75, 0, 0);
    blades.push(leaf);
  }
  for (const side of [-1, 1]) {
    const route = group(chassis, 0, 0.084, 0.48);
    box(route, 1.9, 0.02, 0.028, m.light, side * 0.96, 0, 0);
    rails.push(route);
  }
  return {
    positions: [-2.4, 2.4],
    floor: 0.12,
    figHeight: 2.45,
    actionY: 0.94,
    stage(i, p) {
      const open = i === 2 ? Math.sin(p * Math.PI) : 0;
      blades.forEach((blade) => {
        blade.position.x = 0.73 + 0.3 * open;
        blade.rotation.y = -0.3 - 0.7 * open;
      });
      rails.forEach((rail) => {
        rail.visible = i >= 4;
        rail.scale.x = i === 4 ? ease(p / 0.72) : 1;
      });
    },
  };
}

function discovery(s, g, edition) {
  const { group, phone, disc, m, line } = s;
  const left = phone(g, -0.52, 0, 0.04, "LEND");
  const right = phone(g, 0.52, 0.07, -0.05, "BORROW", m.blue);
  const base = group(g, 0, -0.85, 0);
  if (edition === "mobile") disc(base, 1.06, 0.13, m.rim);
  else
    line(
      base,
      [
        [-0.8, 0, 0],
        [0, -0.1, 0.14],
        [0.82, 0, 0],
      ],
      0.045,
      m.brass,
    );
  return (p) => {
    left.rotation.set(-0.1, -0.27 + 0.14 * p, -0.12 + 0.07 * p);
    right.rotation.set(-0.1, 0.27 - 0.14 * p, 0.12 - 0.07 * p);
    left.position.y = 0.08 * ease(p);
    right.position.y = 0.07 + 0.15 * ease(p);
  };
}

function onboarding(s, g, edition) {
  const { group, phone, page, box, m } = s;
  const device = phone(g, -0.47, -0.12, 0.18, "JOIN");
  const form = page(g, 0.22, 0, 0, "REQUEST");
  const second = page(g, 0.6, -0.02, -0.18, "PROFILE");
  const pen = group(g, 0.65, 0.14, 0.26);
  box(pen, 0.092, 0.76, 0.1, m.brass);
  box(pen, 0.057, 0.19, 0.06, m.ink, 0, -0.4, 0);
  return (p) => {
    const open = ease(p / 0.75);
    device.rotation.set(-0.12, -0.24, edition === "short" ? -0.28 : -0.14);
    form.position.set(0.12 + 0.2 * open, -0.14 + 0.55 * open, 0.04);
    form.rotation.z = mix(-0.18, 0.02, open);
    second.rotation.z = mix(-0.12, -0.26, open);
    second.position.set(0.26 + 0.43 * open, 0.05 + 0.35 * open, -0.16);
    pen.rotation.z = -0.55;
    pen.position.x = 0.5 + 0.32 * ease((p - 0.28) / 0.46);
    pen.position.y = 0.19 + 0.07 * Math.sin(10 * p);
  };
}

function verification(s, g, edition) {
  const { group, page, box, m, disc } = s;
  const dock = group(g, 0, -0.65, 0);
  box(dock, 2.13, 0.24, 0.97, m.ink);
  box(dock, 1.8, 0.055, 0.62, m.jade, 0, 0.143, 0);
  const sheet = page(g, 0, 0.25, 0, "IDENTITY");
  const scanner = group(g, 0, 0.5, 0.16);
  box(scanner, 1.39, 0.064, 0.1, m.light);
  for (const x of [-0.73, 0.73])
    box(scanner, 0.11, 0.18, 0.15, m.brass, x, 0, 0);
  const mark = disc(g, 0.14, 0.06, m.enamel, 0.36, -0.08, 0.08);
  mark.rotation.x = Math.PI / 2;
  return (p) => {
    const scan = ease((p - 0.11) / 0.68);
    sheet.position.y = -0.01 + 0.33 * ease(p / 0.28);
    scanner.position.y = 0.79 - 1.04 * scan;
    scanner.rotation.z = edition === "short" ? -0.025 : 0;
    mark.visible = p > 0.72;
  };
}

function review(s, g, edition) {
  const { group, coin, page, box, m, disc, line } = s;
  const scales = group(g, 0, -0.44, 0);
  disc(scales, 0.45, 0.16, m.enamel);
  box(scales, 0.105, 1.21, 0.12, m.brass, 0, 0.62, 0);
  const beam = group(scales, 0, 1.14, 0);
  box(beam, 2.5, 0.085, 0.095, m.gold);
  const pans = [];
  for (const sign of [-1, 1]) {
    const pan = group(beam, sign * 1.03, 0, 0);
    pans.push(pan);
    line(
      pan,
      [
        [-0.35, -0.58, 0],
        [0, 0, 0],
        [0.35, -0.58, 0],
      ],
      0.017,
      m.brass,
    );
    disc(pan, 0.46, 0.07, m.brass, 0, -0.6, 0);
  }
  const token = coin(pans[0], 0, -0.32, 0.05, 0.29);
  const terms = page(pans[1], 0, -0.26, 0.04, "TERMS");
  terms.scale.setScalar(0.47);
  return (p) => {
    beam.rotation.z =
      0.12 - 0.19 * ease(p / 0.68) + 0.07 * ease((p - 0.68) / 0.32);
    pans.forEach((pan) => (pan.rotation.z = -beam.rotation.z));
    token.rotation.y = 0.35 + 0.65 * ease(p);
    terms.rotation.z = edition === "mobile" ? -0.16 : -0.09;
  };
}

// An arched masonry span with a genuine opening through the underside.
function arch(s, parent, width, height) {
  const shape = new THREE.Shape();
  const half = width / 2;
  shape.moveTo(-half, 0);
  shape.lineTo(-half, height);
  shape.lineTo(half, height);
  shape.lineTo(half, 0);
  shape.lineTo(half * 0.86, 0);
  shape.bezierCurveTo(
    half * 0.61,
    height * 1.02,
    -half * 0.61,
    height * 1.02,
    -half * 0.86,
    0,
  );
  shape.closePath();
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.47,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.032,
    bevelSegments: 2,
    curveSegments: 20,
  });
  s.ownedGeometry(parent, geom, s.m.jade, 0, 0, -0.23);
  s.box(parent, width + 0.04, 0.085, 0.61, s.m.brass, 0, height + 0.025, 0);
}

function crossing(s, g, edition) {
  const { group, box, line, logoTile, m } = s;
  const halves = [];
  for (const sign of [-1, 1]) {
    const span = group(g, sign * 1.04, -1, 0);
    if (edition === "world") {
      arch(s, span, 2.05, 0.62);
      const mastX = sign * 0.73;
      for (const z of [-0.26, 0.26]) {
        box(span, 0.105, 0.85, 0.11, m.enamel, mastX, 1.03, z);
        box(span, 0.135, 0.075, 0.14, m.gold, mastX, 1.47, z);
        for (const reach of [-0.72, -0.18, 0.38, 0.98]) {
          line(
            span,
            [
              [mastX, 1.41, z],
              [sign * reach, 0.71, z],
            ],
            0.011,
            m.gold,
          );
        }
        box(span, 2.01, 0.035, 0.027, m.light, 0, 0.69, z);
      }
    } else if (edition === "short") {
      box(span, 1.78, 0.09, 0.91, m.cream, 0, 0.38, 0, 0.035);
      for (const z of [-0.2, 0, 0.19])
        box(span, 0.96, 0.014, 0.027, m.jade, 0, 0.442, z);
    } else {
      box(span, 2.02, 0.14, 0.45, m.ink, 0, 0.58, 0);
      for (const z of [-0.17, 0.17])
        box(span, 2.02, 0.04, 0.037, m.light, 0, 0.669, z);
      for (let i = 0; i < 3; i++)
        box(span, 0.12, 0.03, 0.18, m.brass, (i - 1) * 0.48, 0.67, 0);
    }
    halves.push(span);
  }
  const seal = logoTile(g, 1.42, 0, 0.55, 0);
  const press = group(g, 0, 0, 0.34);
  if (edition === "short") {
    s.disc(press, 0.26, 0.12, m.brass);
    s.disc(press, 0.095, 0.38, m.deep, 0, 0.23);
    s.disc(press, 0.22, 0.11, m.enamel, 0, 0.46);
  }
  const filaments = [-1, 1].map((sign) =>
    line(
      g,
      [
        [0, -0.28, 0.03],
        [sign * 0.55, -0.16, 0.03],
        [sign * 1.25, 0.06, -0.02],
        [sign * 2.04, -0.04, -0.1],
      ],
      0.023,
      m.light,
    ),
  );
  return (p) => {
    const k = ease((p - 0.02) / 0.58);
    halves.forEach((span, i) => {
      const side = i === 0 ? -1 : 1;
      span.position.x = side * (1.02 + 0.43 * (1 - k));
      span.rotation.z = side * (1 - k) * 0.28;
      span.position.y = -1 + 0.25 * k;
    });
    seal.position.y = 0.18 + 0.48 * ease((p - 0.27) / 0.54);
    seal.rotation.y = 0.2 * (1 - k);
    if (edition === "short") {
      press.position.set(
        0.27,
        0.4 - 0.68 * ease(p / 0.47) + 0.91 * ease((p - 0.49) / 0.42),
        0.34,
      );
      press.scale.setScalar(1 - ease((p - 0.72) / 0.26));
      seal.visible = p > 0.49;
    }
    filaments.forEach(
      (l) => (l.scale.x = Math.max(0.001, ease((p - 0.48) / 0.47))),
    );
  };
}

function tracking(s, g, edition) {
  const { group, box, logoTile, page, coin, line, m } = s;
  const ledger = page(g, -0.86, 0.12, 0, "LEDGER");
  ledger.rotation.y = 0.18;
  const platform = logoTile(g, 1.26, 0.36, 0.42, -0.24);
  const rail = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.87, -0.51, 0.18),
    new THREE.Vector3(0.02, -0.65, 0.49),
    new THREE.Vector3(0.96, -0.43, 0.24),
    new THREE.Vector3(1.35, -0.14, 0.02),
  ]);
  line(
    g,
    rail.points.map((p) => p.toArray()),
    0.045,
    m.brass,
  );
  const token = coin(g, 0, 0, 0, 0.22);
  const bars = group(g, -0.86, -0.01, 0.085);
  for (let i = 0; i < 3; i++)
    box(bars, 0.59 - i * 0.09, 0.055, 0.025, m.enamel, 0, 0.15 - i * 0.19, 0);
  return (p) => {
    token.position.copy(rail.getPoint(ease((p - 0.04) / 0.68)));
    token.rotation.y = 0.34 + 0.75 * p;
    bars.scale.y = 0.3 + 0.7 * ease((p - 0.45) / 0.41);
    platform.rotation.y = 0.09 * (1 - p);
    ledger.rotation.z = edition === "short" ? -0.09 : 0;
  };
}

const builders = [
  discovery,
  onboarding,
  verification,
  review,
  crossing,
  tracking,
];
const cameras = {
  world: [
    [1.0, 3.65, 9.2],
    [0.8, 3.05, 8.6],
    [0.25, 2.65, 7.65],
    [-0.85, 3.1, 8.05],
    [-1.25, 3.6, 8.9],
    [0.78, 3.25, 9.05],
  ],
  short: [
    [-2.2, 1.86, 5.35],
    [2.35, 1.94, 5.3],
    [1.25, 2.85, 4.35],
    [-2.4, 2.32, 5.75],
    [-0.94, 3.4, 6.45],
    [0.2, 2.2, 8.4],
  ],
  mobile: [
    [1.5, 5.2, 8.4],
    [1.05, 4.3, 7.65],
    [-1.4, 4.2, 6.8],
    [-1.05, 4.4, 7.45],
    [0.82, 5.04, 8.3],
    [1.48, 4.6, 8.72],
  ],
};
const looks = {
  world: [
    [0, 1.05],
    [0, 1.04],
    [0, 1.0],
    [0, 0.97],
    [0, 0.92],
    [0, 1.02],
  ],
  short: [
    [-1.76, 1.45],
    [1.55, 1.38],
    [0.38, 1.05],
    [-1.32, 1.24],
    [0, 1.03],
    [0, 1.15],
  ],
  mobile: [
    [0, 0.93],
    [0, 0.95],
    [0, 0.9],
    [0, 0.92],
    [0, 0.83],
    [0, 0.94],
  ],
};

export function buildSet(studio, scene, edition) {
  const s = studio;
  const root = s.group(scene);
  const set = { world, short: filmSet, mobile: mobileSet }[edition](s, root);
  const figures = set.positions.map((x, i) =>
    s.figure(root, i === 0, x, set.floor, -0.1, set.figHeight),
  );
  const shots = builders.map((build) => {
    const node = s.group(root, 0, set.actionY, 0.14);
    const animate = build(s, node, edition);
    return { node, animate };
  });
  const cam = new THREE.Vector3();
  const aim = new THREE.Vector3();
  return (camera, index, p, aspect, turn) => {
    const prior = (index + 5) % 6;
    const blend = index === 0 ? 1 : ease(p / 0.22);
    set.stage?.(index, p);
    shots.forEach(({ node, animate }, i) => {
      const entering = i === index;
      const amount = entering ? blend : i === prior ? 1 - blend : 0;
      node.visible = amount > 0.002;
      if (!node.visible) return;
      const scale = (edition === "short" ? 1.1 : 1) * amount;
      node.scale.setScalar(scale);
      node.position.y = set.actionY - (1 - amount) * 0.24;
      if (edition === "short") {
        // Cut from the lender's handset to the borrower's application, then to a document insert.
        node.position.x = [-0.92, 0.82, 0.38, -0.76, 0, 0][i];
      }
      animate(entering ? p : 1);
    });
    const poses = cameras[edition],
      targets = looks[edition];
    const move = ease(p / 0.84);
    const pos = poses[index],
      last = poses[prior],
      look = targets[index],
      lastLook = targets[prior];
    const t = edition === "short" ? ease(p / 0.36) : move;
    cam.set(
      mix(last[0], pos[0], t),
      mix(last[1], pos[1], t),
      mix(last[2], pos[2], t),
    );
    aim.set(mix(lastLook[0], look[0], t), mix(lastLook[1], look[1], t), 0);
    if (edition === "mobile") {
      cam.x += turn * 1.35;
      cam.y += turn * 0.17;
    }
    // Widen the framing at narrow aspect ratios without stretching the artwork.
    cam
      .sub(aim)
      .multiplyScalar(Math.max(1, 1.68 / aspect))
      .add(aim);
    camera.position.copy(cam);
    camera.lookAt(aim);
    for (const f of figures)
      f.rotation.y =
        Math.atan2(cam.x - f.position.x, cam.z - f.position.z) * 0.55;
  };
}
