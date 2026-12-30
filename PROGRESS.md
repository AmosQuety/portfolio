# Progress

Last updated: 2026-12-29 14:30

## Now
Portfolio upgrade, step 1 of 4 is built in code and pushed on branch `feat/hero-light-mode` (no PR yet: Amos wants the whole upgrade finished first). Option A "Monograph" is the hero: name as headline over a live rerouting-network canvas, then Xemora, AuthHub and PyCodeCommenter slides. Light mode = Option A; dark mode = the same layout in dark tokens. A sun/moon toggle in the header switches the whole site; first visit follows the device setting, the choice is saved.

## Next
1. Amos reviews it locally (`npm run dev`) in both themes. Open the PR only when the full upgrade is done.
2. (Mostly done Dec 21, see below) Visual-system step: restyle the other sections in Option A's language (Hanken Grotesk, ink + one yellow signal). Today they only have light/dark colours mapped mechanically and keep their old cyan/pink/purple accents.
3. Decide whether the Xemora video goes behind a "Watch demo" button.
4. Later: projects second in the page order; About and Education merged or shortened; code-split the 205 KB (gzip) JS bundle, which is over the 150 KB budget (it was before this change too).

## Done recently
- 2026-12-30: On branch `feat/sharper-about-photo` (not live yet): Who I am photo is now `public/about-headshot.jpg` (1050x1400, cropped to the 3:4 frame from the 1600px grey-background headshot) in place of the 486x392 `image2.jpg`, which was being stretched. Grayscale-until-hover look kept. `image2.jpg` left in place.
- 2026-12-30: On branch `cv/apm-practitioner-track` (PR #2, not live yet): New Relic Verified APM Practitioner certificate card (verify link) beside the Foundation card, then a strip of all six exam badges (each with its verify link), above the Tonative card. Same credential in the CV PDF, AI assistant profile and console `whoami`.
- 2026-12-29: On branch `feat/new-relic-certifications` (not live yet): Certifications now show the New Relic Verified Foundation certificate (verify link), and an APM Practitioner track panel with the APM Foundations and Full-Stack Observability Practices badges (verify links), above the Tonative card. Same three added to the AI assistant profile, the console `whoami`, and the CV PDF in public/ (Word source kept outside the repo). Not built: dependencies were not installed in this session.
- 2026-12-22: On branch `feat/page-order-and-about` (not live yet): Projects moved up to second place (after Who I am); Education and Certifications merged into the Who I am section (old #education links still land there); section numbers renumbered 01 to 06; unused `src/pages/Coder.jsx` deleted. Intro line kept as it is (Amos's call).
- 2026-12-21: System Console upgrade (src/components/console/commands.js): whoami, projects and open <name> (case study, else the project's link), skills by stack, contact links, cv download, theme light/dark, ask <question> (sends to the AI assistant via a concierge:ask window event; only on the home page), arrow-key history and Tab completion, /help style slashes. Console sits inside the router now. Console fixed for light mode (Material Tailwind has no slate-* colours, so it uses fixed hex colours). Every command tested in a headless DOM run.
- 2026-12-21: Case study pages at /work/<slug> (src/data/caseStudies.js, src/pages/caseStudy/CaseStudyPage.jsx) for the Rukiga and Yoruba dataset (card beside the certificate), Xemora, AuthHub and PyCodeCommenter; "Read case study" on those project cards. public/_redirects sends deep links to the app. Stack filter (All, Java, .NET, Python, React, with counts) above the projects; Java and .NET have no listed projects yet. Xemora video now loads only on "Watch demo". Code split: AI concierge, System Console, case studies, both project demos and the QR code load on demand; first-load JS is about 146 KB gzip (budget 150 KB, was 204 KB). No details of URA work go on the site beyond the job title, dates and the one existing line (Amos's call).
- 2026-12-21: Restyled the sections below the hero in Option A's language (step 2): shared pieces in `src/components/editorial.jsx` (section heading with a rule, flat square panels, ink buttons, dash bullets, yellow only for "Current" and small markers). Done: About, Education, Experience (now a timeline list), Skills, Projects and cards, Featured article, Contact, Currently learning, footer. Header, Coder.jsx, the System Console, the AI concierge and the two project demos keep their own look for now. Builds cleanly.
- 2026-12-21: Added Java (Quarkus) and .NET to Skills, the technologies list and the AI assistant's profile; same on the CV (Languages line).
- 2026-12-21: New CV PDF live on main (URA role, Certifications section); Word source kept outside the repo.
- 2026-12-21: Added the URA Software Engineer role (May 2026 to present) to Experience, a Certifications card with the Tonative African Language Data Curation certificate (Dec 2026) to Education, and named URA in the hero intro line. Not built or checked in a browser.
- 2026-12-20: Pushed `feat/hero-light-mode` (50912dc lockfile, d0ee08f theme toggle, 6abfd27 hero, c1a0fc7 section colours).
- 2026-12-20: Hero built in React (`src/components/hero/`), project facts moved to `src/data/projects.js` (shared by hero and grid), theme tokens in `src/index.css` + `tailwind.config.js`, theme state in `PortfolioContext`, no-flash theme script in `index.html`, ~700 colour classes across 27 files mapped to theme tokens (System Console left dark on purpose). Checked in a browser: desktop + phone, both themes, reduced motion, keyboard arrows, canvas pauses off screen.
- 2026-12-20: Amos picked Option A and asked for a light/dark switch across the whole site.
- 2026-12-20: Three hero look options + shared network scene (pauses off screen, reroutes around dropped links) on the canvas.
- 2026-12-20: Reviewed designer's AI Studio delivery: good ideas (reroute mesh, lens copy, calm mode, demo drawer) but invented URLs/stacks, lost links, public brief PDF, non-sending contact form, dropped features.
- 2026-12-20: Designer brief written (doc + asset zip) for handoff before building.
- 2026-12-20: Slide 4 is now PyCodeCommenter (replaced RefugeLink, Amos's call).
- 2026-12-20: Hero v2: live canvas terrain replaces the video (Amos found the recording not premium enough).
- 2026-12-20: Hero slideshow prototype: intro slide plus Xemora (video), AuthHub and RefugeLink, with arrows, dots, a pause button and keyboard arrows.
- 2026-06-15: Fixed the project rendering bug (7d53af4)
- 2026-06-10: Added an article to the site (9e5d626)
- 2026-06-09: Updated the projects for the AI assitant to get acceess (35d1ac9)

## Open questions / blockers
- `npm ci` failed because package-lock.json was out of sync with package.json; `npm install` rewrote package-lock.json. Committed on its own (50912dc).
- Prism AI and Xemora are the same project (Xemora uses the Prism screenshot and the prism-vision link). The old `prism AI demo.mp4` may be unused.

## Context to remember
- Branch: `main`. `.antigravity/rules.md`: never delete the Luganda and Runyankore localizations.
- Inspiration: Tesla homepage, a full-screen video carousel with headline, two buttons, arrows, dots and a pause button.
