// Routes. The skip link and the bottom bar sit outside the routes so they stay put between pages.

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import SkipLink from "./components/SkipLink.jsx";
import BottomBar from "./components/BottomBar.jsx";
import Home from "./pages/Home.jsx";
import Work from "./pages/Work.jsx";
import About from "./pages/About.jsx";
import Gallery from "./pages/Gallery.jsx";
import QuickView from "./pages/QuickView.jsx";
import NotFound from "./pages/NotFound.jsx";

// Vercel Analytics only exists on a Vercel deployment, so it is left out when running locally.
const local = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

export default function App() {
  return (
    <BrowserRouter>
      <SkipLink />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/quick" element={<QuickView />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BottomBar />
      {!local && <Analytics />}
    </BrowserRouter>
  );
}
