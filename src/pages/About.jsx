// The straight version: a plain bio, the dated timeline, skills by level, recent work and contact.

import { useEffect } from "react";
import { profile } from "../data/profile.js";
import Seo from "../components/Seo.jsx";
import TopHud from "../components/TopHud.jsx";
import Timeline from "../components/Timeline.jsx";
import SkillLevels from "../components/SkillLevels.jsx";
import RecentRepos from "../components/RecentRepos.jsx";
import ContactBlock from "../components/ContactBlock.jsx";
import "./About.css";

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0); // no return: newer browsers return a promise here, which React would treat as a cleanup
  }, []);

  return (
    <main id="main" tabIndex={-1} className="page about" data-act="black">
      <Seo title="About" />
      <TopHud />
      <div className="page-inner">
        <h1 className="page-title xl">about</h1>
        <p className="about-bio">{profile.bio}</p>

        <section>
          <h2 className="section-title">timeline</h2>
          <Timeline />
        </section>

        <section>
          <h2 className="section-title">skills</h2>
          <SkillLevels />
        </section>

        <section>
          <h2 className="section-title">recently pushed</h2>
          <RecentRepos />
        </section>

        <section>
          <h2 className="section-title">contact</h2>
          <ContactBlock />
        </section>
      </div>
    </main>
  );
}
