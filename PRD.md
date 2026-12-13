# Product requirements: Arnav Agarwal portfolio

## Goal

Give Arnav a portfolio that people remember. It should show his projects and honours, and it should itself be proof that he can build an ambitious front end.

## Audience

- Recruiters and internship leads, who spend under a minute and want honours, projects and a way to reach him.
- Hackathon teammates and other developers, who will scroll the whole thing and look at the code.

## Tone

Self-mocking and mock-dramatic, written in lowercase, in the third person. The jokes are about programming (segfaults, "works on my machine"). Every factual claim is true and comes from Arnav's GitHub profile.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | The scroll experience, described below |
| `/quick` | The skip-the-intro page: bio, contact, experience, honours, top three projects and skills as plain text |
| `/about` | Plain bio, dated timeline, skills by level, recently pushed repositories, contact |
| `/work` | Projects with stack, repository link and live link |
| `/gallery` | Skills grouped by level, plus screenshots when added |
| `/404` and any unknown path | A 404 page that is part of the navigation |

## Home page, in scroll order

1. **Loader.** Red screen, a counter from 000 to 100, then an iris wipe.
2. **Black act: case file.** The avatar as a glowing 3D relief. Two columns of case-file lines stream past in opposite directions. A small ledger sits top right and a "segfault detected" panel bottom left.
3. **Burst.** The avatar scatters into dots, the screen flashes, and it reforms as a black halftone print on white.
4. **White act.** The red sun from the avatar grows behind the head. A rotated counter counts up to his yearly contributions. Word lists scroll inside the head and a marquee crosses the screen.
5. **Ledger.** Honours wipe in row by row. Dashed rows mark slots reserved for future achievements.
6. **Timeline.** The avatar loosens into a cloud of dots. A panel appears, a red line draws downward, and each entry (work, education, honours) appears as the line reaches it.
7. **Statement.** "it works on my machine." appears one line at a time, with a three-line manifesto.
8. **Red act: footer.** The sun grows to fill the screen. "don't contact me", then the real contact block.

Always on screen: name and role, disciplines, cursor coordinates, a "quick view" link, scroll percentage, and a bottom bar with navigation, an autoplay button, a Pune clock and the contact button. The loader also carries a "skip intro" link.

## Professional layer

The show is for people with time. These parts are for people without it.

- **Quick view.** One plain page a recruiter can read in under a minute, reachable from the loader, the top of the home page, the bottom bar and the first Tab press.
- **Contact block.** Availability status, email with a copy button, LinkedIn, GitHub and a resume download. It appears in the footer, on About and on the quick view.
- **Resume.** A PDF download, shown once the file is added.
- **Timeline.** Education, work and honours with dates.
- **Skills by level.** Shipped, built with, learning.
- **Live GitHub numbers.** The contribution total and recently pushed repositories are read from GitHub at build time.
- **Share card and search.** Per-page titles, description, a 1200 by 630 share image, favicon, robots.txt and sitemap.
- **Analytics.** Cookieless visit counts through Vercel.

## Requirements

- All content is editable in `src/data/` without touching components.
- Adding an achievement is one array entry. Counts update on their own.
- Each component is one `.jsx` file and one `.css` file.
- The 3D avatar is generated from `public/avatar.jpg` at load time, so replacing the image replaces the model.
- Works at phone width with no sideways scrolling. Side columns are dropped on small screens.
- Respects the reduced-motion setting: no loader, no burst, no flash, no smoothing.
- If WebGL is unavailable, the plain picture is shown in place of the 3D relief.
- Deploys to Vercel with no configuration beyond `vercel.json`.
- Any link or detail left empty in the data files is hidden, never shown as a placeholder.
- The build never fails because GitHub is unreachable; it keeps the last saved numbers.
- Small text meets a 4.5:1 contrast ratio on every surface.
- A keyboard user reaches a skip link first, and every control shows focus.
- Screen readers get the home page's content as plain text.

## Out of scope

- A back end, contact form or CMS.
- A full walk-around 3D model. The avatar is a relief built from a flat picture.
- Blog, sign-in, or per-project case-study pages.

## Acceptance criteria

- `npm run build` finishes without errors, with or without network access.
- All six routes load, including when opened directly.
- The avatar renders, turns with scroll, and bursts at the black-to-white change.
- Every ledger row, including reserved rows, comes from `achievements.js`.
- No horizontal scroll at 375px wide.
- The tab title changes on every page, and the built `index.html` carries the share-card tags.

## Open items for Arnav

- Add email and LinkedIn in `src/data/profile.js`.
- Add `public/resume.pdf` and set `links.resume`.
- Fill in the dates, degree name and internship note in `src/data/experience.js`.
- Check the skill levels in `src/data/gallery.js`.
- Add the achievements not yet listed.
- Add `GITHUB_TOKEN` and enable Analytics in Vercel.
- Add screenshots to the gallery.
