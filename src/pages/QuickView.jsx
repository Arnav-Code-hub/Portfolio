// The skip-the-intro page: everything a recruiter needs on one plain, readable page.
// Built from the same data files as the rest of the site.

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";
import { achievements } from "../data/achievements.js";
import { projects } from "../data/projects.js";
import Seo from "../components/Seo.jsx";
import Timeline from "../components/Timeline.jsx";
import SkillLevels from "../components/SkillLevels.jsx";
import ContactBlock from "../components/ContactBlock.jsx";
import "./QuickView.css";

const TOP_PROJECTS = 3;

export default function QuickView() {
  useEffect(() => {
    window.scrollTo(0, 0); // no return: newer browsers return a promise here, which React would treat as a cleanup
  }, []);

  return (
    <main id="main" tabIndex={-1} className="page quick" data-act="white">
      <Seo title="Quick view" />
      <div className="page-inner quick-inner">
        <header className="quick-head">
          <div>
            <h1 className="xl">{profile.name}</h1>
            <p>
              {profile.role} / {profile.disciplines.join(", ")} / {profile.location}
            </p>
          </div>
          <Link className="quick-show" to="/">
            watch the full show
          </Link>
        </header>

        <p className="quick-bio">{profile.bio}</p>

        <section>
          <h2 className="section-title">contact</h2>
          <ContactBlock />
        </section>

        <section>
          <h2 className="section-title">experience, education and clubs</h2>
          <Timeline kinds={["work", "education", "club"]} />
        </section>

        <section>
          <h2 className="section-title">honours</h2>
          <ul className="quick-list">
            {achievements.map((a) => (
              <li key={a.title}>
                <b>{a.title}</b>
                <span>{a.tags.join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="section-title">selected projects</h2>
          <ul className="quick-list">
            {projects.slice(0, TOP_PROJECTS).map((p) => (
              <li key={p.name}>
                <b>{p.name}</b>
                <span className="quick-plain">{p.blurb}</span>
                <span className="quick-links">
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
                  {!p.live && !p.repo && p.status && <i>{p.status}</i>}
                </span>
              </li>
            ))}
          </ul>
          <p className="quick-more">
            <Link to="/work">all {projects.length} projects</Link>
          </p>
        </section>

        <section>
          <h2 className="section-title">skills</h2>
          <SkillLevels compact />
        </section>
      </div>
    </main>
  );
}
