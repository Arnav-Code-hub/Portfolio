// The 404 page. It is in the navigation on purpose, and it also catches unknown paths.

import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import TopHud from "../components/TopHud.jsx";
import "./NotFound.css";

export default function NotFound() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0); // no return: newer browsers return a promise here, which React would treat as a cleanup
  }, []);

  return (
    <main id="main" tabIndex={-1} className="page not-found" data-act="red">
      <Seo title="404" description="This page does not exist. It is here on purpose." />
      <TopHud />
      <div className="page-inner">
        <h1 className="not-found-code xl">404</h1>
        <p className="not-found-line">e/router: no route matches {pathname}</p>
        <p className="not-found-line">you were warned. this page is here on purpose.</p>
        <p className="not-found-line">
          <Link to="/">find your way out</Link>
        </p>
      </div>
    </main>
  );
}
