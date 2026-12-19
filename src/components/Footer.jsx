// Red act. The joke sign-off, then the real contact block underneath.

import { useRef } from "react";
import { useLayer } from "../lib/progress.js";
import { LAYERS } from "../lib/timeline.js";
import { profile } from "../data/profile.js";
import ContactBlock from "./ContactBlock.jsx";
import "./Footer.css";

export default function Footer() {
  const layer = useRef(null);
  useLayer(layer, LAYERS.footer);

  return (
    <footer className="layer" ref={layer}>
      <div className="footer">
        <h2 className="xl">{profile.footer.headline}</h2>
        <p>{profile.footer.sub}</p>
        <p>currently {profile.location}</p>
        <ContactBlock align="center" />
      </div>
    </footer>
  );
}
