// A white flash that hides the cut from the black act to the white act.

import { useRef } from "react";
import { clamp, reduceMotion, useFrame } from "../lib/progress.js";
import { ACT } from "../lib/timeline.js";
import "./Flash.css";

export default function Flash() {
  const ref = useRef(null);
  useFrame((f) => {
    if (ref.current) ref.current.style.opacity = reduceMotion() ? 0 : clamp(1 - Math.abs(f.p - ACT.flip) / 0.012);
  });
  return <div className="flash" ref={ref} aria-hidden="true" />;
}
