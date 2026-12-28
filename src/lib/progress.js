// The scroll engine. One animation loop reads the scroll position and hands every
// subscribed component the same frame object. Components write to the DOM through refs,
// so React does not re-render on every frame.

import { useEffect, useRef } from "react";
import { actAt, HOLD } from "./timeline.js";

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (t) => t * t * (3 - 2 * t);
export const span = (p, a, b) => clamp((p - a) / (b - a));
export const pad = (n, len) => String(n).padStart(len, "0");

// For a list that can be taller than the window around it: slides it up as it plays (u: 0..1),
// so the newest row stays in view and the last one is fully shown at the end.
export function slideList(list, u) {
  const view = list.parentElement.clientHeight;
  const slide = clamp(u * list.offsetHeight - view * 0.7, 0, Math.max(0, list.offsetHeight - view));
  list.style.transform = `translateY(${-slide}px)`;
}

// Interpolate a list of [progress, value] keyframes.
export function kf(p, keys) {
  if (p <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0]) {
      const a = keys[i - 1];
      const b = keys[i];
      return a[1] + (b[1] - a[1]) * ease((p - a[0]) / (b[0] - a[0]));
    }
  }
  return keys[keys.length - 1][1];
}

export const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// raw:  eased scroll position 0..1 over the whole page
// p:    progress of the show 0..1. It pauses at HOLD.at while the timeline section plays
// hold: progress of the timeline section 0..1 (0 before it, 1 after it)
// time: seconds, mx/my: cursor -1..1, act: black | white | red
export const frame = { raw: 0, p: 0, hold: 0, time: 0, mx: 0, my: 0, act: "black", auto: false };

const subs = new Set();
let raf = 0;
let last = 0;
let autoY = 0;

const scroller = () => document.scrollingElement || document.documentElement;

export function setAuto(on) {
  frame.auto = on;
  autoY = scroller().scrollTop;
  window.dispatchEvent(new CustomEvent("autoplay", { detail: on }));
}

// Start autoplay from the top if the page is already at the end.
export function toggleAuto() {
  const se = scroller();
  if (!frame.auto && se.scrollTop >= se.scrollHeight - window.innerHeight - 4) se.scrollTop = 0;
  setAuto(!frame.auto);
}

export function resetProgress() {
  scroller().scrollTop = 0;
  frame.raw = 0;
  frame.p = 0;
  frame.hold = 0;
  frame.act = "black";
}

function tick(now) {
  const real = Math.min(0.5, (now - (last || now)) / 1000);
  const dt = Math.min(0.05, real);
  last = now;
  frame.time += dt;

  const se = scroller();
  const max = se.scrollHeight - window.innerHeight;
  if (frame.auto) {
    autoY += (max * dt) / 60; // seconds for a full autoplay run
    se.scrollTop = autoY;
    if (autoY >= max) setAuto(false);
  }
  const target = max > 0 ? clamp(se.scrollTop / max) : 0;
  frame.raw += (target - frame.raw) * (reduceMotion() ? 1 : 1 - Math.exp(-real * 5));
  if (Math.abs(target - frame.raw) < 0.0002) frame.raw = target;

  // Split the scroll into: the show up to the pause, the timeline section, the rest of the show.
  const rest = 1 - HOLD.span;
  const pauseAt = HOLD.at * rest;
  if (frame.raw < pauseAt || HOLD.span <= 0) {
    frame.p = frame.raw / rest;
    frame.hold = 0;
  } else if (frame.raw < pauseAt + HOLD.span) {
    frame.p = HOLD.at;
    frame.hold = (frame.raw - pauseAt) / HOLD.span;
  } else {
    frame.p = (frame.raw - HOLD.span) / rest;
    frame.hold = 1;
  }
  frame.act = actAt(frame.p);

  subs.forEach((fn) => fn(frame));
  raf = requestAnimationFrame(tick);
}

function subscribe(fn) {
  subs.add(fn);
  if (subs.size === 1) {
    last = 0;
    raf = requestAnimationFrame(tick);
  }
  return () => {
    subs.delete(fn);
    if (subs.size === 0) cancelAnimationFrame(raf);
  };
}

if (typeof window !== "undefined") {
  window.addEventListener("mousemove", (e) => {
    frame.mx = (e.clientX / window.innerWidth) * 2 - 1;
    frame.my = (e.clientY / window.innerHeight) * 2 - 1;
  });
  // Any manual input stops autoplay.
  ["wheel", "touchstart", "keydown"].forEach((name) =>
    window.addEventListener(name, () => frame.auto && setAuto(false), { passive: true })
  );
}

// Run a callback on every animation frame.
export function useFrame(fn) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => subscribe((f) => ref.current(f)), []);
}

// Fade an element in and out over a scroll range, and run `fn` only while it is visible.
export function useLayer(ref, [start, end], fn) {
  useFrame((f) => {
    const el = ref.current;
    if (!el) return;
    const o = clamp(Math.min((f.p - start) / 0.02, (end - f.p) / 0.02));
    el.style.opacity = o;
    el.style.visibility = o > 0 ? "visible" : "hidden";
    if (o > 0 && fn) fn(f);
  });
}
