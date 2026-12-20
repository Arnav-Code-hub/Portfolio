// Skills grouped by level: shipped, built with, learning. Content comes from src/data/gallery.js.
// `compact` shows small tags instead of big type, for the quick view.

import { skillLevels } from "../data/gallery.js";
import "./SkillLevels.css";

export default function SkillLevels({ compact = false }) {
  return (
    <div className={"skills" + (compact ? " is-compact" : "")}>
      {skillLevels.map((group) => (
        <section className="skills-group" key={group.level}>
          <div className="skills-head">
            <h3>{group.level}</h3>
            {!compact && <p>{group.note}</p>}
          </div>
          <ul>
            {group.items.map((item) => (
              <li className={compact ? undefined : "xl"} key={item}>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
