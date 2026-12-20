// Skills grouped by level, plus the certificates listed in src/data/gallery.js.

import { useEffect } from "react";
import { shots } from "../data/gallery.js";
import Seo from "../components/Seo.jsx";
import TopHud from "../components/TopHud.jsx";
import SkillLevels from "../components/SkillLevels.jsx";
import "./Gallery.css";

export default function Gallery() {
  useEffect(() => {
    window.scrollTo(0, 0); // no return: newer browsers return a promise here, which React would treat as a cleanup
  }, []);

  return (
    <main id="main" tabIndex={-1} className="page gallery" data-act="white">
      <Seo title="Gallery" />
      <TopHud />
      <div className="page-inner">
        <h1 className="page-title xl">gallery</h1>
        <p className="page-lede">the tools on the desk. none of them are to blame.</p>

        <SkillLevels />

        {shots.length > 0 && (
          <section>
            <h2 className="section-title">patent and certificates</h2>
            <div className="gallery-shots">
              {shots.map((s) => (
                <figure key={s.src}>
                  {/* Opens the full-size image in a new tab. */}
                  <a href={s.src} target="_blank" rel="noopener noreferrer">
                    <img src={s.src} alt={s.caption} loading="lazy" />
                  </a>
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
