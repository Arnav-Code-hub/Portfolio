// The big red statement, revealed one line at a time, with the manifesto underneath.

import { useRef } from "react";
import { useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { profile } from "../data/profile.js";
import Manifesto from "./Manifesto.jsx";
import "./Statement.css";

const STEP = 0.022; // scroll distance between lines

export default function Statement() {
  const layer = useRef(null);

  useLayer(layer, LAYERS.statement, (f) => {
    const start = LAYERS.statement[0] + 0.01;
    layer.current.querySelectorAll(".statement span").forEach((line, i) => {
      line.style.visibility = f.p > start + i * STEP ? "inherit" : "hidden";
    });
  });

  return (
    <section className="layer" ref={layer}>
      <p className="statement xl">
        {profile.statement.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <Manifesto />
    </section>
  );
}
