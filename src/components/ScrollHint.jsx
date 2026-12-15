// Scroll percentage in the bottom right corner.

import { useRef } from "react";
import { pad, useFrame } from "../lib/progress.js";
import "./ScrollHint.css";

export default function ScrollHint() {
  const pc = useRef(null);
  useFrame((f) => {
    if (pc.current) pc.current.textContent = pad(Math.round(f.raw * 100), 3);
  });
  return (
    <div className="scroll-hint" aria-hidden="true">
      <span ref={pc}>000</span>% / scroll
    </div>
  );
}
