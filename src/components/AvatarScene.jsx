// The 3D avatar. Builds a point cloud from public/avatar.jpg: one point per pixel,
// with depth taken from how dark the pixel is. Also positions the red sun behind it.

import { useEffect, useRef, useState } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { kf, reduceMotion, span, useFrame } from "../lib/progress.js";
import { AVATAR, SUN } from "../lib/timeline.js";
import "./AvatarScene.css";

const SRC = "/avatar.jpg";

// Phones get a lighter avatar: about 40% of the dots (each drawn bigger, so it looks the same)
// and a lower pixel ratio, so scrolling stays smooth on a mid-range phone.
const PHONE = typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches;
const FULL_GRID = 230;
const GRID = PHONE ? 150 : FULL_GRID; // points per side
const DOT_SCALE = FULL_GRID / GRID; // bigger dots when there are fewer of them
const MAX_PIXEL_RATIO = PHONE ? 1.5 : 2;
const BLUR = Math.max(2, Math.round((4 * GRID) / FULL_GRID)); // depth smoothing radius, in grid cells

const VERTEX = `
attribute vec4 aData; // x: brightness, y: is red, z and w: random
uniform float uTime, uScatter, uMode, uDepth, uSize;
varying vec4 vD;
varying float vZ;
void main() {
  vD = aData;
  vec3 p = position;
  p.z *= uDepth;
  float a = aData.z * 6.2831, b = aData.w * 3.1416;
  vec3 dir = vec3(cos(a) * sin(b), sin(a) * sin(b), cos(b));
  p += dir * uScatter * (0.6 + aData.w * 2.4);
  p.z += sin(uTime * 1.3 + aData.z * 20.0) * 0.008;
  vZ = position.z;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dark = 1.0 - aData.x;
  float glow = mix(0.95, 0.7, dark);
  float ink = aData.y > 0.5 ? 1.15 : mix(0.25, 1.35, dark * dark);
  gl_PointSize = uSize * mix(glow, ink, uMode) / -mv.z;
}`;

const FRAGMENT = `
uniform float uTime, uMode;
uniform vec3 uPaper;
varying vec4 vD;
varying float vZ;
void main() {
  float lum = vD.x;
  bool red = vD.y > 0.5;
  vec2 c = gl_PointCoord - 0.5;
  if (uMode > 0.5) { if (dot(c, c) > 0.25) discard; }   // round halftone dots
  else { if (!red && lum > 0.56) discard; }             // drop the pale background
  float t = vZ * 1.7 + uTime * 0.07 + vD.z * 0.1;
  float w = 0.5 + 0.5 * sin(6.2831 * t);
  vec3 iri = mix(vec3(0.5, 0.22, 1.0), vec3(1.0, 0.5, 0.15), w);
  iri = mix(iri, vec3(0.15, 0.6, 1.0), 0.35 + 0.35 * sin(6.2831 * t * 1.7 + 1.0));
  iri *= 0.22 + 1.9 * lum;
  vec3 rd = vec3(0.91, 0.153, 0.11);
  vec3 glow = red ? rd : iri;
  vec3 ink = red ? rd : (lum > 0.56 ? uPaper : vec3(0.04));
  gl_FragColor = vec4(mix(glow, ink, step(0.5, uMode)), 1.0);
}`;

// Turn the picture into point positions and per-point data.
function buildGeometry(img) {
  const N = GRID;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = N;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, N, N);
  const px = ctx.getImageData(0, 0, N, N).data;

  const n = N * N;
  const lum = new Float32Array(n);
  const red = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = px[i * 4] / 255;
    const g = px[i * 4 + 1] / 255;
    const b = px[i * 4 + 2] / 255;
    lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
    red[i] = r > 0.42 && r > g * 1.5 && r > b * 1.5 ? 1 : 0;
  }

  // Depth is blurred darkness: the dark figure comes forward, the pale paper falls back.
  const tmp = new Float32Array(n);
  const depth = new Float32Array(n);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      let sum = 0, count = 0;
      for (let k = -BLUR; k <= BLUR; k++) {
        const q = x + k;
        if (q >= 0 && q < N) { sum += 1 - lum[y * N + q]; count++; }
      }
      tmp[y * N + x] = sum / count;
    }
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      let sum = 0, count = 0;
      for (let k = -BLUR; k <= BLUR; k++) {
        const q = y + k;
        if (q >= 0 && q < N) { sum += tmp[q * N + x]; count++; }
      }
      depth[y * N + x] = sum / count;
    }

  const pos = new Float32Array(n * 3);
  const data = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = ((i % N) / (N - 1)) * 2 - 1;
    pos[i * 3 + 1] = 1 - (Math.floor(i / N) / (N - 1)) * 2;
    pos[i * 3 + 2] = depth[i] * 0.55 - 0.2 - (red[i] ? 0.15 : 0);
    data[i * 4] = lum[i];
    data[i * 4 + 1] = red[i];
    data[i * 4 + 2] = Math.random();
    data[i * 4 + 3] = Math.random();
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("aData", new BufferAttribute(data, 4));
  return geo;
}

