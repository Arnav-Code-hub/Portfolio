// Name and role on the left, disciplines on the right, cursor coordinates underneath.
// On the home page a "quick view" link sits beside the coordinates for anyone in a hurry.

import { Link, useLocation } from "react-router-dom";
import { profile } from "../data/profile.js";
import CursorReadout from "./CursorReadout.jsx";
import "./TopHud.css";

export default function TopHud() {
  const { pathname } = useLocation();

  return (
    <>
      <header className="top-hud">
        <p>
          {profile.name}
          <br />
          <span className="dim">{profile.role}</span>
        </p>
        <p>
          {profile.disciplines.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </p>
      </header>
      <div className="top-hud-tools">
        <CursorReadout />
        {pathname === "/" && (
          <Link className="top-hud-quick" to="/quick">
            quick view
          </Link>
        )}
      </div>
    </>
  );
}
