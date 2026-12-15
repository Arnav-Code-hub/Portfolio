// The first thing a keyboard reaches. Hidden until focused.
// On the home page it skips the scroll show and goes to the quick view;
// on every other page it jumps past the header to the content.

import { Link, useLocation } from "react-router-dom";
import "./SkipLink.css";

export default function SkipLink() {
  const { pathname } = useLocation();
  if (pathname === "/") {
    return (
      <Link className="skip-link" to="/quick">
        skip intro
      </Link>
    );
  }
  return (
    <a className="skip-link" href="#main">
      skip to content
    </a>
  );
}
