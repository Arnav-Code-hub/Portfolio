// The honours ledger. Rows wipe in one after another as you scroll.
// Rows come from src/data/achievements.js; add an entry there and it appears here.

import { useRef } from "react";
import { ease, pad, span, useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { achievements, reservedSlots } from "../data/achievements.js";
import "./Ledger.css";

const STAGGER = 0.025; // scroll distance between one row starting and the next

export default function Ledger() {
  const layer = useRef(null);
  const rows = [...achievements, ...reservedSlots.map((s) => ({ ...s, reserved: true }))];

  useLayer(layer, LAYERS.ledger, (f) => {
    const start = LAYERS.ledger[0] + 0.01;
    layer.current.querySelectorAll(".ledger-row").forEach((row, i) => {
      row.style.setProperty("--reveal", ease(span(f.p, start + i * STAGGER, start + 0.035 + i * STAGGER)));
    });
  });

  return (
    <section className="layer" ref={layer} aria-label="Achievements">
      <div className="ledger">
        <h2>
          the ledger / [{pad(achievements.length, 2)}] in total{reservedSlots.length > 0 && ", more pending"}
        </h2>
        {rows.map((row) => (
          <div className={"ledger-row" + (row.reserved ? " is-reserved" : "")} key={row.title}>
            <b>{row.title}</b>
            <span>
              {row.tags.map((tag) => (
                <i key={tag}>{tag}</i>
              ))}
            </span>
            <em>{row.reserved ? "x?" : "x1"}</em>
          </div>
        ))}
      </div>
    </section>
  );
}
