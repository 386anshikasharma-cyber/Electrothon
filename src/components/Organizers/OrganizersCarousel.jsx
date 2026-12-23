"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { norwester, orewa } from "@/app/fonts";
import { assetPath } from "@/lib/assetPath";
import styles from "./OrganizersCarousel.module.css";

export const TEAM_MEMBERS = [
  { name: "Abhinav Mishra", tag: "ORGANIZER", image: "/images/team/third_year/Abhinav Mishra.webp", focusX: 0.5, focusY: 0.25, zoom: 1.0 },
  { name: "Aditya Kumar", tag: "ORGANIZER", image: "/images/team/third_year/Aditya Kumar.webp", focusX: 0.45, focusY: 0.15, zoom: 1.0 },
  { name: "Archita Agrawal", tag: "ORGANIZER", image: "/images/team/third_year/Archita Agrawal.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Arpit Tyagi", tag: "ORGANIZER", image: "/images/team/third_year/Arpit Tyagi.webp", focusX: 0.5, focusY: 0.08, zoom: 1.0 },
  { name: "Arya Thakur", tag: "ORGANIZER", image: "/images/team/third_year/Arya Thakur.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Gauri Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Gauri Sharma.webp", focusX: 0.5, focusY: 0.56, zoom: 1.55 },
  { name: "Kaustav Rana", tag: "ORGANIZER", image: "/images/team/third_year/Kaustav Rana.webp", focusX: 0.46, focusY: 0.22, zoom: 1.0 },
  { name: "Manan Gupta", tag: "ORGANIZER", image: "/images/team/third_year/Manan Gupta.webp", focusX: 0.5, focusY: 0.55, zoom: 1.32 },
  { name: "Medha Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Medha Sharma.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Nishita Gupta", tag: "ORGANIZER", image: "/images/team/third_year/Nishita Gupta.webp", focusX: 0.5, focusY: 0.26, zoom: 1.0 },
  { name: "Peeyush Gautam", tag: "ORGANIZER", image: "/images/team/third_year/Peeyush Gautam.webp", focusX: 0.5, focusY: 0.34, zoom: 1.0 },
  { name: "Prakul Chandra", tag: "ORGANIZER", image: "/images/team/third_year/Prakul Chandra.webp", focusX: 0.5, focusY: 0.6, zoom: 1.15 },
  { name: "Pratham Lodha", tag: "ORGANIZER", image: "/images/team/third_year/Pratham Lodha.webp", focusX: 0.62, focusY: 0.94, zoom: 1.85 },
  { name: "Pyla Avaneesh", tag: "ORGANIZER", image: "/images/team/third_year/Pyla Avaneesh.webp", focusX: 0.52, focusY: 0.28, zoom: 1.0 },
  { name: "Rijul Rangta", tag: "ORGANIZER", image: "/images/team/third_year/Rijul Rangta.webp", focusX: 0.5, focusY: 0.65, zoom: 1.25 },
  { name: "Ronak Dotasara", tag: "ORGANIZER", image: "/images/team/third_year/Ronak Dotasara.webp", focusX: 0.46, focusY: 0.44, zoom: 1.1 },
  { name: "Vaishali Bhatt", tag: "ORGANIZER", image: "/images/team/third_year/Vaishali Bhatt.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Vaishnavi Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Vaishnavi Sharma.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Vanni Chauhan", tag: "ORGANIZER", image: "/images/team/third_year/Vanni Chauhan.webp", focusX: 0.5, focusY: 0.85, zoom: 1.5 },
  { name: "Vanya Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Vanya Sharma.webp", focusX: 0.5, focusY: 0.54, zoom: 1.25 },
  { name: "Vidhi Chadha", tag: "ORGANIZER", image: "/images/team/third_year/Vidhi Chadha.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Vyom Pant", tag: "ORGANIZER", image: "/images/team/third_year/Vyom Pant.webp", focusX: 0.5, focusY: 0.0, zoom: 1.0 },
  { name: "Yash Verma", tag: "ORGANIZER", image: "/images/team/third_year/Yash Verma.webp", focusX: 0.5, focusY: 0.92, zoom: 1.45 },
  { name: "Harsh Verma", tag: "ORGANIZER", image: "/images/team/third_year/harsh-verma.webp", focusX: 0.5, focusY: 0.72, zoom: 1.35 },
  { name: "Shreya", tag: "ORGANIZER", image: "/images/team/third_year/shreya.webp", focusX: 0.5, focusY: 0.05, zoom: 1.0 },
  { name: "Aditya Kumar", tag: "ORGANIZER", image: "/images/team/second_year/Aditya Kumar.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Ajay Vyas", tag: "ORGANIZER", image: "/images/team/second_year/Ajay Vyas.webp", focusX: 0.5, focusY: 0.25, zoom: 1.0 },
  { name: "Ananya Rana", tag: "ORGANIZER", image: "/images/team/second_year/Ananya Rana.webp", focusX: 0.5, focusY: 0.48, zoom: 1.25 },
  { name: "Anshika", tag: "ORGANIZER", image: "/images/team/second_year/Anshika.webp", focusX: 0.5, focusY: 0.04, zoom: 1.0 },
  { name: "Ashmit", tag: "ORGANIZER", image: "/images/team/second_year/Ashmit.webp", focusX: 0.5, focusY: 0.08, zoom: 1.0 },
  { name: "Harshal Sapra", tag: "ORGANIZER", image: "/images/team/second_year/Harshal Sapra.webp", focusX: 0.5, focusY: 0.15, zoom: 1.0 },
  { name: "Khushbu Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Khushbu Sharma.webp", focusX: 0.5, focusY: 0.42, zoom: 1.18 },
  { name: "Magizhan", tag: "ORGANIZER", image: "/images/team/second_year/Magizhan.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Manvitha", tag: "ORGANIZER", image: "/images/team/second_year/Manvitha.webp", focusX: 0.5, focusY: 0.24, zoom: 1.0 },
  { name: "Mayank Suryavanshi", tag: "ORGANIZER", image: "/images/team/second_year/Mayank Suryavanshi.webp", focusX: 0.5, focusY: 0.14, zoom: 1.0 },
  { name: "Neha", tag: "ORGANIZER", image: "/images/team/second_year/Neha.webp", focusX: 0.5, focusY: 0.0, zoom: 1.0 },
  { name: "Nishank", tag: "ORGANIZER", image: "/images/team/second_year/Nishank.webp", focusX: 0.5, focusY: 0.22, zoom: 1.0 },
  { name: "Paarth Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Paarth Sharma.webp", focusX: 0.5, focusY: 0.06, zoom: 1.0 },
  { name: "Parth Sandhu", tag: "ORGANIZER", image: "/images/team/second_year/Parth Sandhu.webp", focusX: 0.44, focusY: 0.22, zoom: 1.0 },
  { name: "Parth Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Parth Sharma.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Piyush", tag: "ORGANIZER", image: "/images/team/second_year/Piyush.webp", focusX: 0.5, focusY: 0.6, zoom: 1.25 },
  { name: "Prishu", tag: "ORGANIZER", image: "/images/team/second_year/Prishu.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Sangram", tag: "ORGANIZER", image: "/images/team/second_year/Sangram.webp", focusX: 0.5, focusY: 0.24, zoom: 1.0 },
  { name: "Shivam Kishor", tag: "ORGANIZER", image: "/images/team/second_year/Shivam Kishor.webp", focusX: 0.5, focusY: 0.85, zoom: 1.38 },
  { name: "Shivansh Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Shivansh Sharma.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Sumit Verma", tag: "ORGANIZER", image: "/images/team/second_year/Sumit Verma.webp", focusX: 0.5, focusY: 0.15, zoom: 1.0 },
  { name: "Vaibhav Kewalramani", tag: "ORGANIZER", image: "/images/team/second_year/Vaibhav Kewalramani.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Vansh Thakur", tag: "ORGANIZER", image: "/images/team/second_year/Vansh Thakur.webp", focusX: 0.5, focusY: 0.54, zoom: 1.2 },
];

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Spawn anchors sampled from actual twilight sakura branches (left%, top%, driftVw)
const PETAL_SPAWNS = [
  [24.2, 0.1, 13.8],  [12.1, 34.6, 8.7],  [16.4, 1.3, 9.9],   [36.8, 11.1, 8.3],
  [36.3, 1.9, 16.4],  [10.0, 17.0, 11.9], [35.7, 0.9, 12.8],  [17.7, 24.8, 13.0],
  [11.5, 10.3, 8.7],  [23.8, 13.6, 17.5], [13.4, 39.0, 11.0], [21.2, 7.1, 9.7],
  [23.9, 0.8, 16.0],  [21.4, 28.4, 8.2],  [68.6, 5.9, -16.5], [92.8, 11.1, -8.5],
  [85.2, 15.3, -10.0],[89.3, 6.2, -11.1], [86.9, 9.7, -12.2], [86.3, 19.9, -14.5],
  [89.0, 16.3, -14.0],[85.8, 17.3, -13.8],[86.2, 25.7, -15.2],[96.4, 2.0, -13.9],
];

