// White act. A big rotated number that counts up as you scroll.

import { useRef } from "react";
import { ease, pad, span, useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { profile } from "../data/profile.js";
import github from "../data/github.json";
import "./Counter.css";

export default function Counter() {
  const layer = useRef(null);
  const num = useRef(null);
  // The real total from GitHub, refreshed at build time; profile.js holds the fallback.
  const value = github.contributions ?? profile.counter.value;
  const { label } = profile.counter;

  useLayer(layer, LAYERS.halftone, (f) => {
    num.current.textContent = pad(Math.round(value * ease(span(f.p, 0.38, 0.52))), 4);
  });

  return (
    <div className="layer" ref={layer}>
      <div className="counter xl" aria-label={`${value} ${label}`}>
        <span ref={num}>0000</span>
        <small>{label}</small>
      </div>
    </div>
  );
}
