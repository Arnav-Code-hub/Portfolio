// Two small boxes showing the cursor position in pixels.

import { useEffect, useRef } from "react";
import { pad } from "../lib/progress.js";
import "./CursorReadout.css";

export default function CursorReadout() {
  const x = useRef(null);
  const y = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (x.current) x.current.textContent = "X " + pad(Math.round(e.clientX), 4);
      if (y.current) y.current.textContent = "Y " + pad(Math.round(e.clientY), 4);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="cursor-readout" aria-hidden="true">
      <span ref={x}>X 0000</span>
      <span ref={y}>Y 0000</span>
    </div>
  );
}
