// The scroll experience. A tall empty track with one screen pinned inside it;
// every layer reads the scroll progress and animates itself.

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { resetProgress, setAuto, useFrame } from "../lib/progress.js";
import AvatarScene from "../components/AvatarScene.jsx";
import CaseFile from "../components/CaseFile.jsx";
import Counter from "../components/Counter.jsx";
import WordLists from "../components/WordLists.jsx";
import Marquee from "../components/Marquee.jsx";
import Ledger from "../components/Ledger.jsx";
import TimelineAct from "../components/TimelineAct.jsx";
import Statement from "../components/Statement.jsx";
import Footer from "../components/Footer.jsx";
import TopHud from "../components/TopHud.jsx";
import ScrollHint from "../components/ScrollHint.jsx";
import Flash from "../components/Flash.jsx";
import Loader from "../components/Loader.jsx";
import Seo from "../components/Seo.jsx";
import { profile } from "../data/profile.js";
import { achievements } from "../data/achievements.js";
import "./Home.css";

export default function Home() {
  const stage = useRef(null);
  const { state } = useLocation();

  // Start at the top, or at the footer when arriving through the contact button.
  useEffect(() => {
    if (state?.toEnd) {
      const se = document.scrollingElement;
      se.scrollTop = se.scrollHeight;
    } else {
      resetProgress();
    }
    return () => setAuto(false);
  }, [state]);

  // Switch the stage colours when the act changes.
  useFrame((f) => {
    const el = stage.current;
    if (el && el.dataset.act !== f.act) el.dataset.act = f.act;
  });

  return (
    <main id="main" tabIndex={-1} className="home-track">
      <Seo />

      {/* The scroll show is visual. This gives screen readers the same facts as plain text. */}
      <div className="sr-only">
        <h1>
          {profile.name}, {profile.role}
        </h1>
        <p>{profile.bio}</p>
        <p>Honours: {achievements.map((a) => `${a.title} (${a.tags.join(", ")})`).join("; ")}.</p>
        <p>
          This page is an animated sequence driven by scrolling. The quick view page has the same information,
          with contact details, as plain text.
        </p>
      </div>

      <div className="home-stage" ref={stage} data-act="black">
        <AvatarScene />
        <CaseFile />
        <Counter />
        <WordLists />
        <Marquee />
        <Ledger />
        <TimelineAct />
        <Statement />
        <Footer />
        <TopHud />
        <ScrollHint />
        <Flash />
        <Loader />
      </div>
    </main>
  );
}
