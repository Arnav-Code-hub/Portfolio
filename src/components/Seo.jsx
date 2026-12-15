// Sets the browser tab title and the search-engine description for the current page.
// It draws nothing, so it has no stylesheet.

import { useEffect } from "react";
import { profile } from "../data/profile.js";

const SITE = "Arnav Agarwal";

export default function Seo({ title, description = profile.bio }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Software Developer`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
  return null;
}
