# ada.net — Arjay's portfolio

Single-page portfolio for **Arjay S. De Los Angeles** (BS Computer Engineering),
built with **React 19 + Vite 8 + plain CSS**. Neutral light/dark themes, a sticky
desktop sidebar, a responsive mobile drawer, Geist for prose, and Geist Mono for
names, navigation, and numbers. No UI framework or heavy runtime dependency.

- **Live:** https://adaportfolio.vercel.app/
- **Stack:** React 19, Vite 8, react-icons
- **Quality:** Vitest + Testing Library, oxlint

## Features

- **Sidebar shell** — centered 1128px layout, sticky 288px rail at ≥1024px with
  the single-line `Arjay Angeles` brand text, primary navigation, secondary
  links, shortcut chips, theme control, and contact blurb. Every rail and
  drawer text item shares Geist Mono at `0.875rem`; the email stays on one
  line without clipping. Below 1024px a slim top bar opens a scrollable
  drawer (up to 340px) with scroll lock, Esc close, `aria-expanded`, `inert`,
  and focus return.
- **Light / dark / system theme** — an icon-only segmented control (monitor,
  sun, moon) with `aria-label`, `title`, `sr-only` labels, and `aria-pressed`;
  a boot script applies the saved or system theme before first paint, and the
  `theme-color` meta tag follows the resolved theme. On light mode only,
  credential and tech marks restore their brand colors (Oracle `#C74634`,
  Cisco blue, AWS orange, Microsoft four-color squares, Ubuntu, Git, and
  framework marks); dark mode keeps the monochrome `currentColor` look.
- **Role-based hero** — portrait left, single-line mono name sized with
  `calc(var(--section-heading-size) + 3px)` for a tight `1.15` line-height
  (shrinking slightly below `340px` so it never wraps or clips), single-
  paragraph intro, and lowercase text social links. Below it sit the credential
  proof row and the tools marquee. The original `640×574` portrait is served as
  AVIF/WebP, rendered as-is with a soft bottom fade mask, and eager/high
  priority as the main above-the-fold image. Mobile pulls the hero up and
  slightly reduces the portrait so the social links stay above the fold;
  desktop sizing is unchanged.
- **Credential proof cells** — Oracle, Cisco, and Microsoft show issuer logos
  and credential names. Certified entries link to their verification URL when
  one exists in `src/data/certifications.js`; Microsoft stays unlinked until a
  real credential URL is supplied.
- **Content sections** — About, Experience, Skills, Projects, Certifications,
  and Contact, each with a plain heading and no index eyebrow. Every section
  heading uses `--section-heading-size: calc(var(--desc-size) + 3px)` so it
  stays exactly 3px above its description where present; Experience renders
  only the heading (no subtitle) and concise role/year headers in a single top
  row (`flex`, baseline, space-between), with the year kept on one line at
  narrow widths. Experience, Projects, and Certifications add `40px` bottom
  padding and margin so the next divider never crowds a section's footer or
  heading. IntersectionObserver highlights the sidebar link in view.
- **Projects carousel** — an interactive fanned card carousel: click/tap a side
  card, use the previous/next buttons or dot indicators, or arrow/Home/End keys.
  Each card keeps its status badge, one-line outcome, description, stack tags,
  and Live/Repo links (only rendered when a URL exists). No screenshot
  placeholder is rendered.
- **Certifications grid** — a static responsive two-column card grid with
  identical card heights, padding, and a reserved `44px` footer slot on every
  card. At `≥768px`, each title reserves a `4.2rem` three-line track so titles,
  issuers, and credential links share the same row baselines across paired
  cards even when titles wrap differently; single-column mobile stays compact.
  Every credential is marked `CERTIFIED`; entries without a public credential
  URL render without a link or placeholder notice while matching the linked
  cards' dimensions.
- **Command palette** — `Ctrl/Cmd+K` opens a quick-search dialog with a focus
  trap, arrow-key navigation, `aria-modal`/listbox semantics, and Esc/focus
  return. Commands live in `src/data/commands.js`: `intro`, `help`,
  `goto <section>`, `copy email`, `clear`.
- **Contact** — the real email address is shown directly beside a flat,
  borderless Lucide-style copy button (`Copy` → `Copied!` with a check icon)
  and a screen-reader status announcement. The resume link downloads
  `arjaydelosangeles_12-11-26.docx.pdf`. No message form or `mailto:` link is
  rendered.
- **Marquee performance** — the icon strip writes its transform and pressed
  state directly through refs; it never re-renders per animation frame and
  autoplay is skipped under `prefers-reduced-motion`.
- **Self-hosted typography** — Geist and Geist Mono are variable WOFF2 files
  under `public/fonts/`, preloaded from the same origin with
  `font-display: swap`; no third-party font request on first paint. Self-hosted
  Inter and JetBrains Mono faces remain as local fallbacks.
- **Share / SEO ready** — title, description, canonical, theme-color, Open
  Graph + Twitter card tags, a 1200×630 `og-image.png`, `robots.txt`, and
  `sitemap.xml`. The OG card is rendered from `scripts/og-card.html` by
  `npm run og` using local Chrome; no npm dependency is added.
- **Statically prerendered** — `npm run build` renders the whole page into
  `dist/index.html` with `react-dom/server` + Vite SSR (no new dependency).
  The client hydrates that markup, so crawlers and no-JS visitors get real
  content instead of an empty `#root`.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build + static prerender into dist/
