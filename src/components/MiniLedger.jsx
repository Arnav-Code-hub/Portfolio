// The compact honours list in the top right of the black act.

import { pad } from "../lib/progress.js";
import { achievements, reservedSlots } from "../data/achievements.js";
import "./MiniLedger.css";

export default function MiniLedger() {
  return (
    <ul className="mini-ledger">
      {achievements.map((a) => (
        <li key={a.title}>
          <span>{a.title}</span>
          <span>{a.short}</span>
        </li>
      ))}
      {reservedSlots.length > 0 && (
        <li>
          <span>slot reserved</span>
          <span>x?</span>
        </li>
      )}
      <li className="mini-ledger-total">
        <span>[{pad(achievements.length, 2)}] in total</span>
        <span>so far</span>
      </li>
    </ul>
  );
}
