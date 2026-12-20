// The repositories pushed to most recently. The list comes from src/data/github.json,
// which scripts/fetch-github.mjs refreshes on every build.

import github from "../data/github.json";
import "./RecentRepos.css";

// GitHub descriptions can run long. Cut at a word boundary so each row stays one or two lines.
function clip(text, max = 110) {
  if (!text) return "no description yet";
  const clean = text.trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, clean.lastIndexOf(" ", max)).replace(/[,.;:]$/, "") + "…";
}

export default function RecentRepos({ limit = 5 }) {
  const repos = github.recent.slice(0, limit);
  if (repos.length === 0) return null;
  return (
    <div className="repos">
      <ul>
        {repos.map((r) => (
          <li key={r.name}>
            <a href={r.url} target="_blank" rel="noopener noreferrer">
              {r.name}
            </a>
            <span className="repos-desc">{clip(r.description)}</span>
            <span className="repos-meta">
              {r.language && <i>{r.language}</i>}
              {r.pushedAt && <time dateTime={r.pushedAt}>{r.pushedAt}</time>}
            </span>
          </li>
        ))}
      </ul>
      <p className="repos-foot">
        {github.publicRepos} public repositories. checked {github.fetchedAt}.
      </p>
    </div>
  );
}
