// Three numbered one-liners under the statement.

import { profile } from "../data/profile.js";
import "./Manifesto.css";

export default function Manifesto() {
  return (
    <ol className="manifesto">
      {profile.manifesto.map((line, i) => (
        <li key={line}>
          <span>{i + 1}</span>
          <span>{line}</span>
        </li>
      ))}
    </ol>
  );
}
