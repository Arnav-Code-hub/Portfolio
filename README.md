# Arnav Agarwal: portfolio

A scroll-driven, deliberately dramatic portfolio. One pinned screen, three acts (black, white, red), and a 3D relief of the profile picture that turns as you scroll. For anyone in a hurry there is a plain quick view, an About page with a dated timeline, and a real contact block.

Related docs: [PRD.md](PRD.md) covers what the site is for, and [TECHSTACK.md](TECHSTACK.md) covers what it is built with.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run dev` serves the site at http://localhost:5173. `npm run build` refreshes the GitHub numbers, then writes the production site to `dist/`.

## Pages

| Address | What it is |
| --- | --- |
| `/` | The scroll show |
| `/quick` | Everything a recruiter needs on one plain page. The "skip intro" and "quick view" buttons lead here |
| `/about` | Plain bio, dated timeline, skills by level, recently pushed repositories, contact |
| `/work` | Projects with stack and links |
| `/gallery` | Skills by level, plus screenshots once you add them |
| `/404` | The 404 page, also shown for any unknown address |

## Before you publish: fill these in

Each of these is marked `TODO` in the code. Anything left empty is hidden on the site, so nothing breaks if you skip one.

| What | Where |
| --- | --- |
| Email and LinkedIn | `links.email` and `links.linkedin` in `src/data/profile.js` |
| Resume | Put the PDF at `public/resume.pdf`, then set `links.resume` to `"/resume.pdf"` in `src/data/profile.js` |
| Dates and degree name | `src/data/experience.js` |
| What you did at the internship | the `note` on the first entry in `src/data/experience.js` |
| Skill levels | `src/data/gallery.js`. The current grouping is a guess from your repositories |
| More achievements | `src/data/achievements.js` |
| Your domain, if you buy one | `siteUrl` in `src/data/profile.js` |
| Screenshots | `public/gallery/` and `src/data/gallery.js` |

## Change the content

All text lives in `src/data/`. You do not need to touch a component to change words.

| File | What it holds |
| --- | --- |
| `src/data/profile.js` | Name, role, bio, status, links, case-file lines, word lists, statement, manifesto |
| `src/data/achievements.js` | The ledger: honours, plus the dashed "reserved" rows |
| `src/data/experience.js` | The dated timeline: education, work, honours |
| `src/data/projects.js` | The projects on the Work page. The first three also appear on the quick view |
| `src/data/gallery.js` | Skills by level, and screenshots |
| `src/data/github.json` | Written by the build. Do not edit by hand |

### Add an achievement

Open `src/data/achievements.js` and add one object to the `achievements` array:

```js
{ title: "hackathon name", tags: ["where", "what you won"], short: "1st" },
```

The ledger row, the small list in the first act, the quick view and the `[03] in total` count all update on their own. Delete an entry from `reservedSlots` when you no longer want a dashed placeholder row.

If the achievement has a date, also add it to `src/data/experience.js` so it shows on the timeline.

### Change your status

`status` in `src/data/profile.js` is the line next to the green dot ("open to internships"). Set it to `""` to hide it.

### Change the profile picture

Replace `public/avatar.jpg` with a square image. The 3D relief is built from it at load time: dark areas come forward, pale areas fall back, and red areas stay red. Pictures with a dark subject on a light background work best.

Then redraw the share card so it matches:

```bash
python scripts/make-og.py
```

This needs Python with Pillow (`pip install pillow`).

## GitHub numbers

`scripts/fetch-github.mjs` runs before every build and writes `src/data/github.json`.

- **Without a token** it reads public data: your repository count and the five most recently pushed repositories.
- **With a token** it also reads your contribution total for the last year, which is the big number in the white act. Without a token that number stays at the last saved value (288).
- **If GitHub cannot be reached** it keeps the saved file and the build carries on.

To turn on the live contribution total:

1. On GitHub, go to **Settings > Developer settings > Personal access tokens > Fine-grained tokens** and generate a token with no extra permissions. Public read access is enough.
2. In Vercel, open the project's **Settings > Environment Variables** and add `GITHUB_TOKEN` with that token as the value.
3. Redeploy.

The numbers refresh only when the site is rebuilt. To keep them fresh without pushing code, create a **Deploy Hook** in Vercel (**Settings > Git**) and call it on a schedule, for example weekly.

Never put the token in the code or commit it.

## Share card and search engines

- `index.html` holds the title, description and share-card tags. `public/og.png` is the picture shown when the link is shared.
- The build fills in the site's address on its own. On Vercel it uses the project's production address. If you set `siteUrl` in `src/data/profile.js`, it uses that.
- The build also writes `robots.txt` and, once it knows the address, `sitemap.xml`.
- Each page sets its own tab title through `src/components/Seo.jsx`.

After deploying, paste your link into LinkedIn's Post Inspector to check the card.

## Analytics

Vercel Web Analytics is wired in through `@vercel/analytics`. It uses no cookies. It records nothing until you turn it on: in Vercel, open the project's **Analytics** tab and click **Enable**. It is switched off when the site runs on your own machine.

## Accessibility

- The first Tab press shows a "skip intro" link on the home page and "skip to content" elsewhere.
- The home page carries a text summary for screen readers, since the scroll show is visual.
- The copy button announces "email address copied".
- Text colours meet a 4.5:1 contrast ratio. Red backgrounds use `--red-surface`, slightly darker than the accent red, so white text on them passes.
- With the reduced-motion setting on, there is no loader, burst, flash or scroll smoothing.

## Where things are

```
scripts/
  fetch-github.mjs         refreshes src/data/github.json before each build
  make-og.py               draws public/og.png
src/
  main.jsx, App.jsx        entry and routes
  styles/global.css        colour and type tokens, shared helpers
  data/                    all content
  lib/progress.js          the scroll engine (one animation loop, shared by every component)
  lib/timeline.js          when each act and layer starts and ends
  components/              one .jsx and one .css per component
  pages/                   Home, QuickView, About, Work, Gallery, NotFound
```

To retime the scroll, edit the numbers in `src/lib/timeline.js`. Each pair is `[scroll progress from 0 to 1, value]`.

The timeline section in the scroll show (between the ledger and the statement) reads the same `src/data/experience.js` as the About page. `HOLD.span` in `src/lib/timeline.js` sets how long it stays on screen; set it to `0` to remove the section.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New > Project** and import the repository.
3. Vercel detects Vite. Keep the defaults (build command `npm run build`, output `dist`) and deploy.
4. Optional: add `GITHUB_TOKEN` and enable Analytics, as described above.

`vercel.json` sends every path to the app, so `/work`, `/about`, `/quick` and the rest load when opened directly.
