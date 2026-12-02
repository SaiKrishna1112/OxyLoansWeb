import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const TWO_PI = Math.PI * 2;

function clamp01(value) {
  return value <= 0 ? 0 : value >= 1 ? 1 : value;
}

function smoothstep01(t) {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

/** Smooth bell-shaped phase envelope in [start, end] peaking between peakStart and peakEnd. */
function plateauEnvelope(phase, start, peakStart, peakEnd, end) {
  if (phase <= start || phase >= end) return 0;
  if (phase < peakStart) return smoothstep01((phase - start) / (peakStart - start));
  if (phase <= peakEnd) return 1;
  return smoothstep01((end - phase) / (end - peakEnd));
}

function createGlowSpriteTexture() {
  const size = 96;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.24, "rgba(255, 255, 255, 0.82)");
  grad.addColorStop(0.58, "rgba(255, 255, 255, 0.16)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createBeamTexture(rgb) {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const vert = ctx.createLinearGradient(0, h, 0, 0);
  vert.addColorStop(0, `rgba(${rgb}, 0.55)`);
  vert.addColorStop(0.55, `rgba(${rgb}, 0.16)`);
  vert.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = vert;
  ctx.beginPath();
  ctx.moveTo(w * 0.42, h);
  ctx.lineTo(w * 0.58, h);
  ctx.lineTo(w * 0.98, 0);
  ctx.lineTo(w * 0.02, 0);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createRupeeCoinTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(44, 40, 6, 64, 64, 62);
  grad.addColorStop(0, "#fff8d6");
  grad.addColorStop(0.45, "#f5c247");
  grad.addColorStop(0.86, "#cc8910");
  grad.addColorStop(1, "#8d5804");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, TWO_PI);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 248, 206, 0.92)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(64, 64, 50, 0, TWO_PI);
  ctx.stroke();

  ctx.fillStyle = "#6e4200";
  ctx.font = "900 58px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("₹", 64, 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.rect(x, y, w, h);
  }
}

/**
 * Generates high-contrast luxury dark-glass 3D holographic cards projected from phones.
 */
