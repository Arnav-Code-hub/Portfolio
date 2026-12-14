// The red loading screen. Counts 000 to 100, then closes like an iris.
// Plays once per page load, and is skipped when the visitor prefers reduced motion.

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { pad, reduceMotion } from "../lib/progress.js";
import { profile } from "../data/profile.js";
import "./Loader.css";

const DURATION = 2200; // ms
let played = false;

export default function Loader() {
  const [gone, setGone] = useState(played || reduceMotion());
  const [closing, setClosing] = useState(false);
  const count = useRef(null);

  useEffect(() => {
    if (gone) return;
    played = true;
    let raf = 0;
    let timer = 0;
    let start = null;
    const step = (now) => {
      if (start === null) start = now;
      const v = Math.min(1, (now - start) / DURATION);
      if (count.current) count.current.textContent = pad(Math.round(v * 100), 3);
      if (v < 1) raf = requestAnimationFrame(step);
      else {
        setClosing(true);
        timer = setTimeout(() => setGone(true), 1000);
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [gone]);

  if (gone) return null;
  return (
    <div className={"loader" + (closing ? " is-closing" : "")} role="status" aria-label="Loading">
      <div className="loader-count xl" ref={count}>000</div>
      <p>
        {profile.loader.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <Link className="loader-skip" to="/quick">
        skip intro
      </Link>
    </div>
  );
}
