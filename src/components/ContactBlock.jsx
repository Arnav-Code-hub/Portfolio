// The real way to reach Arnav: status, email with a copy button, links and resume.
// Anything left empty in profile.js is hidden.

import { useRef, useState } from "react";
import { profile } from "../data/profile.js";
import "./ContactBlock.css";

const strip = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ContactBlock({ align = "left" }) {
  const { github, linkedin, email, resume } = profile.links;
  const [copyState, setCopyState] = useState("idle"); // idle | copied | selected
  const address = useRef(null);
  const timer = useRef(0);

  const copy = async () => {
    let next = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard blocked: select the address so the visitor can copy it by hand.
      const range = document.createRange();
      range.selectNodeContents(address.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      next = "selected";
    }
    setCopyState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState("idle"), 2500);
  };

  const label = { idle: "copy", copied: "copied", selected: "selected" }[copyState];
  const spoken = { idle: "", copied: "email address copied", selected: "email address selected, press copy" }[copyState];

  return (
    <div className={"contact contact-" + align}>
      {profile.status && (
        <p className="contact-status">
          <i aria-hidden="true" />
          {profile.status}
        </p>
      )}

      {email && (
        <p className="contact-email">
          <a href={"mailto:" + email} ref={address}>
            {email}
          </a>
          <button type="button" onClick={copy} aria-label="Copy email address">
            {label}
          </button>
        </p>
      )}

      <p className="contact-links">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer">
            {strip(github)}
          </a>
        )}
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            {strip(linkedin)}
          </a>
        )}
        {resume && (
          <a className="contact-resume" href={resume} target="_blank" rel="noopener noreferrer" download>
            resume (pdf)
          </a>
        )}
      </p>

      <span className="sr-only" role="status" aria-live="polite">
        {spoken}
      </span>
    </div>
  );
}