function createStoryCardTexture({
  tag,
  title,
  metric,
  subNote,
  bgTop,
  bgBottom,
  borderTint,
  accent,
  metricColor,
  glyph,
  visual = "bars",
}) {
  const w = 440;
  const h = 504;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Deep luxury glass card body
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, bgTop);
  bg.addColorStop(1, bgBottom);
  ctx.fillStyle = bg;
  drawRoundedRect(ctx, 10, 10, w - 20, h - 20, 40);
  ctx.fill();

  // Top-left specular sheen
  const sheen = ctx.createLinearGradient(10, 10, w * 0.72, h * 0.56);
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.2)");
  sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = sheen;
  drawRoundedRect(ctx, 10, 10, w - 20, h - 20, 40);
  ctx.fill();

  // Outer luminous border
  ctx.strokeStyle = borderTint;
  ctx.lineWidth = 4.5;
  drawRoundedRect(ctx, 10, 10, w - 20, h - 20, 40);
  ctx.stroke();

  // Top dynamic pill
  ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
  drawRoundedRect(ctx, w / 2 - 48, 25, 96, 8, 4);
  ctx.fill();

  // Emblem badge
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(74, 94, 28, 0, TWO_PI);
  ctx.fill();

  ctx.fillStyle = "#042017";
  ctx.font = "900 28px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(glyph, 74, 95);

  // Chapter tag
  ctx.fillStyle = "rgba(238, 250, 242, 0.9)";
  ctx.font = "800 20px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(tag, 118, 95);

  // Headline title
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 34px sans-serif";
  ctx.fillText(title, 38, 174);

  // Highlighted metric or status
  ctx.fillStyle = metricColor;
  ctx.font = metric.length > 14 ? "800 27px sans-serif" : "900 33px sans-serif";
  ctx.fillText(metric, 38, 224);

  // Inner glass visual module
  if (visual === "bars") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    drawRoundedRect(ctx, 36, 260, w - 72, 134, 20);
    ctx.fill();
    [0.36, 0.52, 0.7, 0.86, 1.0].forEach((ratio, idx) => {
      const bw = 46;
      const bh = Math.round(92 * ratio);
      ctx.fillStyle = idx >= 3 ? accent : "rgba(255, 255, 255, 0.32)";
      drawRoundedRect(ctx, 56 + idx * 68, 376 - bh, bw, bh, 9);
      ctx.fill();
    });
  } else if (visual === "kyc") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
    drawRoundedRect(ctx, 36, 262, w - 72, 128, 20);
    ctx.fill();
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, 56, 286, 68, 74, 15);
    ctx.fill();
    ctx.fillStyle = "#042017";
    ctx.font = "900 32px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✓", 90, 325);
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    ctx.font = "750 22px sans-serif";
    ctx.fillText("PAN & Aadhaar e-KYC", 142, 308);
    ctx.fillStyle = "rgba(224, 244, 234, 0.84)";
    ctx.font = "650 18.5px sans-serif";
    ctx.fillText("Bank profile verified", 142, 344);
  } else if (visual === "escrow") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
    drawRoundedRect(ctx, 36, 262, w - 72, 128, 20);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(78, 326);
    ctx.lineTo(w - 78, 326);
    ctx.stroke();
    ctx.fillStyle = "#b8f45a";
    ctx.beginPath();
    ctx.arc(78, 326, 15, 0, TWO_PI);
    ctx.fill();
    ctx.fillStyle = "#6ac2ff";
    ctx.beginPath();
    ctx.arc(w - 78, 326, 15, 0, TWO_PI);
    ctx.fill();
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, w / 2 - 64, 298, 128, 56, 28);
    ctx.fill();
    ctx.fillStyle = "#042017";
    ctx.font = "900 21px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ESCROW", w / 2, 328);
    ctx.textAlign = "left";
  } else {
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    drawRoundedRect(ctx, 36, 262, w - 72, 128, 20);
    ctx.fill();
    [0.9, 0.74, 0.82].forEach((ratio, idx) => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
      drawRoundedRect(ctx, 82, 288 + idx * 34, Math.round((w - 144) * ratio), 15, 7.5);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(60, 295 + idx * 34, 6.5, 0, TWO_PI);
      ctx.fill();
    });
  }

  // Bottom caption
  ctx.fillStyle = "rgba(235, 250, 240, 0.92)";
  ctx.font = "700 20px sans-serif";
  ctx.fillText(subNote, 38, 446);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Grounded 28-second WebGL storytelling stage synced with GSAP timeline:
 * - Holographic phone projection beams linking characters' hands to floating 3D UI cards.
 * - Luxury dark-glass 3D cards in open sky pockets per chapter.
 * - Whisper-soft baseline filament blooming into Escrow & Repayment pathways.
 * - Embossed ₹ gold coins smoothly arcing across the Escrow bridge in Connection & Completion.
 */