export default function AvatarScene() {
  const canvasRef = useRef(null);
  const sunRef = useRef(null);
  const gl = useRef(null); // { renderer, scene, camera, points, uniforms, w, h }
  const [flat, setFlat] = useState(false); // true when WebGL is unavailable

  useEffect(() => {
    const canvas = canvasRef.current;
    let renderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false });
    } catch {
      setFlat(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.z = 4.4;
    const state = { renderer, scene, camera, points: null, uniforms: null, w: 1, h: 1 };
    gl.current = state;

    const resize = () => {
      const box = canvas.parentElement;
      state.w = box.clientWidth;
      state.h = box.clientHeight;
      renderer.setSize(state.w, state.h, false);
      camera.aspect = state.w / state.h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let alive = true;
    let geometry, material;
    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      geometry = buildGeometry(img);
      state.uniforms = {
        uTime: { value: 0 },
        uScatter: { value: 0 },
        uMode: { value: 0 },
        uDepth: { value: 1 },
        uSize: { value: 10 },
        uPaper: { value: new Color(0.74, 0.74, 0.74) },
      };
      material = new ShaderMaterial({ uniforms: state.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT });
      state.points = new Points(geometry, material);
      state.points.frustumCulled = false;
      scene.add(state.points);
    };
    img.onerror = () => setFlat(true);
    img.src = SRC;

    return () => {
      alive = false;
      window.removeEventListener("resize", resize);
      geometry?.dispose();
      material?.dispose();
      renderer.dispose();
      gl.current = null;
    };
  }, []);

  const v1 = useRef(new Vector3());
  const v2 = useRef(new Vector3());

  useFrame((f) => {
    const s = gl.current;
    const sun = sunRef.current;
    if (!s || !s.points || !sun) return;
    const { camera, points, uniforms: u, w, h } = s;
    const p = f.p;

    // Fit the avatar to narrow screens.
    const fit = Math.min(1, camera.aspect * 0.95);
    const scale = kf(p, AVATAR.scale) * fit;
    const drop = camera.aspect < 1 ? kf(p, AVATAR.phoneDrop) : 0;
    points.scale.setScalar(scale);
    points.position.set(kf(p, AVATAR.x) * fit * Math.min(1, camera.aspect / 1.7), kf(p, AVATAR.y) * fit - drop, 0);
    points.rotation.y = kf(p, AVATAR.rotY) + f.mx * 0.18;
    points.rotation.x = f.my * 0.1;

    u.uTime.value = f.time;
    u.uScatter.value = reduceMotion() ? 0 : kf(p, AVATAR.scatter);
    u.uMode.value = f.act === "black" ? 0 : 1;
    u.uDepth.value = kf(p, AVATAR.depth);
    u.uSize.value = 0.0155 * h * s.renderer.getPixelRatio() * scale * DOT_SCALE;

    // On tall phone screens the ledger and timeline fill the whole screen, so the avatar
    // and its sun fade out behind them instead of covering the text.
    const behind = camera.aspect < 1 ? kf(p, AVATAR.phoneFade) : 0;
    s.renderer.domElement.style.opacity = String(1 - behind);
    sun.style.opacity = String(1 - behind);
    if (f.act === "red") u.uPaper.value.setRGB(0.78, 0.11, 0.08);
    else u.uPaper.value.setRGB(0.74, 0.74, 0.74);
    points.updateMatrixWorld();

    // The sun: a flat red disc that follows the sun in the picture, then grows to fill the screen.
    if (f.act === "white") {
      const a = v1.current.set(...SUN.center).applyMatrix4(points.matrixWorld).project(camera);
      const b = v2.current.set(...SUN.edge).applyMatrix4(points.matrixWorld).project(camera);
      const base = Math.hypot((b.x - a.x) * 0.5 * w, (b.y - a.y) * 0.5 * h);
      const cover = Math.pow(span(p, SUN.cover[0], SUN.cover[1]), 2) * Math.hypot(w, h) * 1.15;
      const r = base * kf(p, SUN.grow) + cover;
      sun.style.left = (a.x * 0.5 + 0.5) * w + "px";
      sun.style.top = (-a.y * 0.5 + 0.5) * h + "px";
      sun.style.width = sun.style.height = r * 2 + "px";
    } else {
      sun.style.width = sun.style.height = "0px";
    }

    s.renderer.render(s.scene, camera);
  });

  return (
    <>
      <div className="avatar-sun" ref={sunRef} />
      {flat ? (
        <img className="avatar-flat" src={SRC} alt="Arnav's profile picture" />
      ) : (
        <canvas className="avatar-canvas" ref={canvasRef} aria-label="A 3D relief of Arnav's profile picture" role="img" />
      )}
    </>
  );
}
