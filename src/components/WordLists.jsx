// White act. Two word lists that scroll through the head in opposite directions.

import { useRef } from "react";
import { span, useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { profile } from "../data/profile.js";
import "./WordLists.css";

const REPEAT = 5; // each list is repeated so it never runs out mid-scroll
const repeat = (words) => Array.from({ length: REPEAT }, () => words).flat();

export default function WordLists() {
  const layer = useRef(null);
  const a = useRef(null);
  const b = useRef(null);

  useLayer(layer, LAYERS.halftone, (f) => {
    const u = span(f.p, LAYERS.halftone[0], LAYERS.halftone[1]);
    a.current.style.transform = `translateY(${60 - u * 190}vh)`;
    b.current.style.transform = `translateY(${-150 + u * 190}vh)`;
  });

  return (
    <div className="layer" ref={layer} aria-hidden="true">
      <div className="words words-a mix" ref={a}>
        {repeat(profile.words.a).map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <div className="words words-b mix" ref={b}>
        {repeat(profile.words.b).map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}
