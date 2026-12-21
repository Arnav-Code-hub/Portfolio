# Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| UI | React 18 | Component-per-file structure, and it matches the stack on Arnav's profile |
| Build | Vite 5 | Fast dev server, static output, detected by Vercel without configuration |
| Routing | React Router 6 | Six client-side routes: `/`, `/quick`, `/about`, `/work`, `/gallery`, `/404` |
| 3D | three.js | Draws the avatar as about 53,000 points with a custom shader |
| Scroll and motion | A small engine in `src/lib/progress.js` | One animation loop reads the scroll position and every component reacts to it |
| Styling | Plain CSS, one file per component, tokens in `global.css` | No build step for styles and nothing to learn |
| Font | Martian Mono from Google Fonts | Free, technical, and has a width axis, so one family covers both tiny labels and huge condensed headlines |
| Hosting | Vercel | Static hosting. `vercel.json` rewrites every path to the app |
| Analytics | `@vercel/analytics` | Cookieless visit counts, so no consent banner. Off on localhost |
| GitHub numbers | `scripts/fetch-github.mjs`, plain Node | Runs before each build and saves the result as JSON, so the live site makes no API calls and has no rate limits |
| Share card | `scripts/make-og.py`, Python with Pillow | Draws `public/og.png` once from the avatar. Not part of the build |
| Search and sharing | A small plugin in `vite.config.js` | Fills in the site address and writes `robots.txt` and `sitemap.xml` at build time |

## No server

The site is fully static. There is no Node or Express back end because nothing on the site needs one: no forms, no database, no sign-in. This keeps hosting free and removes anything that could go down.

The GitHub numbers are the one thing that changes over time. They are fetched while the site is being built, not while someone is viewing it. The optional `GITHUB_TOKEN` lives only in Vercel's build settings and never reaches the browser.

## No animation library

The plan first named GSAP. The prototype showed that every effect here is a direct function of scroll position, so a 60-line engine does the job and the site ships less code. If you later want time-based sequences, GSAP can be added without changing the components.

## How the scroll engine works

- The home page is a tall, empty track with one screen pinned inside it.
- `progress.js` runs one `requestAnimationFrame` loop. Each frame it reads how far the page is scrolled, eases toward that value, and passes a number from 0 to 1 to every subscribed component.
- Components use the `useFrame` or `useLayer` hook and write straight to the DOM through refs. React does not re-render per frame.
- `timeline.js` holds every timing number in one place.

## How the 3D avatar works

1. `public/avatar.jpg` is drawn to a hidden 230 by 230 canvas.
2. For each pixel the code takes its brightness and whether it is red.
3. Darkness is blurred and used as depth: the dark figure comes forward and the pale background falls back.
4. Each pixel becomes one point. A shader draws the points as glowing squares in the black act and as halftone dots in the white act, and scatters them during the burst.

To use a real 3D model instead, load a `.glb` in `src/components/AvatarScene.jsx` with three.js's `GLTFLoader` and add it to the scene in place of the points.

## Browser support

Current Chrome, Edge, Firefox and Safari. WebGL is required for the 3D avatar; without it the flat picture is shown.
