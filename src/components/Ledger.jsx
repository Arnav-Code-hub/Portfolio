// The honours ledger. Rows wipe in one after another as you scroll.
// Rows come from src/data/achievements.js; add an entry there and it appears here.

import { useRef } from "react";
import { ease, pad, slideList, span, useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { achievements, reservedSlots } from "../data/achievements.js";
import "./Ledger.css";

const STAGGER = 0.025; // most scroll distance between one row starting and the next
const WIPE = 0.035; // scroll distance one row takes to wipe in
const HOLD = 0.08; // all rows stay fully shown for this long before the section fades out

export default function Ledger() {
  const layer = useRef(null);
  const list = useRef(null);
  const rows = [...achievements, ...reservedSlots.map((s) => ({ ...s, reserved: true }))];

  // The gap between rows shrinks as rows are added, so the last row always finishes
  // wiping in before the ledger fades out, however many achievements there are.
  const start = LAYERS.ledger[0] + 0.01;
  const room = LAYERS.ledger[1] - HOLD - WIPE - start;
  const stagger = rows.length > 1 ? Math.min(STAGGER, room / (rows.length - 1)) : 0;

  useLayer(layer, LAYERS.ledger, (f) => {
    slideList(list.current, span(f.p, start, start + WIPE + stagger * (rows.length - 1)));
    layer.current.querySelectorAll(".ledger-row").forEach((row, i) => {
      row.style.setProperty("--reveal", ease(span(f.p, start + i * stagger, start + WIPE + i * stagger)));
    });
  });

  return (
    <section className="layer" ref={layer} aria-label="Achievements">
      <div className="ledger">
        <h2>
          the ledger / [{pad(achievements.length, 2)}] in total{reservedSlots.length > 0 && ", more pending"}
        </h2>
        <div className="ledger-view">
          <div ref={list}>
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
        </div>
      </div>
    </section>
  );
}