npm run preview   # preview the production build
npm test          # Vitest (run once)
npm run lint      # oxlint
npm run og        # regenerate og-image.png (needs local Chrome)
```

## Project structure

```
index.html                  # SEO/OG metadata, theme boot script, font loading
public/
├── arjaydelosangeles_12-11-26.docx.pdf  # resume download
├── favicon.svg
├── og-image.png            # 1200x630 social card
├── profile.avif / .webp    # original portrait (640×574), rendered as-is
├── robots.txt
└── sitemap.xml
scripts/
├── prerender.mjs           # Vite SSR + renderToString → dist/index.html
├── og-card.html            # social-card markup
└── render_og.mjs           # Chrome screenshot → og-image.png
src/
├── main.jsx                # hydrate in production, client-render in dev
├── App.jsx                 # theme state, shell, section order, footer
├── App.test.jsx            # structure, content, SEO, a11y and asset checks
├── index.css               # theme tokens + all styles
├── components/
│   ├── Sidebar.jsx         # desktop rail, mobile drawer, contact/copy
│   ├── MicrosoftLogo.jsx   # four-square Microsoft mark (light brand colors)
│   ├── ThemeToggle.jsx     # icon-only system/light/dark control
│   ├── SectionHeading.jsx  # plain section heading + subtitle
│   ├── CommandPalette.jsx  # Ctrl/Cmd+K dialog, focus trap, commands
│   └── IconMarquee.jsx     # draggable tool-icons marquee (ref-driven)
├── data/                   # ALL page content lives here
│   ├── site.js             # brand, canonical URL, theme key, footer stack
│   ├── sections.js         # section labels + sidebar links
│   ├── socials.js          # verified social URLs (GitHub, LinkedIn)
│   ├── profile.js          # hero copy, credential cell mapping
│   ├── about.js            # bio paragraphs, interests
│   ├── experience.js       # concise role/year history
│   ├── skills.js           # grouped skills
│   ├── projects.js         # project cards (carousel)
│   ├── certifications.js   # credential cards (static grid)
│   ├── commands.js         # Ctrl/Cmd+K command list
│   └── contact.js          # email + resume link
└── pages/                  # render data only
    ├── Home.jsx
    ├── About.jsx
    ├── Experience.jsx
    ├── Skills.jsx
    ├── Projects.jsx
    ├── Certifications.jsx
    └── Contact.jsx
```

## Editing content

All copy lives in `src/data/*.js`; pages only render it.

- **Social links** — `src/data/socials.js`. Only add URLs that are live; the UI
  renders exactly the entries in `SOCIALS`.
- **Hero copy and proof cells** — `src/data/profile.js`. Credential cells map
  to `src/data/certifications.js` by `id` and link out only when a real
  credential URL exists.
- **About / Experience / Skills / Projects / Certifications** —
  `src/data/about.js`, `experience.js`, `skills.js`, `projects.js`,
  `certifications.js`. Experience intentionally contains only role/year
  headers; keep it free of unverified organizations, dates, or metrics.
- **Contact email and resume** — `src/data/contact.js`. `EMAIL_DISPLAY` is the
  real `CONTACT_EMAIL`; `RESUME_URL` and `RESUME_FILENAME` point at
  `public/arjaydelosangeles_12-11-26.docx.pdf`. Replace both files and constants
  together when the resume changes.
- **Palette commands** — `src/data/commands.js`. Add an entry with an `id`,
  `label`, `hint`, `keywords`, and an `action` string (`output`, `scroll`,
  `copy`, `clear`); execution lives in `src/components/CommandPalette.jsx`.
- **Navigation** — `SIDEBAR_LINKS` in `src/data/sections.js`. Home is reached
  through the `Arjay Angeles` brand link, so it is intentionally not a primary
  nav item.
- **Theme** — the CSS variables at the top of `src/index.css`.
- **Share metadata / site URL** — `index.html`, `public/robots.txt`, and
  `public/sitemap.xml`. If the domain changes, update all three plus the
  canonical/OG URLs.

## Validation & audits

```bash
npm test
npm run lint
npm run build
npx @axe-core/cli@4.13.0 http://localhost:4173 --exit
npx lighthouse@12.8.2 http://localhost:4173 \
  --preset=desktop --only-categories=performance,accessibility,best-practices,seo
npx lighthouse@12.8.2 http://localhost:4173 \
  --only-categories=performance,accessibility,best-practices,seo
```

- **Tests:** 42 passed. **Lint:** clean. **Build:** succeeds and prerenders.
- The previous Lighthouse/axe snapshots were taken against the old terminal
  theme and are stale for this redesign. Re-run the commands above against
  `npm run preview` before shipping.

## Known placeholders to replace

- **Project links** — add `liveUrl` / `repoUrl` for the AWS EC2 project and
  `network-lab-sim` when public URLs exist. The NetForge repo link points to
  `github.com/httpad4/netforge.web`.
- **Oracle credential** — currently links to a `bit.ly` shortener; replace it
  with the direct credential URL.
- **Microsoft Azure Fundamentals + freeCodeCamp Back-End Development and APIs**
  — all credentials are `CERTIFIED`; these two render without a link or
  placeholder notice until their official credential URLs exist.
- **AI tooling names** — `Claude Code` and `OpenCode` are both real and now use
  their confirmed names in `src/data/skills.js`.
- **`public/og-image.png`** — regenerate it for the sidebar design with
  `npm run og`.
- **Domain** — decide between a custom domain and
  `https://adaportfolio.vercel.app/`; update HTML and XML metadata together.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com), **Add New → Project** and import the repo.
3. Vercel auto-detects Vite: build command `npm run build`, output directory
   `dist`. Deploy.

The site has no client-side router, so no rewrite rules are needed. `base:
"./"` in `vite.config.js` keeps built asset paths relative, so the `dist/`
folder also works from any static subpath.
