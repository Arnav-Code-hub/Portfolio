// The timeline inside the scroll show. It plays between the ledger and the statement:
// a red line draws downward and each entry appears as the line reaches it.
// Entries come from src/data/experience.js. Timing comes from HOLD in src/lib/timeline.js.

import { useRef } from "react";
import { clamp, ease, span, useFrame } from "../lib/progress.js";
import { experience } from "../data/experience.js";
import "./TimelineAct.css";

// "2025 – 2029", "now", or nothing when no date is set.
function dates({ start, end }) {
  if (start && end) return `${start} – ${end}`;
  return start || end || "";
}

export default function TimelineAct() {
  const layer = useRef(null);
  const rail = useRef(null);

  useFrame((f) => {
    const el = layer.current;
    if (!el) return;
    const h = f.hold;
    const o = h <= 0 || h >= 1 ? 0 : clamp(Math.min(h / 0.08, (1 - h) / 0.08));
    el.style.opacity = o;
    el.style.visibility = o > 0 ? "visible" : "hidden";
    if (o === 0) return;

    const u = span(h, 0.06, 0.78); // the line finishes drawing before the section ends
    rail.current.style.transform = `scaleY(${u})`;

    // The list can be taller than the screen, so slide it up to keep the tip of the line in view.
    const list = rail.current.parentElement;
    const view = list.parentElement.clientHeight;
    const slide = clamp(u * list.offsetHeight - view * 0.7, 0, Math.max(0, list.offsetHeight - view));
    list.style.transform = `translateY(${-slide}px)`;

    const rows = el.querySelectorAll(".tl-row");
    rows.forEach((row, i) => {
      row.style.setProperty("--reveal", ease(span(u, i / rows.length, (i + 0.5) / rows.length)));
    });
  });

  return (
    <section className="layer" ref={layer} aria-label="Timeline">
      <div className="tl">
        <h2>the timeline / newest first</h2>
        <div className="tl-view">
          <ol>
            <span className="tl-rail" ref={rail} aria-hidden="true" />
            {experience.map((e) => (
              <li className="tl-row" key={e.title}>
                <span className="tl-date">{dates(e)}</span>
                <i className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <b>{e.title}</b>
                  <span>{e.org}</span>
                </div>
                <em>{e.kind}</em>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