const BG_IMG_ASPECT = 1920 / 1080;

function syncPetalSpawns(sectionEl, layerEl) {
  if (!sectionEl || !layerEl) return;
  const W = sectionEl.clientWidth;
  const H = sectionEl.clientHeight;
  if (!W || !H) return;

  const bgW = W * 1.04;
  const bgH = H * 1.04;
  let drawW;
  let drawH;
  if (bgW / bgH > BG_IMG_ASPECT) {
    drawW = bgW;
    drawH = bgW / BG_IMG_ASPECT;
  } else {
    drawH = bgH;
    drawW = bgH * BG_IMG_ASPECT;
  }
  const originX = (bgW - drawW) * 0.5 - W * 0.02;
  const originY = (bgH - drawH) * 0.48 - H * 0.02;

  const children = layerEl.children;
  for (let i = 0; i < children.length && i < PETAL_SPAWNS.length; i++) {
    const [uPct, vPct, driftVw] = PETAL_SPAWNS[i];
    const px = originX + (uPct / 100) * drawW;
    const py = originY + (vPct / 100) * drawH;
    const leftPct = (px / W) * 100;
    const topPct = (py / H) * 100;
    const el = children[i];
    if (leftPct < -10 || leftPct > 110 || topPct < -4 || topPct > 86) {
      el.style.display = "none";
      continue;
    }
    el.style.display = "";
    el.style.left = `${leftPct.toFixed(2)}%`;
    el.style.top = `${topPct.toFixed(2)}%`;
    el.style.setProperty("--petal-fall", `${Math.max(38, 104 - topPct).toFixed(1)}vh`);
    const scaleX = W < 768 ? 0.65 : 1;
    el.style.setProperty("--petal-drift", `${(driftVw * scaleX).toFixed(1)}vw`);
  }
}

