// The small "segfault detected" panel in the bottom left of the black act.

import { profile } from "../data/profile.js";
import "./SignalBox.css";

export default function SignalBox() {
  const { tag, alert, note } = profile.signal;
  return (
    <div className="signal-box">
      {tag}
      <br />
      <b>{alert}</b>
      <br />
      <span className="dim">{note}</span>
    </div>
  );
}
