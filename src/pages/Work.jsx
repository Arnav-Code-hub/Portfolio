// Projects, from src/data/projects.js.

import { useEffect } from "react";
import { pad } from "../lib/progress.js";
import { projects } from "../data/projects.js";
import Seo from "../components/Seo.jsx";
import TopHud from "../components/TopHud.jsx";
import "./Work.css";

export default function Work() {
  useEffect(() => {
    window.scrollTo(0, 0); // no return: newer browsers return a promise here, which React would treat as a cleanup
  }, []);

  return (
    <main id="main" tabIndex={-1} className="page work" data-act="black">
      <Seo title="Work" description="Projects by Arnav Agarwal: Android apps, web experiences and AI tools, with code and live links." />
      <TopHud />
      <div className="page-inner">
        <h1 className="page-title xl">work</h1>
        <p className="page-lede">
          [{pad(projects.length, 2)}] things that compile. some of them are even deployed.
        </p>
        <ul className="work-list">
          {projects.map((p, i) => (
            <li className="work-row" key={p.name}>
              <span className="work-num dim">{pad(i + 1, 2)}</span>
              <div className="work-main">
                <h2 className="xl">{p.name}</h2>
                <p>{p.blurb}</p>
              </div>
              <div className="work-side">
                <p className="work-stack">
                  {p.stack.map((s) => (
                    <i key={s}>{s}</i>
                  ))}
                </p>
                <p className="work-links">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer">
                      live
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer">
                      code
                    </a>
                  )}
                  {!p.live && !p.repo && <span className="dim">{p.status || "private"}</span>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
