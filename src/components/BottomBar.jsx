// The bar pinned to the bottom of every page: navigation, autoplay, clock, contact.
// On phones the less-used links fold into a "more" menu.

import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { frame, setAuto, toggleAuto } from "../lib/progress.js";
import { profile } from "../data/profile.js";
import Clock from "./Clock.jsx";
import "./BottomBar.css";

const PRIMARY = [
  { to: "/", label: "index" },
  { to: "/work", label: "work" },
  { to: "/about", label: "about" },
];

const SECONDARY = [
  { to: "/gallery", label: "gallery" },
  { to: "/404", label: "error" },
  { to: "/quick", label: "quick view" },
];

const navLink = (l) => (
  <NavLink key={l.to} to={l.to} end className={({ isActive }) => "bar-link" + (isActive ? " is-on" : "")}>
    {l.label}
  </NavLink>
);

export default function BottomBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const home = pathname === "/";
  const [auto, setAutoLabel] = useState(frame.auto);
  const [open, setOpen] = useState(false);
  const { resume } = profile.links;

  useEffect(() => {
    const on = (e) => setAutoLabel(e.detail);
    window.addEventListener("autoplay", on);
    return () => window.removeEventListener("autoplay", on);
  }, []);

  // Close the "more" menu when the page changes, or on Escape.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Jump to the footer. From another page, go home first and land at the end.
  const contact = () => {
    if (home) {
      setAuto(false);
      const se = document.scrollingElement;
      se.scrollTop = se.scrollHeight;
    } else {
      navigate("/", { state: { toEnd: true } });
    }
  };

  return (
    <nav className="bar" aria-label="Site">
      {PRIMARY.map(navLink)}

      <div className={"bar-more" + (open ? " is-open" : "")} id="bar-more">
        {SECONDARY.map(navLink)}
        {resume && (
          <a className="bar-link" href={resume} target="_blank" rel="noopener noreferrer" download>
            resume
          </a>
        )}
      </div>
      <button
        type="button"
        className="bar-ghost bar-more-toggle"
        aria-expanded={open}
        aria-controls="bar-more"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "less" : "more"}
      </button>

      <span className="bar-space" />
      {home && (
        <button type="button" className="bar-ghost bar-auto" onClick={toggleAuto}>
          {auto ? "stop" : "autoplay"}
        </button>
      )}
      <span className="bar-clock">
        <Clock />
      </span>
      <button type="button" className="bar-contact" onClick={contact}>
        don't contact me
      </button>
    </nav>
  );
}