export default function ThreeHeroScene({
  scrollProgressRef,
  introProgressRef,
  storyProgressRef,
  isPaused,
  activeStage,
  reducedMotion,
}) {
  const mountRef = useRef(null);
  const pausedRef = useRef(isPaused);
  const syncRef = useRef(null);

  useEffect(() => {
    pausedRef.current = isPaused;
    syncRef.current?.();
  }, [isPaused, activeStage]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof window === "undefined") return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    const disposables = [];
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 100);
    camera.position.set(0, 0.08, 6.2);

    const lowPowerDevice =
      typeof navigator !== "undefined" &&
      ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
        window.innerWidth < 600);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPowerDevice ? 1.5 : 2));
    renderer.domElement.className = "oxy-three-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);

    // Cinematic emerald + warm gold + sapphire studio lighting
    const ambient = new THREE.AmbientLight(0xeafff2, 1.35);
    const emeraldKey = new THREE.DirectionalLight(0x49c964, 2.2);
    emeraldKey.position.set(-4.5, 3.2, 4.2);
    const sapphireKey = new THREE.DirectionalLight(0x2894f0, 2.1);
    sapphireKey.position.set(4.5, 1.8, 4.2);
    const studioRim = new THREE.DirectionalLight(0xfff7dd, 1.45);
    studioRim.position.set(0, 4.4, 4.8);
    const escrowGoldLight = new THREE.PointLight(0xf5bc42, 3.0, 14);
    escrowGoldLight.position.set(0, 0.25, 2.5);
    scene.add(ambient, emeraldKey, sapphireKey, studioRim, escrowGoldLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const spriteTex = createGlowSpriteTexture();
    const coinTex = createRupeeCoinTexture();
    const greenBeamTex = createBeamTexture("184, 244, 90");
    const blueBeamTex = createBeamTexture("106, 194, 255");
    if (spriteTex) disposables.push(spriteTex);
    if (coinTex) disposables.push(coinTex);
    if (greenBeamTex) disposables.push(greenBeamTex);
    if (blueBeamTex) disposables.push(blueBeamTex);

    // 1. Grounded architectural double-ring plinth halo under the Hub
    const outerFloorGeo = new THREE.RingGeometry(0.92, 0.99, 72);
    const outerFloorMat = new THREE.MeshBasicMaterial({
      color: 0xb8f45a,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const innerFloorGeo = new THREE.RingGeometry(0.68, 0.72, 64);
    const innerFloorMat = new THREE.MeshBasicMaterial({
      color: 0xf4bf42,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const floorRing = new THREE.Mesh(outerFloorGeo, outerFloorMat);
    floorRing.position.set(0, -1.04, -0.35);
    floorRing.rotation.x = -Math.PI / 2.25;
    const innerFloorRing = new THREE.Mesh(innerFloorGeo, innerFloorMat);
    innerFloorRing.position.copy(floorRing.position);
    innerFloorRing.rotation.copy(floorRing.rotation);
    stageGroup.add(floorRing, innerFloorRing);
    disposables.push(outerFloorGeo, outerFloorMat, innerFloorGeo, innerFloorMat);

    // 2. Holographic Projection Cones from both Smartphones to the 3D Floating Cards
    const beamGeo = new THREE.PlaneGeometry(0.64, 0.88);
    const lenderBeamMat = new THREE.MeshBasicMaterial({
      map: greenBeamTex,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const borrowerBeamMat = new THREE.MeshBasicMaterial({
      map: blueBeamTex,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const lenderBeam = new THREE.Mesh(beamGeo, lenderBeamMat);
    lenderBeam.position.set(-0.78, 0.44, 0.26);
    lenderBeam.rotation.z = -0.36;
    const borrowerBeam = new THREE.Mesh(beamGeo, borrowerBeamMat);
    borrowerBeam.position.set(0.76, 0.43, 0.26);
    borrowerBeam.rotation.z = 0.36;
    stageGroup.add(lenderBeam, borrowerBeam);
    disposables.push(beamGeo, lenderBeamMat, borrowerBeamMat);

    // 3. Smooth Glowing Escrow & Repayment Pathways (subtle architectural filament -> radiant bloom)
    const lenderCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-1.02, 0.2, 0.12),
      new THREE.Vector3(-0.56, 0.44, 0.28),
      new THREE.Vector3(-0.1, -0.14, 0.08)
    );
    const borrowerCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0.1, -0.14, 0.08),
      new THREE.Vector3(0.56, 0.44, 0.28),
      new THREE.Vector3(1.02, 0.18, 0.12)
    );
    const repaymentCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(1.0, -0.14, 0.16),
      new THREE.Vector3(0, -0.78, 0.36),
      new THREE.Vector3(-1.0, -0.14, 0.16)
    );

    const lenderPathGeo = new THREE.TubeGeometry(lenderCurve, 44, 0.017, 12, false);
    const borrowerPathGeo = new THREE.TubeGeometry(borrowerCurve, 44, 0.017, 12, false);
    const repaymentPathGeo = new THREE.TubeGeometry(repaymentCurve, 56, 0.014, 12, false);

    const makePathMat = (color) => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.9,
        metalness: 0.35,
        roughness: 0.2,
        transparent: true,
        opacity: 0.15,
      });
      disposables.push(mat);
      return mat;
    };

    const lenderPathMat = makePathMat(0xf5bf3f);
    const borrowerPathMat = makePathMat(0x52c3ff);
    const repaymentPathMat = makePathMat(0xb8f45a);

    const lenderPathMesh = new THREE.Mesh(lenderPathGeo, lenderPathMat);
    const borrowerPathMesh = new THREE.Mesh(borrowerPathGeo, borrowerPathMat);
    const repaymentPathMesh = new THREE.Mesh(repaymentPathGeo, repaymentPathMat);
    stageGroup.add(lenderPathMesh, borrowerPathMesh, repaymentPathMesh);
    disposables.push(lenderPathGeo, borrowerPathGeo, repaymentPathGeo);

    // Traveling glowing Escrow & Repayment energy packets
    const packetGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const createPacket = (color) => {
      const group = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });
      const core = new THREE.Mesh(packetGeo, mat);
      const haloMat = new THREE.SpriteMaterial({
        map: spriteTex,
        color,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(0.38, 0.38, 1);
      group.add(core, halo);
      stageGroup.add(group);
      disposables.push(mat, haloMat);
      return { group, mat, haloMat };
    };
    disposables.push(packetGeo);

    const escrowPacket = createPacket(0xffd768);
    const repaymentPacket = createPacket(0xb8f45a);

    // 4. Three Embossed Metallic ₹ Gold Coins arcing along the Escrow bridge
    const coinGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.022, 32);
    const coinRimMat = new THREE.MeshStandardMaterial({
      color: 0xf4bf42,
      emissive: 0x7d4c00,
      emissiveIntensity: 0.28,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0,
    });
    const coinFaceMat = new THREE.MeshStandardMaterial({
      map: coinTex,
      emissive: 0x5c3600,
      emissiveIntensity: 0.22,
      metalness: 0.65,
      roughness: 0.26,
      transparent: true,
      opacity: 0,
    });
    disposables.push(coinGeo, coinRimMat, coinFaceMat);

    const bridgeCoins = [0, 1, 2].map((idx) => {
      const mesh = new THREE.Mesh(coinGeo, [coinRimMat, coinFaceMat, coinFaceMat]);
      mesh.rotation.set(Math.PI / 2.2, 0.2, 0);
      stageGroup.add(mesh);
      return { mesh, offset: idx * 0.22 };
    });

    // 5. Luxury Frosted-Glass Floating 3D Story Cards + Soft Halo Backplates
    const cardGeo = new THREE.PlaneGeometry(0.63, 0.72);
    disposables.push(cardGeo);

    const LENDER_X = -0.55;
    const BORROWER_X = 0.51;
    const SIDE_Y = 0.87;
    const SIDE_Z = 0.44;

    const storyCardSpecs = [
      // Chapter 1: Discovery
      {
        side: "left",
        x: LENDER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.0, 0.03, 0.14, 0.165],
        tag: "1 · DISCOVERY",
        title: "Explore Lending",
        metric: "Up to 1.75%/mo*",
        subNote: "Verified borrower deals",
        bgTop: "rgba(7, 46, 35, 0.94)",
        bgBottom: "rgba(3, 24, 18, 0.96)",
        borderTint: "rgba(184, 244, 90, 0.72)",
        accent: "#b8f45a",
        metricColor: "#d9ff84",
        haloColor: 0x6ce87a,
        glyph: "₹",
        visual: "bars",
      },
      {
        side: "right",
        x: BORROWER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.0, 0.03, 0.14, 0.165],
        tag: "1 · DISCOVERY",
        title: "Need a Loan?",
        metric: "₹10K – ₹10L",
        subNote: "1–36 months tenure",
        bgTop: "rgba(10, 38, 68, 0.94)",
        bgBottom: "rgba(5, 22, 42, 0.96)",
        borderTint: "rgba(106, 194, 255, 0.72)",
        accent: "#6ac2ff",
        metricColor: "#9ee0ff",
        haloColor: 0x4fb8ff,
        glyph: "◎",
        visual: "rows",
      },

      // Chapter 2: Registration
      {
        side: "left",
        x: LENDER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.165, 0.195, 0.305, 0.332],
        tag: "2 · REGISTER",
        title: "Lender Profile",
        metric: "Citizens & NRIs",
        subNote: "Link bank & mandate",
        bgTop: "rgba(7, 46, 35, 0.94)",
        bgBottom: "rgba(3, 24, 18, 0.96)",
        borderTint: "rgba(184, 244, 90, 0.72)",
        accent: "#b8f45a",
        metricColor: "#d9ff84",
        haloColor: 0x6ce87a,
        glyph: "2",
        visual: "rows",
      },
      {
        side: "right",
        x: BORROWER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.165, 0.195, 0.305, 0.332],
        tag: "2 · APPLY",
        title: "Loan Request",
        metric: "Online Setup",
        subNote: "Amount, purpose & EMI",
        bgTop: "rgba(10, 38, 68, 0.94)",
        bgBottom: "rgba(5, 22, 42, 0.96)",
        borderTint: "rgba(106, 194, 255, 0.72)",
        accent: "#6ac2ff",
        metricColor: "#9ee0ff",
        haloColor: 0x4fb8ff,
        glyph: "2",
        visual: "rows",
      },

      // Chapter 3: Verification
      {
        side: "left",
        x: LENDER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.332, 0.362, 0.47, 0.498],
        tag: "3 · VERIFY",
        title: "Lender e-KYC",
        metric: "Identity Checked",
        subNote: "PAN & bank verified",
        bgTop: "rgba(7, 50, 44, 0.94)",
        bgBottom: "rgba(3, 26, 24, 0.96)",
        borderTint: "rgba(110, 244, 200, 0.76)",
        accent: "#6ef4c8",
        metricColor: "#a2ffe2",
        haloColor: 0x3ee8b5,
        glyph: "✓",
        visual: "kyc",
      },
      {
        side: "right",
        x: BORROWER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.332, 0.362, 0.47, 0.498],
        tag: "3 · VERIFY",
        title: "Borrower KYC",
        metric: "Docs Verified",
        subNote: "PAN · Aadhaar · 6m bank",
        bgTop: "rgba(10, 42, 72, 0.94)",
        bgBottom: "rgba(5, 24, 44, 0.96)",
        borderTint: "rgba(106, 212, 255, 0.76)",
        accent: "#6ad4ff",
        metricColor: "#a6e6ff",
        haloColor: 0x4fc3ff,
        glyph: "✓",
        visual: "kyc",
      },

      // Chapter 4: Assessment
      {
        side: "left",
        x: LENDER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.498, 0.528, 0.635, 0.662],
        tag: "4 · ASSESS",
        title: "Yield & Risk",
        metric: "Up to 24% p.a.*",
        subNote: "1.75%/mo · Not guaranteed",
        bgTop: "rgba(42, 34, 8, 0.95)",
        bgBottom: "rgba(22, 18, 4, 0.97)",
        borderTint: "rgba(245, 198, 86, 0.85)",
        accent: "#f5c656",
        metricColor: "#ffe494",
        haloColor: 0xf4bf42,
        glyph: "%",
        visual: "bars",
      },
      {
        side: "right",
        x: BORROWER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.498, 0.528, 0.635, 0.662],
        tag: "4 · ASSESS",
        title: "Eligibility",
        metric: "Credit Graded",
        subNote: "CIBIL · Income · DTI check",
        bgTop: "rgba(12, 38, 76, 0.94)",
        bgBottom: "rgba(6, 20, 44, 0.96)",
        borderTint: "rgba(122, 184, 255, 0.78)",
        accent: "#7ab8ff",
        metricColor: "#b4d8ff",
        haloColor: 0x5c9eff,
        glyph: "◎",
        visual: "rows",
      },

      // Chapter 5: Connection
      {
        side: "center",
        x: 0,
        y: 0.94,
        z: 0.36,
        window: [0.665, 0.695, 0.81, 0.835],
        tag: "5 · CONNECT",
        title: "One Platform",
        metric: "Aadhaar e-Sign",
        subNote: "ICICI Trustee Escrow",
        bgTop: "rgba(10, 52, 36, 0.96)",
        bgBottom: "rgba(5, 28, 20, 0.98)",
        borderTint: "rgba(210, 244, 66, 0.86)",
        accent: "#d2f442",
        metricColor: "#ffe48a",
        haloColor: 0xd2f442,
        glyph: "⇄",
        visual: "escrow",
      },

      // Chapter 6: Completion
      {
        side: "left",
        x: LENDER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.836, 0.865, 0.968, 1.0],
        tag: "6 · COMPLETE",
        title: "Track Payouts",
        metric: "Monthly Track",
        subNote: "e-NACH interest & principal",
        bgTop: "rgba(8, 48, 34, 0.94)",
        bgBottom: "rgba(4, 24, 18, 0.96)",
        borderTint: "rgba(184, 244, 90, 0.78)",
        accent: "#b8f45a",
        metricColor: "#d9ff84",
        haloColor: 0x6ce87a,
        glyph: "↗",
        visual: "bars",
      },
      {
        side: "right",
        x: BORROWER_X,
        y: SIDE_Y,
        z: SIDE_Z,
        window: [0.836, 0.865, 0.968, 1.0],
        tag: "6 · COMPLETE",
        title: "Disbursement*",
        metric: "Escrow Transfer",
        subNote: "*Subject to eligibility",
        bgTop: "rgba(8, 48, 56, 0.94)",
        bgBottom: "rgba(4, 24, 30, 0.96)",
        borderTint: "rgba(94, 234, 212, 0.78)",
        accent: "#5eead4",
        metricColor: "#a6fff0",
        haloColor: 0x3cd8c4,
        glyph: "₹",
        visual: "escrow",
      },
    ];

    const storyCards = storyCardSpecs.map((spec, idx) => {
      const tex = createStoryCardTexture(spec);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const haloMat = new THREE.SpriteMaterial({
        map: spriteTex,
        color: spec.haloColor,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      if (tex) disposables.push(tex);
      disposables.push(mat, haloMat);

      const group = new THREE.Group();
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(1.05, 1.15, 1);
      halo.position.z = -0.06;
      const mesh = new THREE.Mesh(cardGeo, mat);
      group.add(halo, mesh);
      group.position.set(spec.x, spec.y, spec.z);
      stageGroup.add(group);

      return { group, mesh, mat, haloMat, spec, phaseOffset: idx * 0.65 };
    });

    // 6. Calm Studio Bokeh Depth Field (26 soft motes)
    const particleCount = lowPowerDevice ? 16 : 26;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xf4bf42),
      new THREE.Color(0xb8f45a),
      new THREE.Color(0x52c3ff),
    ];

    for (let i = 0; i < particleCount; i += 1) {
      const angle = (i / particleCount) * TWO_PI * 2.5;
      const radius = 0.75 + ((i * 41) % 100) * 0.018;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.45 + 0.1;
      positions[i * 3 + 2] = (((i * 23) % 100) / 100 - 0.5) * 1.4;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.1,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pointsGeo, pointsMat);
    stageGroup.add(particles);
    disposables.push(pointsGeo, pointsMat);

    const updateSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      stageGroup.scale.setScalar(w < 500 ? 0.85 : 1);
      syncRef.current?.();
    };
    updateSize();

    const resizeObserver =
      typeof window.ResizeObserver === "function" ? new ResizeObserver(updateSize) : null;
    if (resizeObserver) resizeObserver.observe(container);
    window.addEventListener("resize", updateSize, { passive: true });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const finePointerMq = window.matchMedia(
      "(min-width: 901px) and (hover: hover) and (pointer: fine)"
    );
    const onPointerMove = (e) => {
      if (reducedMotion || !finePointerMq.matches) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.24;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * -0.14;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let onStage = true;
    const io =
      typeof window.IntersectionObserver === "function"
        ? new IntersectionObserver(
            ([entry]) => {
              onStage = entry.isIntersecting;
              syncFrames();
            },
            { threshold: 0.02 }
          )
        : null;
    if (io) io.observe(container);

    let rafId = 0;

    const renderFrame = (forcedPhase = null) => {
      const scrollT = scrollProgressRef?.current || 0;
      const introT = reducedMotion ? 1 : introProgressRef?.current ?? 1;
      const phase = forcedPhase !== null ? forcedPhase : storyProgressRef?.current ?? 0;

      const chVerify = plateauEnvelope(phase, 0.32, 0.37, 0.48, 0.53);
      const chAssess = plateauEnvelope(phase, 0.48, 0.53, 0.64, 0.67);
      const chConnect = plateauEnvelope(phase, 0.65, 0.7, 0.82, 0.86);
      const chComplete = plateauEnvelope(phase, 0.82, 0.86, 0.96, 1.0);

      const bridgeStrength = Math.max(chAssess * 0.35, chConnect, chComplete * 0.78);

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      camera.position.x = pointer.x;
      camera.position.y = 0.08 + pointer.y + scrollT * 0.32;
      camera.position.z = 6.2 - scrollT * 0.75;
      camera.lookAt(0, 0.05, 0);

      const reveal = smoothstep01((introT - 0.06) / 0.7);

      // Ground floor plinth breathes softly
      outerFloorMat.opacity = (0.18 + bridgeStrength * 0.22 + chVerify * 0.08) * reveal;
      innerFloorMat.opacity = (0.12 + chConnect * 0.24 + chComplete * 0.14) * reveal;
      floorRing.scale.setScalar(0.96 + bridgeStrength * 0.08);
      innerFloorRing.scale.setScalar(0.96 + chConnect * 0.1);

      // Holographic projection cones dim gracefully during center Connection chapter
      const sideBeamStrength = (1 - chConnect * 0.75) * reveal;
      lenderBeamMat.opacity = (0.16 + Math.sin(phase * TWO_PI * 6) * 0.04 + chAssess * 0.08) * sideBeamStrength;
      borrowerBeamMat.opacity = (0.16 + Math.cos(phase * TWO_PI * 6) * 0.04 + chVerify * 0.08) * sideBeamStrength;

      // Quiet baseline filament (0.14) blooms brightly in Connection & Completion
      lenderPathMat.opacity = (0.14 + bridgeStrength * 0.74) * reveal;
      borrowerPathMat.opacity = (0.14 + Math.max(chConnect * 0.72, chComplete * 0.82)) * reveal;
      repaymentPathMat.opacity = chComplete * 0.78 * reveal;

      // Escrow energy packet travels Lender -> Hub -> Borrower
      if (bridgeStrength > 0.05) {
        escrowPacket.group.visible = true;
        const flowT = ((phase - 0.64) / 0.36) * 2;
        const localT = flowT - Math.floor(flowT);
        const pos =
          localT < 0.5
            ? lenderCurve.getPoint(smoothstep01(localT * 2))
            : borrowerCurve.getPoint(smoothstep01((localT - 0.5) * 2));
        escrowPacket.group.position.copy(pos);
        escrowPacket.group.scale.setScalar((0.72 + bridgeStrength * 0.52) * reveal);
        escrowPacket.mat.opacity = bridgeStrength * 0.96;
        escrowPacket.haloMat.opacity = bridgeStrength * 0.85;
      } else {
        escrowPacket.group.visible = false;
      }

      // Repayment packet travels Borrower -> Hub -> Lender during Completion
      if (chComplete > 0.05) {
        repaymentPacket.group.visible = true;
        const retT = clamp01((phase - 0.83) / 0.15);
        repaymentPacket.group.position.copy(repaymentCurve.getPoint(smoothstep01(retT)));
        repaymentPacket.group.scale.setScalar((0.75 + chComplete * 0.45) * reveal);
        repaymentPacket.mat.opacity = chComplete * 0.95;
        repaymentPacket.haloMat.opacity = chComplete * 0.8;
      } else {
        repaymentPacket.group.visible = false;
      }

      // 3D Gold ₹ Coins arc gracefully across the Escrow bridge in chapters 4-6
      const coinAlpha = Math.max(chAssess * 0.45, chConnect, chComplete * 0.82) * reveal;
      coinRimMat.opacity = coinAlpha;
      coinFaceMat.opacity = coinAlpha;
      bridgeCoins.forEach((c, idx) => {
        c.mesh.visible = coinAlpha > 0.04;
        if (!c.mesh.visible) return;
        const rawT = (phase - 0.52) / 0.46 + c.offset * 0.45;
        const t = clamp01(rawT % 1);
        const pos =
          t < 0.5
            ? lenderCurve.getPoint(smoothstep01(t * 2))
            : borrowerCurve.getPoint(smoothstep01((t - 0.5) * 2));
        c.mesh.position.set(
          pos.x,
          pos.y + 0.12 + Math.sin(phase * TWO_PI * 2 + idx) * 0.04,
          pos.z + 0.12
        );
        c.mesh.rotation.y = Math.sin(phase * TWO_PI * 3 + idx * 1.4) * 0.65;
        c.mesh.scale.setScalar(0.86 + coinAlpha * 0.25);
      });

      // Floating 3D Story Cards + glowing halo backplates
      storyCards.forEach((card) => {
        const [w0, w1, w2, w3] = card.spec.window;
        const env = plateauEnvelope(phase, w0, w1, w2, w3);
        card.group.visible = env > 0.02;
        if (!card.group.visible) return;

        card.mat.opacity = env * 0.98 * reveal;
        card.haloMat.opacity = env * 0.34 * reveal;
        const breathY = Math.sin(phase * TWO_PI * 2 + card.phaseOffset) * 0.022;
        const liftY = (1 - env) * -0.07;
        card.group.position.set(card.spec.x, card.spec.y + breathY + liftY, card.spec.z);
        const inwardYaw = card.spec.side === "left" ? 0.11 : card.spec.side === "right" ? -0.11 : 0;
        card.group.rotation.set(
          Math.cos(phase * TWO_PI + card.phaseOffset) * 0.028,
          inwardYaw + Math.sin(phase * TWO_PI + card.phaseOffset) * 0.036,
          0
        );
        card.group.scale.setScalar((0.9 + env * 0.1) * reveal);
      });

      stageGroup.rotation.y = scrollT * 0.18 + pointer.x * 0.12;
      stageGroup.rotation.x = pointer.y * 0.08;
      escrowGoldLight.intensity = 2.4 + chVerify * 0.5 + chConnect * 1.8 + chComplete * 1.1;

      particles.rotation.z = phase * TWO_PI * 0.25;
      particles.rotation.y = Math.sin(phase * TWO_PI) * 0.12 + scrollT * 0.14;
      pointsMat.opacity = (0.28 + bridgeStrength * 0.18) * reveal;

      renderer.render(scene, camera);
    };

    function animate() {
      renderFrame(null);
      rafId = requestAnimationFrame(animate);
    }

    function syncFrames() {
      cancelAnimationFrame(rafId);
      if (!onStage || document.hidden) return;
      if (pausedRef.current || reducedMotion) renderFrame(null);
      else rafId = requestAnimationFrame(animate);
    }

    syncRef.current = syncFrames;
    document.addEventListener("visibilitychange", syncFrames);
    syncFrames();

    return () => {
      syncRef.current = null;
      document.removeEventListener("visibilitychange", syncFrames);
      cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      if (io) io.disconnect();
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("pointermove", onPointerMove);
      disposables.forEach((item) => item?.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, scrollProgressRef, introProgressRef, storyProgressRef]);

  return <div ref={mountRef} className="oxy-three-stage" aria-hidden="true" />;
}