function buildPetals() {
  const rand = createSeededRandom(20260909);
  return PETAL_SPAWNS.map(([leftPct, topPct, driftVw], idx) => {
    const size = 8.5 + rand() * 5.5;
    const fallVh = Math.max(46, 104 - topPct);
    const duration = (9.5 + (fallVh / 95) * 6.5 + rand() * 2.5).toFixed(2);
    return {
      "--petal-left": `${leftPct.toFixed(1)}%`,
      "--petal-top": `${topPct.toFixed(1)}%`,
      "--petal-size": `${size.toFixed(2)}px`,
      "--petal-opacity": (0.72 + rand() * 0.22).toFixed(3),
      "--petal-duration": `${duration}s`,
      "--petal-delay": `${(-((idx * 1.43 + rand() * 1.2) % 16)).toFixed(2)}s`,
      "--petal-drift": `${driftVw.toFixed(1)}vw`,
      "--petal-fall": `${fallVh.toFixed(1)}vh`,
      "--petal-rotation": `${(rand() * 360).toFixed(2)}deg`,
    };
  });
}

const PETALS = buildPetals();

const VERTEX_SHADER = `
  uniform float uSlotOffset;
  uniform float uPitch;
  uniform float uDist0;
  uniform float uActiveLift;
  varying vec2 vUv;
  varying float vCenterDist;

  void main() {
    vUv = uv;
    float u = uSlotOffset + position.x / uPitch;
    float u2 = u * u;

    // Convex curved panoramic horizon matching the reference video (edge-to-edge desktop & ultrawide)
    float dzScale = 1.0 + (0.24 * u2) / (1.0 + 0.10 * u2);
    float zWorld = -uDist0 * (dzScale - 1.0) + uActiveLift * exp(-u2 * 4.5);
    float xWorld = u * uPitch * (1.0 + 0.095 * u2 / (1.0 + 0.065 * u2));

    vCenterDist = abs(uSlotOffset);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(xWorld, position.y, zWorld, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform vec2 uCardSize;
  uniform float uRadius;
  varying vec2 vUv;
  varying float vCenterDist;

  void main() {
    vec4 tex = texture2D(uMap, vUv);

    // Borderless SDF rounded corners (zero golden or decorative border)
    vec2 p = (vUv - 0.5) * uCardSize;
    vec2 halfBox = uCardSize * 0.5 - vec2(uRadius);
    vec2 q = abs(p) - halfBox;
    float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
    float cornerMask = 1.0 - smoothstep(-0.008, 0.008, dist);

    float fogFactor = smoothstep(0.95, 4.80, vCenterDist);
    vec3 fogColor = vec3(0.22, 0.18, 0.32);
    vec3 blendedRgb = mix(tex.rgb, fogColor, fogFactor * 0.28);
    float alpha = cornerMask * smoothstep(5.45, 4.75, vCenterDist);

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(blendedRgb, alpha);
  }
`;

