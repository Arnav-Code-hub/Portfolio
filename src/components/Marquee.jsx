// White act. A strip of huge words that slides sideways as you scroll.

import { useRef } from "react";
import { span, useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { profile } from "../data/profile.js";
import "./Marquee.css";

const text = Array.from({ length: 3 }, () => profile.marquee.join(" / ")).join(" / ") + " / ";

export default function Marquee() {
  const layer = useRef(null);
  const strip = useRef(null);

  useLayer(layer, LAYERS.halftone, (f) => {
    const u = span(f.p, LAYERS.halftone[0], LAYERS.halftone[1]);
    strip.current.style.transform = `translateX(${20 - u * 260}vw)`;
  });

  return (
    <div className="layer" ref={layer} aria-hidden="true">
      <div className="marquee xl mix" ref={strip}>
        {text}
      </div>
    </div>
  );
}
