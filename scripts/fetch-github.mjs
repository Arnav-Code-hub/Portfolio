// Refreshes src/data/github.json before every build ("prebuild" in package.json).
//
// Without a token it reads public data only: the repository count and the most recently pushed repos.
// The contribution total for the last year comes from the public contribution graph, or from
// the GraphQL API when GITHUB_TOKEN is set. Neither needs anything set up on Vercel.
// If GitHub cannot be reached, the saved file is kept and the build carries on.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { profile } from "../src/data/profile.js";

const OUT = fileURLToPath(new URL("../src/data/github.json", import.meta.url));
const API = (process.env.GITHUB_API_URL || "https://api.github.com").replace(/\/$/, "");
const login = profile.links.github.replace(/\/$/, "").split("/").pop();
const token = process.env.GITHUB_TOKEN;
const headers = {
  "User-Agent": "portfolio-build",
  Accept: "application/vnd.github+json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};
const timeout = () => AbortSignal.timeout(10000);

async function get(path) {
  const res = await fetch(API + path, { headers, signal: timeout() });
  if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${path}`);
  return res.json();
}

// Without a token: read the total from the public contribution graph on the profile
// ("392 contributions in the last year"). Same number, no login needed.
async function publicContributionTotal() {
  const res = await fetch(`https://github.com/users/${login}/contributions`, {
    headers: { "User-Agent": "portfolio-build" },
    signal: timeout(),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status} for the contribution graph`);
  const html = await res.text();
  const m = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

// With a token: the GraphQL API gives the same total officially.
async function contributionTotal() {
  if (!token) return publicContributionTotal();
  const query = `query($login: String!) {
    user(login: $login) { contributionsCollection { contributionCalendar { totalContributions } } }
  }`;
  const res = await fetch(API + "/graphql", {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login } }),
    signal: timeout(),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status} for the contribution total`);
  const json = await res.json();
  return json.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
}

let saved = {};
try {
  saved = JSON.parse(await readFile(OUT, "utf8"));
} catch {
  // No saved file yet.
}

try {
  const [user, repos] = await Promise.all([
    get(`/users/${login}`),
    get(`/users/${login}/repos?sort=pushed&per_page=100`),
  ]);

  let total = null;
  try {
    total = await contributionTotal();
  } catch (err) {
    console.warn(`github stats: ${err.message}. Keeping the saved contribution total.`);
  }

  const recent = repos
    .filter((r) => !r.fork && r.name.toLowerCase() !== login.toLowerCase()) // skip forks and the profile README repo
    .slice(0, 5)
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      language: r.language,
      description: r.description,
      pushedAt: r.pushed_at ? r.pushed_at.slice(0, 10) : null,
    }));

  const data = {
    fetchedAt: new Date().toISOString().slice(0, 10),
    login,
    publicRepos: user.public_repos,
    contributions: total ?? saved.contributions ?? profile.counter.value,
    contributionsSource: total != null ? "github" : "saved",
    recent,
  };
  await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
  console.log(
    `github stats: ${data.publicRepos} public repos, ${data.contributions} contributions (${
      total != null ? "fresh" : "saved number; GitHub did not answer"
    }).`
  );
} catch (err) {
  console.warn(`github stats: could not reach GitHub (${err.message}). Keeping the saved numbers.`);
}
