// Black act. Two columns of case-file lines stream past the avatar in opposite directions,
// with the small ledger and the signal box around them.

import { useRef } from "react";
import { useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { profile } from "../data/profile.js";
import MiniLedger from "./MiniLedger.jsx";
import SignalBox from "./SignalBox.jsx";
import "./CaseFile.css";

export default function CaseFile() {
  const layer = useRef(null);
  const left = useRef(null);
  const right = useRef(null);

  useLayer(layer, LAYERS.caseFile, (f) => {
    const q = f.p / 0.33; // 0..1 across the black act
    left.current.style.transform = `translateY(${70 - q * 190}vh)`;
    right.current.style.transform = `translateY(${-120 + q * 170}vh)`;
  });

  return (
    <section className="layer case-file" ref={layer} aria-label="Case file">
      <div className="case-col case-col-left" ref={left}>
        {profile.caseFile.left.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className="case-col case-col-right" ref={right}>
        {profile.caseFile.right.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <MiniLedger />
      <SignalBox />
    </section>
  );
}
