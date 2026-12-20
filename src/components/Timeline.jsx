// Education, work and honours as dated rows. Content comes from src/data/experience.js.

import { experience } from "../data/experience.js";
import "./Timeline.css";

// "2025 – 2029", "jun 2026 – now", "now", or nothing when no date is set.
function dates({ start, end }) {
  if (start && end) return `${start} – ${end}`;
  return start || end || "";
}

export default function Timeline({ kinds }) {
  const rows = kinds ? experience.filter((e) => kinds.includes(e.kind)) : experience;
  return (
    <ol className="timeline">
      {rows.map((e) => (
        <li className="timeline-row" key={e.title}>
          <span className="timeline-date">{dates(e)}</span>
          <div className="timeline-body">
            <h3 className="xl">{e.title}</h3>
            <p>{e.org}</p>
            {e.note && <p className="timeline-note">{e.note}</p>}
          </div>
          <span className="timeline-kind">{e.kind}</span>
        </li>
      ))}
    </ol>
  );
}