function wrapSigned(delta, total) {
  return (((delta % total) + total + total / 2) % total) - total / 2;
}

/**
 * Renders a borderless nocturnal-blended organizer card onto a CanvasTexture.
 * Displays ONLY the ORGANIZER tag and OREWA Name at the bottom with a vermilion ink accent.
 */
function createOrganizerCardTexture(member, imageEl, orewaFamily, maxAnisotropy = 4) {
  const w = 384;
  const h = 648;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d");

  const baseGrad = g.createLinearGradient(0, 0, 0, h);
  baseGrad.addColorStop(0, "#231d42");
  baseGrad.addColorStop(0.55, "#2f254f");
  baseGrad.addColorStop(1, "#16112b");
  g.fillStyle = baseGrad;
  g.fillRect(0, 0, w, h);

  if (imageEl && imageEl.naturalWidth > 0) {
    const zoom = member.zoom ?? 1.0;
    const fx = member.focusX ?? 0.5;
    const fy = member.focusY ?? 0.22;
    const scale = Math.max(w / imageEl.width, h / imageEl.height) * zoom;
    const sw = w / scale;
    const sh = h / scale;
    const sx = Math.max(0, Math.min(imageEl.width - sw, (imageEl.width - sw) * fx));
    const sy = Math.max(0, Math.min(imageEl.height - sh, (imageEl.height - sh) * fy));
    g.drawImage(imageEl, sx, sy, sw, sh, 0, 0, w, h);
  }

  // Feather-light translucent bottom scrim strictly behind the pill and name (zero heavy dark block)
  const scrim = g.createLinearGradient(0, h * 0.79, 0, h);
  scrim.addColorStop(0, "rgba(36, 22, 30, 0)");
  scrim.addColorStop(0.55, "rgba(36, 22, 30, 0.22)");
  scrim.addColorStop(1, "rgba(26, 18, 22, 0.44)");
  g.fillStyle = scrim;
  g.fillRect(0, h * 0.79, w, h * 0.21);

  const warmGlow = g.createRadialGradient(w * 0.22, h * 0.96, 4, w * 0.22, h * 0.96, w * 0.58);
  warmGlow.addColorStop(0, "rgba(224, 126, 146, 0.14)");
  warmGlow.addColorStop(0.6, "rgba(176, 54, 72, 0.06)");
  warmGlow.addColorStop(1, "rgba(38, 24, 32, 0)");
  g.fillStyle = warmGlow;
  g.fillRect(0, h * 0.74, w, h * 0.26);

  // ---- Bottom content ONLY: Vermilion Accent Bar + ORGANIZER tag + OREWA Name ----
  const barX = 22;
  const padX = 34;
  const tagText = (member.tag || "ORGANIZER").toUpperCase();
  const displayName = member.name.toUpperCase();

  let fontSize = 28;
  const setNameFont = (sz) => {
    g.font = `400 ${sz}px ${orewaFamily}`;
  };
  setNameFont(fontSize);

  const words = displayName.split(" ");
  let lines = [displayName];
  if (g.measureText(displayName).width > w - padX - 22 && words.length > 1) {
    const mid = Math.ceil(words.length / 2);
    lines = [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }
  while (lines.some((ln) => g.measureText(ln).width > w - padX - 22) && fontSize > 19) {
    fontSize -= 2;
    setNameFont(fontSize);
  }

  const lineHeight = fontSize + 5;
  const bottomPad = 24;
  const nameBottomY = h - bottomPad;
  const nameTopY = nameBottomY - (lines.length - 1) * lineHeight;

  g.font = "700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
  const tagW = g.measureText(tagText).width + 18;
  const tagH = 21;
  const tagX = padX;
  const tagY = nameTopY - fontSize - 7 - tagH;

  // Vertical sakura-berry accent bar aligned with bokeh backdrop
  const barGrad = g.createLinearGradient(0, tagY, 0, nameBottomY + 4);
  barGrad.addColorStop(0, "#e07e92");
  barGrad.addColorStop(1, "#9e3042");
  g.fillStyle = barGrad;
  g.beginPath();
  g.roundRect(barX, tagY + 1, 3.5, nameBottomY - tagY + 2, 2);
  g.fill();

  g.fillStyle = "rgba(176, 54, 72, 0.94)";
  g.beginPath();
  g.roundRect(tagX, tagY, tagW, tagH, 999);
  g.fill();

  g.fillStyle = "#fdf5f4";
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillText(tagText, tagX + 9, tagY + tagH / 2 + 0.5);

  g.fillStyle = "#fdf5f4";
  setNameFont(fontSize);
  g.textBaseline = "alphabetic";
  g.shadowColor = "rgba(22, 14, 18, 0.65)";
  g.shadowBlur = 8;
  lines.forEach((line, idx) => {
    g.fillText(line, padX, nameTopY + idx * lineHeight);
  });

  const tex = new THREE.CanvasTexture(canvas);
  // Keep raw sRGB bytes (ShaderMaterial skips colorspace_fragment, so SRGBColorSpace double-darkens shadows)
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export default function OrganizersCarousel({
  heading = "MEET THE ORGANIZERS",
  subtitle,
  backgroundSrc = "/images/organizers/dojo-sakura-bg.webp",
  members = TEAM_MEMBERS,
}) {
  const resolvedSubtitle =
    subtitle ??
    `The ${members.length} builders behind Electrothon 9.0 — drag, scroll, or tap any portrait.`;
  const sectionRef = useRef(null);
  const petalLayerRef = useRef(null);
  const viewportRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!section || !viewport || !canvas || !members.length) return undefined;

    let disposed = false;
    let rafId = 0;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const DIST0 = 3.0;
    const FOV = 45;
    const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(FOV / 2));

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 30);
    camera.position.set(0, 0, DIST0);

    let cardH = 1.98;
    let cardW = 1.12;
    let pitch = 1.18;
    let geometry = new THREE.PlaneGeometry(cardW, cardH, 28, 6);

    const orewaFamily =
      getComputedStyle(section).getPropertyValue("--font-orewa").trim() ||
      '"Orewa", system-ui, sans-serif';

    const loadedImgs = new Array(members.length).fill(null);
    const cards = members.map((member) => {
      const tex = createOrganizerCardTexture(member, null, orewaFamily, maxAniso);
      const uniforms = {
        uMap: { value: tex },
        uSlotOffset: { value: 0 },
        uPitch: { value: pitch },
        uDist0: { value: DIST0 },
        uActiveLift: { value: 0 },
        uCardSize: { value: new THREE.Vector2(cardW, cardH) },
        uRadius: { value: cardW * 0.055 },
      };
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      scene.add(mesh);
      return { member, tex, uniforms, material, mesh };
    });

    const redrawCard = (idx) => {
      if (disposed) return;
      const nextTex = createOrganizerCardTexture(
        members[idx],
        loadedImgs[idx],
        orewaFamily,
        maxAniso
      );
      cards[idx].tex.dispose();
      cards[idx].tex = nextTex;
      cards[idx].uniforms.uMap.value = nextTex;
    };

    Promise.all([
      document.fonts?.load?.(`400 28px ${orewaFamily}`) ?? Promise.resolve(),
      document.fonts?.ready ?? Promise.resolve(),
    ]).then(() => {
      if (disposed) return;
      for (let i = 0; i < cards.length; i++) redrawCard(i);
    });

    members.forEach((member, idx) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        loadedImgs[idx] = img;
        redrawCard(idx);
      };
      img.src = member.image.startsWith("/") ? encodeURI(assetPath(member.image)) : member.image;
    });

    const N = members.length;
    let currentOffset = 0;
    let targetOffset = null;
    let velocity = 0;
    let isDragging = false;
    let isHovered = false;
    let dragMoved = 0;
    let lastPointerX = 0;
    let lastPointerT = 0;
    let pauseUntil = 0;
    let cardPixelW = 280;

    function focusCard(index) {
      const s = wrapSigned(index - currentOffset, N);
      targetOffset = currentOffset + s;
      velocity = 0;
      pauseUntil = performance.now() + 2200;
    }

    function stepBy(delta) {
      const centered = ((Math.round(currentOffset) % N) + N) % N;
      focusCard((centered + delta + N) % N);
    }

    function pickCardAtClient(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = 1 - ((clientY - rect.top) / rect.height) * 2;
      const aspect = rect.width / Math.max(1, rect.height);
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < N; i++) {
        const s = wrapSigned(i - currentOffset, N);
        if (Math.abs(s) > 5.2) continue;
        const u2 = s * s;
        const dz = DIST0 * (1.0 + (0.24 * u2) / (1.0 + 0.10 * u2));
        const xW = s * pitch * (1.0 + (0.095 * u2) / (1.0 + 0.065 * u2));
        const cardNdcX = xW / dz / (TAN_HALF_FOV * aspect);
        const halfW = (cardW * 0.5) / dz / (TAN_HALF_FOV * aspect);
        const halfH = (cardH * 0.5) / dz / TAN_HALF_FOV;
        const dist = Math.abs(ndcX - cardNdcX);
        if (dist <= halfW * 1.05 && Math.abs(ndcY) <= halfH * 1.04 && dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    }

    const onEnter = () => { isHovered = true; };
    const onLeave = () => { isHovered = false; };
    const onDown = (e) => {
      isDragging = true;
      targetOffset = null;
      velocity = 0;
      lastPointerX = e.clientX;
      lastPointerT = performance.now();
      dragMoved = 0;
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const now = performance.now();
      const dx = e.clientX - lastPointerX;
      const dt = Math.max(8, now - lastPointerT) / 1000;
      const dCards = -dx / cardPixelW;
      currentOffset += dCards;
      velocity = dCards / dt;
      dragMoved += Math.abs(dx);
      lastPointerX = e.clientX;
      lastPointerT = now;
    };
    const onUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (e.type !== "pointercancel" && dragMoved < 6) {
        const hit = pickCardAtClient(e.clientX, e.clientY);
        if (hit >= 0) {
          focusCard(hit);
        }
      }
    };
    const onWheel = (e) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontal) return;
      const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 1) return;
      e.preventDefault();
      targetOffset = null;
      velocity += delta * 0.0042;
    };
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepBy(-1);
      }
    };

    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("keydown", onKeyDown);

    function resize() {
      const w = Math.max(1, viewport.clientWidth);
      const h = Math.max(1, viewport.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const worldVisibleH = 2.0 * DIST0 * TAN_HALF_FOV;
      const worldVisibleW = camera.aspect * worldVisibleH;
      const widthShare =
        camera.aspect < 0.78 ? 0.68 : camera.aspect < 1.15 ? 0.48 : 0.44;
      const heightShare =
        camera.aspect < 0.78 ? 0.80 : camera.aspect < 1.15 ? 0.76 : 0.80;
      const maxCardW = Math.min(worldVisibleW * widthShare, worldVisibleH * heightShare * 0.6);
      cardH = Math.min(worldVisibleH * heightShare, maxCardW / 0.585);
      cardW = cardH * 0.59;
      pitch = cardW / (camera.aspect < 0.85 ? 0.94 : 0.92);
      cardPixelW = Math.max(120, w * (cardW / Math.max(0.01, worldVisibleW)));
      syncPetalSpawns(section, petalLayerRef.current);

      const nextGeom = new THREE.PlaneGeometry(cardW, cardH, 28, 6);
      cards.forEach((c) => {
        c.mesh.geometry = nextGeom;
        c.uniforms.uPitch.value = pitch;
        c.uniforms.uCardSize.value.set(cardW, cardH);
        c.uniforms.uRadius.value = cardW * 0.055;
      });
      geometry.dispose();
      geometry = nextGeom;
    }

    const ro = new ResizeObserver(resize);
    ro.observe(section);
    ro.observe(viewport);
    resize();

    let prevTime = performance.now();
    function tick(now) {
      if (disposed) return;
      rafId = window.requestAnimationFrame(tick);

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      if (!isDragging) {
        if (targetOffset !== null) {
          const diff = targetOffset - currentOffset;
          currentOffset += diff * Math.min(1, dt * 8.5);
          if (Math.abs(diff) < 0.001) {
            currentOffset = targetOffset;
            targetOffset = null;
          }
        } else if (Math.abs(velocity) > 0.002) {
          currentOffset += velocity * dt;
          velocity *= Math.exp(-5.2 * dt);
        } else {
          velocity = 0;
          if (!motionQuery.matches && !isHovered && now >= pauseUntil) {
            currentOffset -= 0.36 * dt;
          }
        }
      }

      cards.forEach((c, i) => {
        const s = wrapSigned(i - currentOffset, N);
        const absS = Math.abs(s);
        c.mesh.visible = absS <= 5.5;
        c.mesh.renderOrder = Math.round((10 - absS) * 10);
        c.uniforms.uSlotOffset.value = s;
        c.uniforms.uActiveLift.value = absS < 0.35 ? 0.06 * (1 - absS / 0.35) : 0;
      });

      renderer.render(scene, camera);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("keydown", onKeyDown);
      geometry.dispose();
      cards.forEach((c) => {
        c.tex.dispose();
        c.material.dispose();
      });
      renderer.dispose();
    };
  }, [members]);

  return (
    <section
      ref={sectionRef}
      id="organizers"
      className={`${styles.section} ${orewa.variable} ${norwester.variable}`}
      aria-label="Organizers Showcase"
    >
      <div
        className={styles.byobuBg}
        style={
          backgroundSrc
            ? { backgroundImage: `url("${assetPath(backgroundSrc)}")` }
            : undefined
        }
        aria-hidden="true"
      />
      <div className={styles.vignetteScrim} aria-hidden="true" />
      <div className={styles.mistLayer} aria-hidden="true" />

      <div ref={petalLayerRef} className={styles.particleLayer} aria-hidden="true">
        {PETALS.map((style, idx) => (
          <span key={`petal-${idx}`} className={styles.petal} style={style} />
        ))}
      </div>

      <header className={styles.header}>
        <p className={styles.eyebrow}>THE DOJO MASTERS</p>
        <h2 className={styles.title}>{heading}</h2>
        <svg className={styles.divider} viewBox="0 0 170 12" aria-hidden="true">
          <line x1="4" y1="6" x2="72" y2="6" />
          <polygon points="85,2 89,6 85,10 81,6" />
          <line x1="98" y1="6" x2="166" y2="6" />
        </svg>
        <p className={styles.subtitle}>{resolvedSubtitle}</p>
      </header>

      <div
        ref={viewportRef}
        className={styles.viewport}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Curved Organizers Cards"
      >
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
    </section>
  );
}
