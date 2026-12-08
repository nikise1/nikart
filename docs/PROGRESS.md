# Progress

**Project:** nikart portfolio
**Started:** 2026-06-24

The migration (Steps 1–11) is complete as of 2026-10-16. Entries from that date on are the post-migration phase. The migration write-up is in [`legacy-migration/`](legacy-migration/).

---

## Post-migration

Add new work in this section. The decisions log at the bottom of this file covers both phases.

### Split portfolio JSON sources ✅ (2026-10-16)

- [x] `content/json/data.json` stays the nested document Flash, Backbone, and Next already load
- [x] Sources are `main.json` (menu links and order; an id may repeat), `items.json` (one content object per id), and `other.json` (shared en/es UI text)
- [x] `DataSchema` is strict. `dev`, `prebuild`, and `sync:json` compile the sources back to that file

### Migration record archived ✅ (2026-10-19)

- [x] `MIGRATION_PLAN.md` and `LEGACY_MOVE.md` are back to their pre-split text
- [x] `MIGRATION_*`, `LEGACY_*`, and `STACK_DECISION.md` now live in `docs/legacy-migration/`
- [x] This file is where post-migration changes continue

2026-10-19 — Progress entries are one line per significant task.

2026-10-20 — `disable:` / `enable:` moves portfolio ids between the item files and rebuilds. Disable drops the `main.json` link and may store menu paths. Enable without those paths appends the id to the first menu.

2026-10-21 — `disable:` / `enable:` parks portfolio jpgs whose id is absent from `main.json` in `content/img-disabled`, and restores them when the id returns.

2026-10-23 — Disabled dataminh, claro, 118aua, escalera, cats, star, and banners.

2026-10-26 — `disable:` / `enable:` rebuilds the SWF compare index from `pages.json` `itemId`, dropping or restoring those cards.

2026-10-29 — Removed claro, 118aua, escalera, and banners from the SWF compare pages and catalog.

2026-10-29 — Parked those compare records in `public/swf-compare-disabled`. `enable:` moves them back.

2026-12-01 — December library radar (`docs/radar/2026-12.md`): Vitest 5.1 browser mode, vitest-plugin-rsc follow-up, vercel CLI audit monitor.
2026-11-01 — November library radar (`docs/radar/2026-11.md`): vitest-plugin-rsc, Motion vs GSAP note, vercel CLI audit monitor.

2026-11-03 — Disabled cityread, slate20, and steppingstones.

2026-11-03 — Root `npm install` installs `www-root` dependencies through `postinstall`.

2026-11-03 — Cloud Agent install reads Node from `www-root/package.json` engines.

2026-11-03 — Cloud Agent install installs `www-root` only.

2026-11-02 — SWF compare index cards show each movie's SWF version, Flash Player target, and ActionScript generation.

2026-11-02 — Article and video views share title and description components. Videos show a description when the item has one.

2026-11-03 — Bandstand’s site no longer responds, so that item is text, and article launch buttons follow the web type.

2026-11-03 — Favicon is the lower frame of `content/img/curl-sprite.png`.

2026-11-03 — Web launches reuse one browser tab instead of a popup window.

2026-11-03 — Away3D heart, the augmented-reality lizard, and the Japanese interior are text items.

2026-11-03 — Enabled steppingstones at the end of Offline & Other.

2026-11-03 — Merged Mow the Lawn into Stepping Stones and took weeds off the menu.

2026-11-03 — Moved steppingstones to the end of Games.

2026-11-03 — Description text keeps the prose measure and aligns left.

2026-11-04 — Added PokerStars Web and PokerStars Tournament Details to Featured as videos.

2026-11-04 — PokerStars Web uses the PokerStars wordmark, and Tournament Details uses the Spin & Go logo.

2026-11-04 — PokerStars Web icon is the red spade on its own.

2026-11-05 — Tournament Details uses the Satellite artwork.

2026-11-05 — PokerStars Web description covers the client, jurisdictions, large tournaments, and the move to React, in English and Spanish.

2026-11-05 — PokerStars Web description cites weekly fields of more than 10,000 players.

2026-11-05 — Featured menu label is 20px, still inside the same 32px reveal row.

2026-11-05 — Tournament Details icon is cropped to the same 4:3 ratio as the other icons.

2026-11-05 — Disabled onedayinmay and ar_lizard.

2026-11-06 — Disabled avis_mundial and reading_leeds, and moved desafio_pacifico to the end of Games.

2026-11-06 — PokerStars Web and Tournament Details are also at the top of Games.

2026-11-05 — A video poster is an optional `{id}_poster.jpg` in the video’s ratio. The menu icon stays `{id}.jpg`.

2026-11-05 — PokerStars icons are 120×90, and their posters match the video frames.

2026-11-05 — A touch-primary device omits the Flash lizard from the thumbnail menu, the same way the menu omits html5. The `/fl` launch stays hidden there too.

2026-11-06 — PokerStars Web description uses lead developer, 12+ years, and moved the codebase.

2026-11-06 — Background is a softened fern-path photo, graded into the cream-to-leaf palette and centered.

2026-11-20 — The nav curl is the open stem wound on one canvas into a smooth round head, with the tail on the top of the page and the head 4px lower, and it unwraps into the legacy stem.

2026-11-04 — Flash video keeps its picture ratio, and the desktop player is larger before fullscreen.

2026-11-04 — Unplayed video uses the source frame and stays centered in the page, with its description when there is one.

2026-11-04 — Playback leaves fullscreen when the video ends, and a mismatched poster sits on black.

2026-11-05 — Playback enters fullscreen when the play control starts the video.

2026-11-05 — Play stays inline after a deliberate fullscreen exit, until that video is left.

2026-11-05 — iOS plays portfolio video inline instead of entering fullscreen on play.

2026-11-05 — A video that misses its first load starts again without a refresh.

2026-11-02 — `/fl` pauses NetStream when leaving a video. Ruffle ignores `NetStream.close()`, so that audio kept playing.

2026-11-06 — Rebuilt the menu: 3D and Design & Motion replace Offline & Other, and Contact sits under Contact & Español.

2026-11-06 — A video whose sources all fail to load tries them once more (#97).

2026-11-06 — A video that still fails after its retry loads again when the network comes back, a few times at most (#100).

2026-11-08 — A video that gave up keeps retrying for about two minutes, and loads again when the viewer returns to the tab or clicks the player (#102).

2026-11-08 — A video falls back to this site's `/video_h264` and `/video_webm` copies when the static host does not resolve (#102).

2026-11-09 — Thumbnail menu labels use the nav's link colour and hover shadow, and sit vertically centered beside each image (#108).

2026-11-20 — The contact menu icon is the pencil sketch at 120×90, and the three contact photos stay the slideshow.

2026-11-20 — Pull requests run `npm run lint` and `npm run test:run` in `www-root` through the `Test` GitHub Actions workflow (#115).

2026-11-20 — Article launch links show a willow leaf and a seed side by side so the two shapes can be compared.

2026-11-23 — Playwright covers the home nav, opening Websites, and opening Sky Terra Nova.

2026-11-23 — Playwright screenshots cover the home nav, `/en/config`, and `/en/config/language`. `npm run test:e2e:update` rewrites them.

2026-11-23 — Pull requests run those Playwright tests from `.github/workflows/test.yml`. Screenshots are 1280×720.

2026-11-23 — The Playwright nav check is one journey: home, `/en/config`, then `/en/config/language`, with a screenshot at each step.

2026-11-23 — Slideshow photos have a small corner radius, including the arrow overlay.

2026-11-24 — Article launch links use the white willow photograph, with a dark green glow on the label.

2026-11-24 — The willow launch leaf takes a wider slice of the ends and draws those ends narrower, and the glow is stacked twice.

2026-12-07 — Closed nav burger bars curve at the ends, fade from the light leaf colour into green or the hover brown, and sit on the centre of the round head.

2026-12-07 — Closed nav bars fade in later in the curl, and the rollover fades between the resting green and the hover brown.

2026-12-07 — Just before the curl stops, the nav bars grow from a dot at the centre of the head into the three bars.

2026-12-07 — Thumbnail pictures bloom in from the right edge, then their labels wipe open from the picture the way nav labels unmask.

2026-12-07 — Reopening the nav runs that bar morph backwards, twice as fast, while the head is still shut.

2026-12-08 — Thumbnail blooms and label wipes are a little shorter, and the gap between rows is a little longer.

2026-12-08 — A thumbnail that leaves the screen shuts its label and folds the picture back to the edge, in about half the entrance time.

2026-12-08 — A refresh no longer flashes the closed nav before the home menu opens.

2026-12-08 — Thumbnail icons sit small on the page, then grow to full size.

2026-12-08 — Thumbnail icons start transparent, then fade in as they grow to full size.

2026-12-08 — Clicking a thumbnail drops the icons a little and fades them out, then opens the page.

2026-12-10 — Leaving or clicking a thumbnail fades the row out in 0.333s, the same length as the thumbnail tween before the bloom.

2026-12-10 — Thumbnail pictures start at a smaller scale before they bloom to full size.

2026-12-16 — A thumbnail row blooms once a quarter of it is in view and folds when less than a quarter is, instead of waiting for nearly its whole height.

2026-11-06 — Fern background is slightly softer, and type is one step larger except the 20px Featured Projects label.

2026-11-06 — Fern background blur is about twice as soft.

2026-11-06 — Fern background contrast is a little flatter, with the same color and softness.

2026-11-20 — Fern background is 1.5× flatter than that pass.

2026-11-20 — Fern background saturation is 12% higher.

2026-11-20 — Brown text is #473829 and green menu text is #196000, a small step darker.

2026-11-23 — Brown text is #3F3224 and green menu text is #165600, another 20% darker.

2026-11-23 — Root type size is back to the browser default. The darker text colors stay.

2026-12-08 — Background is the fern-field photo, graded the same way as the path photo.

---

## Migration record

Steps 1–11. Closed 2026-10-16. Do not add steps here.

## Completed Steps

### Step 1: Legacy App Audit ✅

- Analysed codebase structure, routes, data flow, state management
- Inventoried all animations (GSAP, CSS, Canvas)
- Identified tech debt and migration complexity
- **Deliverables:**
  - [LEGACY_ANALYSIS_FACTS.md](legacy-migration/LEGACY_ANALYSIS_FACTS.md)
  - [LEGACY_ANALYSIS_OPINIONS.md](legacy-migration/LEGACY_ANALYSIS_OPINIONS.md)

### Step 2: Research ✅

- Evaluated frameworks, animation libraries, state management, testing, deployment, i18n, styling
- Assessed agent maintainability for each choice
- **Deliverable:**
  - [STACK_DECISION.md](legacy-migration/STACK_DECISION.md)

### Step 3: Plan & Progress ✅

- Defined 7 migration phases with effort estimates (~10–12 sessions total)
- Established agent maintainability requirements (code conventions, testing, CI/CD)
- **Deliverables:**
  - [MIGRATION_PLAN.md](legacy-migration/MIGRATION_PLAN.md)
  - [PROGRESS.md](PROGRESS.md) (this file)

---

### Step 4: Project Setup & Architecture ✅ (2026-06-29)

- [x] Init Next.js 16 in `modern/` (App Router, React 19, Turbopack)
- [x] Configure TypeScript strict mode (`noUncheckedIndexedAccess`, `noUnusedLocals`, `exactOptionalPropertyTypes`)
- [x] Tailwind CSS 4, ESLint
- [x] Set up Vitest + React Testing Library + jsdom
- [x] Set up Playwright (Chromium, E2E config)
- [x] Install & configure next-intl (`/en/...`, `/es/...` routing, middleware, messages)
- [x] Install GSAP 3 + `@gsap/react` (useGSAP hook wrapper in `src/lib/gsap.ts`)
- [x] Set up Zustand store (`src/store/ui-store.ts` — nav open/close)
- [x] Create AGENTS.md with full code conventions
- [x] Configure Vercel deployment (`vercel.json`)
- [x] Build passes cleanly

---

### Step 5: Data Layer & Content Types ✅ (2026-07-01)

- [x] Typed JSON data model — Zod schemas + TS types (`LocalizedString`, `ContentItem`, `MenuItem`, `SiteData`)
- [x] Validated import of `data.json` via `DataSchema.parse()` at build time
- [x] Content access utilities: `localize()`, `localizeUrl()`, `findByPath()`, `findById()`, `getPathTo()`, `getBreadcrumbs()`, `getContentItems()`, `getSubMenus()`, `getTopMenu()`
- [x] 25 unit tests passing (schema validation + all utilities)
- [x] Copied `data-pretty.json` into `modern/public/content/json/`

---

### Step 6: Layout & Navigation Shell ✅ (2026-07-01)

- [x] App layout — responsive shell with fixed nav, header (breadcrumbs + lang switcher), content area
- [x] Route structure — `[locale]/[...path]` catch-all resolving against JSON tree
- [x] Nav component — Zustand-driven open/close, GSAP staggered item animation with curved margin-left
- [x] Nav canvas bezier shape — ported exact legacy bezier coordinates, GSAP slide in/out
- [x] Breadcrumbs component — path-derived, locale-aware titles, linked
- [x] Language switcher — en↔es toggle preserving current path
- [x] ContentPage placeholder (menu vs leaf rendering)
- [x] Build clean, 25 tests passing

---

### Step 7: Content Views ✅ (2026-07-02)

- [x] Thumbnail grid view (`src/components/thumbnail/thumbnail-grid.tsx`)
- [x] Thumbnail item component (`src/components/thumbnail/thumbnail-item.tsx`) — GSAP stagger entrance
- [x] Article view (`src/components/article/article-view.tsx`) — text/web/image with slideshow
- [x] Video view (`src/components/video/video-view.tsx`) — native `<video>` with H.264/WebM
- [x] Menu/category landing view (`src/components/menu-landing/menu-landing.tsx`) — sub-menu links
- [x] Asset URL utilities (`src/lib/assets.ts`) + 8 unit tests
- [x] ContentPage refactored to dispatch to correct view by item type
- [x] Build clean, lint clean, 33 tests passing

---

### Step 8: Animation & Transitions ✅ (2026-07-02)

- [x] ScrollTrigger for thumbnail items — viewport-based stagger entrance with reverse on scroll out
- [x] GSAP cross-fade slideshow — stacked images with `autoAlpha` transitions, auto-advance timer
- [x] View Transitions API — `experimental.viewTransition` enabled in next.config.ts
- [x] Directional route animations — `nav-forward` (slide left) / `nav-back` (slide right) / `crossfade` (default)
- [x] `transitionTypes` on Links — thumbnails & menu links → forward, breadcrumbs → back
- [x] Header anchored during transitions (`viewTransitionName: 'site-header'`)
- [x] `prefers-reduced-motion: reduce` — disables all view transition animations
- [x] GSAP ScrollTrigger registered globally (`src/lib/gsap.ts`)
- [x] React Compiler compatible (no manual memoization conflicts)
- [x] Build clean, lint clean, 33 tests passing

---

### Step 10: WIP Deploy to Vercel Preview ✅ (2026-10-09)

Reprioritized ahead of remaining Step 9 polish — live preview URL enables visual review of animations and assets. Step 9 closed on 2026-10-06. Smoke checks on the public beta closed this step on 2026-10-09.

**Prerequisites verified:**
- [x] Production build passes locally (`npm run build` in `modern/`)
- [x] `vercel.json` present in `modern/` (`framework: nextjs`; no `outputDirectory`)
- [x] Repo on GitHub: `https://github.com/nikise1/nikart`
- [x] Content images: one git copy at repo-root `public/content/img`; install/build copies into `modern/public/_generated/img/` (gitignored); rewrite `/content/img/*` → `/_generated/img/*`
- [x] Content JSON: one pretty-printed git copy at repo-root `public/content/json/data.json`; install/build minifies it into `modern/public/content/json/data.json` (gitignored). Next imports the pretty repo-root file (2026-10-06)
- [x] Removed the in-app `/dev/content` editor. `npm run json:edit` prints a JSON Editor Online link with the portfolio file already loaded (2026-10-06)
- [x] `sync:images` is symlink-safe (staging copy; never copies onto the legacy folder)
- [x] Node `22` pinned via `modern/.nvmrc` and `modern/package.json` `engines`
- [x] Node runtime moved to `24` (2026-10-07): `.nvmrc` and `engines` are `24` / `24.x`; `@types/node` is `^24`

**One-time setup:**
- [x] Git repo imported to Vercel project [`nikise1s-projects/nikart`](https://vercel.com/nikise1s-projects/nikart)
- [x] Root Directory `modern/`; include files outside root enabled
- [x] Framework Next.js; Node 24 (was 22 in the first project setup); no WIP env vars
- [x] `master` auto-deploys — first Git deploy (`8cc8046`) failed; `e70e2b1` succeeded
- [x] Deployment dashboard: [e70e2b1](https://vercel.com/nikise1s-projects/nikart/EnPwiCayBWymivxog83ojpYMvWnR)

**Post-deploy checklist:**
- [x] `/en/` and `/es/` return 200 on `https://nikart-beta.vercel.app` (2026-10-09)
- [x] Thumbnail images load — `/content/img/stump.png` returns 200 `image/png`
- [x] Nav open/close on the public beta (closed with this step, 2026-10-09)
- [x] Video/games rewrites — `/video_h264/spark.mp4` returns 200 `video/mp4` and `/games/weeds/weeds.swf` returns 200 Shockwave, both via `static.nikart.co.uk`
- [x] `/fl` serves the Ruffle player (`/fl/main.ruffle.swf`)
- [x] Public share URL is `https://nikart-beta.vercel.app` (no login). Branch preview URLs stay behind Vercel Authentication

---

### Step 11: Production Cutover ✅ (2026-10-16)

Closed 2026-10-16. `www.nikart.co.uk` is the production site. The checklist below is complete. `nikart.herokuapp.com` can keep answering until the paid month that started on 2026-10-10 ends.

- [x] Add `nikart.co.uk` and `www.nikart.co.uk` in the Vercel project domains (2026-10-09). Apex redirects to `www`. Production environment
- [x] Point DNS at Vercel (2026-10-09). Apex A `216.198.79.1`. `www` CNAME `f36dbd08a5571687.vercel-dns-017.com`. `static` stays on CloudFront
- [x] Confirm the SSL certificate (2026-10-09). `https://nikart.co.uk` 308s to `https://www.nikart.co.uk`
- [x] Smoke-test the production domain (2026-10-09). Browser pass looked right. `/en`, `/es`, a thumbnail, and `spark.mp4` returned 200
- [x] Cancel the Heroku subscription (2026-10-10). Pay the last invoice, which removes the payment method. The account stays open
- [x] Leave `nikart.herokuapp.com` in place. It stops when the paid month ends. No manual app delete
- [x] Move the Express app to `legacy-2014/` and keep JSON and images at `content/` ([`LEGACY_MOVE.md`](legacy-migration/LEGACY_MOVE.md)) (2026-10-13). `legacy-2014/server.js` serves `content/` at `/content`. Root `package.json` launches `modern`, `legacy-2014`, and `json:edit`
- [x] Rename `modern/` to `www-root/` ([`LEGACY_MOVE.md`](legacy-migration/LEGACY_MOVE.md)) (2026-10-14). Root `package.json` launches `www-root`. Dependabot directory is `/www-root`. Vercel Root Directory is `www-root/` (set 2026-10-15); include files outside that root stays on

---

### Step 9: Polish & Verification ✅ (2026-10-06)

#### 9a: ThumbnailGrid fidelity
- [x] Vertical list layout (not grid) — matches legacy `.thumb-list`
- [x] Item layout: label left + image right — matches legacy `.thumb-item-container`
- [x] Aligned to right side of screen (`ml-auto`)
- [x] Hover: brown border + shadow — matches legacy `.thumb-img:hover`
- [x] `CONTENT_BASE` made relative (`/content`), images symlinked from legacy
- [x] Remove ScrollTrigger from `ThumbnailItem` — stagger on mount instead
- [x] Item initial opacity `0` → `0.05`
- [x] Add entrance delay to grid container slide
- [x] Verify exit via View Transitions — the route `nav-forward` / `nav-back` slide is the list exit; a separate panel slide-out is not required (2026-10-06)
- [x] Match stagger timing to legacy

#### 9b: Background image
- [x] Add `bg.jpg` + gradient fallback to body/layout

#### 9b2: Breadcrumbs fidelity
- [x] Matches legacy positioning and styling
- [x] Staggered notch drop from the page top (rest at `-0.3em`); only new crumbs enter; removed crumbs reverse-exit (`use-breadcrumb-animator.ts`)
- [x] One click navigates — current crumb is not a link, exiting crumbs stay clickable, view-transition snapshots ignore pointer events
- [x] Small screens: ellipsis on ancestor labels (8rem cap); current title uses the leftover width and ellipsizes only if the strip is still too narrow (2026-10-06)

#### 9b3: Language switcher
- [x] Fixed bottom-left, `{{otherversions}}` interpolation

#### 9b4: Dev ergonomics
- [x] `data-component` attributes on all components

#### 9c: Nav fidelity
- [x] Matches legacy positioning, animation, and timing
- [x] `whitespace-nowrap` prevents line wrapping
- [x] Nav animation phase state machine in Zustand (`nav-store.ts`) — startup close-then-open, item stagger, canvas/button sequencing, deferred route navigation on item click
- [x] Central `useNavAnimator` orchestrator mirrors legacy `nav-view.js doAni()` (single tween scope, kill on interrupt)
- [x] NavButton is back-to-main only — hidden on home, shown off main, click reverses the enter tween then navigates to `/`; extra clicks are ignored only while that tween is running so the button cannot stick unclickable after a later reveal

#### 9d: Toolchain maintenance (modern app) ✅ (2026-07-15)
- [x] Added `modern/.nvmrc` with Node `22` to match repo engine target
- [x] Stage 1 safe dependency updates in `modern/`:
  - `next` `16.2.9` → `16.2.10`
  - `eslint-config-next` `16.2.9` → `16.2.10`
  - `next-intl` `4.13.1` → `4.13.2`
  - `tailwindcss` `4.3.1` → `4.3.2`
  - `@tailwindcss/postcss` `4.3.1` → `4.3.2`
  - `vitest` `4.1.9` → `4.1.10`
  - `eslint` `9.39.4` → `9.39.5`
- [x] Stage 2 dependency updates in `modern/`:
  - `react` `19.2.4` → `19.2.7`
  - `react-dom` `19.2.4` → `19.2.7`
- [x] Validation after Stage 1/2: lint clean, tests passing (33/33)

#### 9e: Package manager standardization (modern app) ✅ (2026-07-15)
- [x] Added `packageManager: npm@10` in root and modern `package.json`
- [x] Validation after standardization: npm install clean, lint clean, tests passing (33/33)
- [x] Terminology sync: updated `docs/legacy-migration/MIGRATION_PLAN.md` to use Progress-aligned `Step` labels instead of `Phase`

#### 9f: Flash archival route (`/fl`) ✅ (2026-08-04)
- [x] Ruffle-based `/fl` page in `modern/` (legacy SWF + flashVars)
- [x] `/fl/en` and `/fl/es` redirects set locale cookie (legacy parity; explicit paths so they cannot steal `/fl/main.swf`)
- [x] Unit tests for `flash-config` helpers
- [x] Fix blank SWF: serve `data.json`, Ruffle `base` URL, `window.nikart` bridge, AS2 player settings
- [x] Fix empty `#swf_container`: self-host Ruffle at `/ruffle/ruffle.js` (CDN path `/dist/ruffle.js` was 404)
- [x] Remove lizard tongue chord in Ruffle: copy `modern/public/fl/main.swf` to `main.ruffle.swf` and edit only that copy (two open `curveTo` strokes with `moveTo(0,0)` before each); `/fl` loads the copy so the Animate export stays untouched
- [x] Mobile taps on `/fl`: prime an AVM1 hover before the touch press so the lizard receives `rollOver` (a bare tap was a drag and did not register) (2026-10-10)
- [x] Document current Ruffle preview + options for Flash on `static.nikart.co.uk` (`docs/RUFFLE_PREVIEW.md`, 2026-09-15)
- [x] Add AwayFL as a dual-player option for S3 Away3D / AS3 (keep Ruffle on `/fl`)
- [x] Mock AwayFL popup for static Flash (`/fl/away`, `/static` proxy, Claro first; same HTML→SWF path for games/banners/websites/3d). Vendored AVM2 ABC catalogs that npm omits.
- [x] Temporary local SWF compare kit: one HTML page per SWF with generic Ruffle + AwayFL players (Ruffle autoplay on); menu/popWin open `/swf-compare/` (2026-09-15)
- [x] Commit `/swf-compare/pieces/` SWFs and sidecars so the Vercel preview can live-play them (2026-09-22)
- [x] Commit Ruffle + AwayFL runtimes (`public/ruffle`, `public/awayfl`) so compare pages work on Vercel, not just locally (2026-09-22)
- [x] Fit AwayFL to the pane (viewport = column size, not SWF pixels / `100%` of the window) so compare stages match Ruffle (2026-09-22)
- [x] Keep compare `.stage` height with SWF `aspect-ratio` so AwayFL `position:absolute` canvas is not clipped; pass pane CSS pixels as `w`/`h` (2026-09-22)
- [x] Copy child SWFs/XML sidecars for compare pages (resolve Loader URLs from the SWF directory, not the XML file) (2026-09-24)
- [x] Copy JPEG sidecars the SWFs load at runtime (`img/fin_del_juego.jpg`, Escalera `img/p_{n}/{i}.jpg`, DAE textures) (2026-09-24)
- [x] Load compare-kit movies from `static.nikart.co.uk` through `/static` so child files come from the origin (2026-09-24)
- [x] Proxy `/static` with a Node route handler so Vercel preview can fetch the HTTP origin (2026-09-24)
- [x] Drop the `next.config` `/static` rewrite so Vercel cannot bypass the Node proxy (HTTPS preview was still blank) (2026-09-24)
- [x] Switch compare-kit movies back to `/swf-compare/pieces/{id}/` copies after the origin `/static` proxy still failed on Vercel (2026-09-24)
- [x] Add the legacy lizard Flash site (`/fl/main.swf`) to the compare kit in both Ruffle and AwayFL (2026-09-27)
- [x] Link the compare index topnav and intro note to `/swf-compare/pieces/lizard-site/` (2026-09-28)
- [x] Stop Safari aborting lizard `main.swf` on the compare page: drop document `<base href="/fl/">`, load the pieces copy, share one SWF fetch, start AwayFL after Ruffle, pin `/fl/en` and `/fl/es` so they cannot capture `/fl/main.swf`, rewrite `/swf-compare/pieces/content/` to `/content/` for AwayFL (2026-09-28)
- [x] Point AwayFL lizard LoadVars `../content/json/data.json` at `/content/` (AwayFL logs that relative URL against the compare HTML page, so `_root.dataLoaded` stayed false) (2026-09-28)
- [x] Rebase the compare kit onto master and load the lizard movie from `main.ruffle.swf` (same Ruffle tongue-chord copy as `/fl`) instead of the Animate `main.swf` export (2026-09-29)
- [x] Host-side AwayFL LoadVars `onData` patch in `modern/public/awayfl/loadvars-ondata-patch.js` (prototype slot was READ_ONLY so the lizard’s JSON `onData` override was dropped); notes for an upstream `awayfl/avm1` PR in `docs/AWAYFL_LOADVARS.md` (2026-09-29)
- [x] Compare-kit index cards and piece topnav prev/next follow `swf-compare-catalog.json` order (they used two different A–Z sorts) (2026-09-29)
- [x] Compare-kit per-page Ruffle/AwayFL visibility in `localStorage` (`swf-compare-pages`); committed defaults in `visibility-defaults.json`; Hide/Show next to each player; index card flags are clickable (2026-09-29)
- [x] Compare-kit movies load from `https://static.nikart.co.uk` (CloudFront HTTPS + CORS); lizard stays on `/fl/main.ruffle.swf`; piece binaries are gitignored (2026-10-05)
- [x] Fix Vercel `noUnusedLocals` on `originMoviePath(id)` so the HTTPS-origin compare-kit build can deploy (2026-10-05)
- [x] Move compare pages to `/swf-compare/{id}/` and delete `public/swf-compare/pieces/` (2026-10-05)
- [x] Gitignore generated `public/ruffle/` and `public/awayfl/` copies (keep `loadvars-ondata-patch.js`; `postinstall`/`prebuild` restore the runtimes) (2026-10-05)
- [x] Fix `docs/diagrams/*.svg` encoding (invalid XML control chars / bare `&`) and HTTPS+CORS labels (2026-10-05)
- [x] Drop leftover `/swf-compare/pieces/` aliases (rewrite, LoadVars remap, movie-path strip, visibility id parser) (2026-10-05)
- [x] Size compare stages from each SWF header, not the `data.json` popup window or the stretched column. Avis is 500×500 (window was 600×600); banners use their own stage (300×250, 728×90, and so on) (2026-10-06)
- [x] Compile compare HTML and a full-window fill page per movie from `modern/public/swf-compare/pages.json` (gitignored outputs; fill background is the legacy embed color) (2026-10-06)
- [x] Portfolio launch buttons and `popWin` open `/swf-compare/{id}/fill.html` (2026-10-06)
- [x] Stop AwayFL stretching a 300×150 bitmap to the CSS stage: set the stage size twice so both canvas axes update (2026-10-06)
- [x] Compare index/piece links are root-absolute; redirect `/swf-compare` → `/swf-compare/index.html` so cards work without `/index.html` (2026-10-06)
- [x] Fill pages and `/fl` stretch into a viewport-sized box clipped to the SWF stage aspect ratio (`exactFit`), so off-stage content is masked (2026-10-06)
- [x] `/fl` overrides root `globals.css` portfolio background with `!important` black (same as `/fl/away`) so letterbox regions stay black (2026-10-06)
- [x] Remove `/fl` `fl-fallback` links and the shared `fl-fallback` class (2026-10-06)
- [x] `/fl` Ruffle uses `autoplay: "on"` + `unmuteOverlay: "hidden"` like compare fill pages (2026-10-06)
- [x] Dropped `flash-video-guard` / FLV Web Audio suppress and HTML5 `VideoView` pause-on-unmount — those edits did not stop leaked Flash video audio (2026-10-07)

#### 9g: Slideshow interaction ✅ (2026-09-07)

- [x] Extract `Slideshow` from `ArticleView` (`src/components/slideshow/slideshow.tsx`)
- [x] Swipe left/right to change slides (pointer events, 48px threshold)
- [x] Hover zones: left/right thirds show gradient arrows and click prev/next (no pause); middle third pauses with a two-bar glyph
- [x] Centre click toggles sticky play/pause (hovering the middle then clicking locks pause; a second click plays even while still hovering)
- [x] Left/right click flashes arrows then fades them on all devices, including desktop hover
- [x] Progress `n / total` centred under the images, clickable to advance
- [x] Colocated unit tests for arrows, swipe, pause zones, progress click, and single-image mode

#### 9j: Mobile article heading width ✅ (2026-10-06)

- [x] Article and video `h1` elements stay `text-2xl` (1.5rem / 24px, line-height 2rem).
- [x] Below `md`, the heading is `calc(100% - 5.5rem)` wide and aligned to the end. The closed menu curl is 90px wide at `left: 0`, and this inset clears it, including at 641px where `sm` had already restored a full centered line.
- [x] From `md` (768px) up the heading is full width and centered. Thumbnail row height and list gap stay as they were.

#### 9i: Article and video enter/exit ✅ (2026-10-06)

- [x] Legacy fades the whole article or video panel (`timeArticleOut` 0.5s, `timeArticleIn` 1.5s). Modern only faded the panel in over 0.4s, so leaving it cut.
- [x] Title, slideshow or player, description, and launch link each leave and arrive on their own. Leave is 240ms, each next block starts 40ms later (about 360ms for a full article). Arrival starts 60ms in, same stagger. Shorter than the legacy fade-in.
- [x] These blocks are not inside the thumbnail route transition, so the page slide does not replace the content fade.
- [x] `prefers-reduced-motion` still zeros the animation.

#### 9h: Breadcrumb entrance animation ✅ (2026-09-10)

- [x] Image notches (`stump.png`) drop in from above the page top, staggered with nav `staggerIn`
- [x] Labels unmask via `clip-path` inset (left-to-right, 0.75s) so crumb slots stay put
- [x] Only newly added crumbs enter; removed crumbs mask out then the notch moves up
- [x] Notch rest matches the original slightly-negative Y (`-0.3em`)
- [x] Hidden while nav is open; trail lives in Zustand so view-transition remounts still add/exit only the changed suffix
- [x] Rendered outside the `site-header` view-transition group so the entrance is not frozen on navigation

---

### Cloud Agent Dev Environment ✅ (2026-09-07)

- [x] Added repo-managed `.cursor/environment.json` (default image, Node 22 preinstalled)
- [x] `install` installs both apps: `npm install --prefix legacy-2014 && npm install --prefix www-root` (`www-root` `postinstall` copies Ruffle + syncs content images). Retargeted when `modern/` was renamed (2026-10-14)
- [x] `terminals`: `www-root` (Next.js dev :3000) and `legacy` (Express/Swig :5000); `ports` 3000 + 5000 exposed
- [x] Verified end-to-end: install idempotent, lint clean, 59 unit tests passing, production build clean
- [x] Both servers serve: modern `/` → `/en` (200), `/es` (200); legacy `/` → 302, `/html5/` (200)

---

### Oxlint and Oxfmt in `modern/` ✅ (2026-10-07)

- [x] Replaced ESLint and `eslint-config-next` with Oxlint 1.87 (`oxlint --type-aware`) and Oxfmt 0.72
- [x] Configs (`.oxlintrc.json`, `.oxfmtrc.json`) live in `modern/` and do not format or lint the legacy app
- [x] Kept the Next.js core-web-vitals / `typescript-eslint` recommended bar: React hooks, the six jsx-a11y warnings, and `no-explicit-any`
- [x] `npm run lint` and `npm run format:check` are clean

### Same-origin `_self` links ✅ (2026-10-07)

- [x] Article launch links with a `_self/` prefix resolve against `/html5/`, so `../fl` is `/fl` from any route depth (`/en/config/fl` no longer opens `/en/fl`).
- [x] `/html5`, `/html5/en`, and `/html5/es` are outside locale middleware. Home redirects to `/`. Language links set `NEXT_LOCALE` and open `/en` or `/es`.
- [x] Flash `popWin` and the compare-kit bridge resolve movie-relative remainders (`../fl`, `en`, `es`) against `/fl/main.ruffle.swf`.

### TypeScript 6 ✅ (2026-10-07)

- [x] `modern/` devDependency `typescript` is `^6` (6.0.3)
- [x] `tsconfig.json` sets `"types": ["node"]` so Node globals stay typed after TypeScript 6 stops auto-including every `@types` package
- [x] `tsc --noEmit`, Next.js production typecheck, and 133 unit tests pass

### Remove floating language switcher ✅ (2026-10-09)

- [x] Removed `LanguageSwitcher` and the empty `site-header` that only held it. Language stays on the Config menu item (`Español` / `English`).

### Vercel Web Analytics ✅ (2026-10-09)

- [x] `@vercel/analytics` in `modern/`, `<Analytics />` in the root layout
- [x] Web Analytics enabled on the Vercel project. Page paths are the content report (`/en/...`, `/es/...`)

### Hide HTML5 self-links ✅ (2026-10-09)

- [x] Thumbnail menus omit children whose id is `html5`, matching legacy HTML5 (`thumb-view.js`). Flash still appears under Config. The source menu is unchanged, so a direct URL can still open the item.

### TypeScript 7 ✅ (2026-10-08)

- [x] `modern/` devDependency `typescript` is `^7` (7.0.2), the native compiler
- [x] `tsconfig.json` is unchanged. It already matches the TypeScript 6/7 options (`strict`, `module: esnext`, `moduleResolution: bundler`, `target: ES2017`, `"types": ["node"]`, `paths` without `baseUrl`)
- [x] Next.js 16.3.8 typechecks with the project `tsc` (`experimental.useTypeScriptCli` stays at its default, `true`). `next.config.ts` does not opt out
- [x] `tsc --noEmit`, `next build` (TypeScript step), Oxlint `--type-aware`, and 133 unit tests pass
- [x] `@vercel/node` still depends on TypeScript 5.9.3 for the Vercel CLI. That copy is separate from the app compiler

---

## Migration steps

| Step | Description | Status |
|------|-------------|--------|
| 1 | Legacy App Audit | ✅ Done |
| 2 | Research | ✅ Done |
| 3 | Plan & Progress | ✅ Done |
| 4 | Project Setup & Architecture | ✅ Done |
| 5 | Data Layer & Content Types | ✅ Done |
| 6 | Layout & Navigation Shell | ✅ Done |
| 7 | Content Views | ✅ Done |
| 8 | Animation & Transitions | ✅ Done |
| 9 | Polish & Verification | ✅ Done |
| 10 | WIP Deploy to Vercel Preview | ✅ Done |
| 11 | Production Cutover | ✅ Done |

---

## Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-06-24 | Option C repo structure (additive) | Lowest friction, legacy Heroku untouched, modern in `modern/` |
| 2026-06-24 | Next.js 16 (App Router) | SPA + shared state + agent-first tooling |
| 2026-06-24 | GSAP 3.15 | Direct migration path from legacy GSAP 1.x, now free |
| 2026-06-24 | Zustand + URL state | Minimal global state, URL-driven nav |
| 2026-06-24 | Vitest + Playwright | Fast units + visual E2E for animation fidelity |
| 2026-06-24 | Vercel | Native Next.js, preview deploys, Adapter API exit |
| 2026-06-24 | next-intl | URL-based i18n, SEO-friendly |
| 2026-06-24 | Tailwind CSS 4 | Agent-friendly, zero runtime |
| 2026-07-28 | `modern/` is the main app; run via `npm run modern` | Root AGENTS.md documents one-word `modern` shortcut |
| 2026-09-02 | Step 10 (Vercel preview) before remaining Step 9 polish | Live preview URL needed for visual review of animations/assets |
| 2026-09-07 | Vendor `modern/public/content/img` + drop `outputDirectory` | Vercel Root Directory cannot follow the legacy symlink; `.next` as output breaks Next.js middleware/SSR |
| 2026-09-07 | `sync:images` never copies onto the legacy symlink | `cp` errors when dest is `../../../public/content/img` (same dir as source) |
| 2026-09-07 | Keep a single git copy of images at repo-root `public/content/img` | Avoid duplicates and leave the legacy app untouched; modern copies at install/build |
| 2026-09-07 | Generated images live at `modern/public/_generated/img` | Distinct from legacy `public/content/img` so gitignore cannot collide; app still uses `/content/img/` via rewrite |
| 2026-10-05 | Gitignore generated Ruffle/AwayFL copies | `postinstall`/`prebuild` already copy them; keep the LoadVars patch and vendored ABC catalogs |
| 2026-10-05 | Restore `docs/diagrams/*.svg` to UTF-8 | Files were invalid XML (C0 control chars, bare `&`) and still said HTTP S3 / no CORS |
| 2026-10-06 | Agents paste the Vercel branch preview URL | Root `AGENTS.md`: after push, the summary includes the stable preview from the PR’s Vercel comment, not `nikart-beta.vercel.app` |
| 2026-10-06 | One branch per chat | Root `AGENTS.md`: follow-up work in the same conversation stays on the chat’s existing branch |
| 2026-10-06 | Compile SWF compare pages from `pages.json` | The HTML files were copies of one template; gitignore the output and generate a full-window fill page per movie |
| 2026-10-06 | Fill/`/fl` clip to stage aspect ratio | Stretching the player to the full viewport showed off-stage content; mask to native ratio with `exactFit` |
| 2026-10-06 | Absolute `/swf-compare/…` hrefs + redirect | Relative index cards broke when the URL was `/swf-compare` without `/index.html` |
| 2026-10-06 | One pretty-printed git copy of portfolio JSON at repo-root `public/content/json/data.json` | Flash still requests `/content/json/data.json`, so install/build minifies that file into the Next public path |
| 2026-10-06 | Edit portfolio JSON in JSON Editor Online | `npm run json:edit` loads the file via the site’s `#left=json.` hash. Saying “edit json data” in a chat follows root `AGENTS.md` |
| 2026-10-06 | Close Step 9 | Tracked polish is complete. Thumbnail list exit stays the route view transition |
| 2026-10-06 | Weekly Dependabot for `/modern` only | Root and `public/html5/` are deprecated and will be decommissioned. Group minor and patch; one PR per major. Manual `@cursor` comment for a migration. Monthly library radar stays a Cursor automation and uses the same scope |
| 2026-10-07 | Modern runtime is Node 24 LTS | Node 22 is Maintenance LTS. Vercel builds and functions support `24.x` (the default) and do not yet run `26.x`. Node 26 stays Current until 2026-10-28. Legacy root stays on Node `22.x` |
| 2026-10-07 | TypeScript 6 in `modern/` | `typescript@^6` (6.0.3). `"types": ["node"]` replaces the old default of loading every `@types` package. `@vercel/node` keeps TypeScript 5.9.3 for its own tooling |
| 2026-10-07 | Oxlint + Oxfmt for `modern/` only | ESLint stays blocked on the TypeScript 7 compiler API. Oxlint type-aware rules use the native checker. Oxfmt formats this app. Legacy root is out of scope |
| 2026-10-07 | `_self/` links are root-absolute | Article links resolve against `/html5/`; Flash `popWin` resolves against `/fl/main.ruffle.swf`. Nested routes were turning `../fl` into `/en/fl` |
| 2026-10-08 | TypeScript 7 in `modern/` | `typescript@^7` (7.0.2). Oxlint already type-checks through `oxlint-tsgolint`, so the lint setup stays. Next.js 16.3.8 runs project-local `tsc` during `next build`. `@vercel/node` keeps TypeScript 5.9.3 for its own tooling |
| 2026-10-09 | Monthly library radar (Oct 2026) | Docs-only PR: Vitest 5 browser mode + Lingui 6 as discussed options; `vercel` CLI audit gap flagged. See `docs/radar/2026-10.md` |
| 2026-10-09 | Drop the floating language switcher | Config → Español / English is the language control. The fixed bottom-left link duplicated it and hid whenever the menu was open |
| 2026-10-09 | Vercel Web Analytics for content views | Hobby page views by URL. `<Analytics />` in the root layout. Custom events stay off Hobby |
| 2026-10-09 | Close Step 10 | Public beta `https://nikart-beta.vercel.app` serves `/en`, `/es`, images, video/games rewrites, and `/fl`. Branch previews stay behind Vercel Authentication. Production DNS cutover is Step 11 |
| 2026-10-09 | Cancel the Heroku account at the end of Step 11 | Deleting the app is not enough to stop the account. Close it only after DNS is on Vercel, the app is gone, invoices are saved, and any open or current-period balance is paid |
| 2026-10-09 | Production DNS is on Vercel | Apex A `216.198.79.1`, `www` CNAME `f36dbd08a5571687.vercel-dns-017.com`. Apex redirects to `www`. The Vercel project card is the source of the records, not the generic `76.76.21.21` address |
| 2026-10-09 | Production smoke test passed | `www.nikart.co.uk` looked right in the browser. HTTP checks returned 200 for `/en`, `/es`, a thumbnail, and `spark.mp4`. Heroku app deletion is next |
| 2026-10-10 | Heroku subscription cancellation is enough | Pay the last invoice and let that remove the payment method. Keep the account. Leave `nikart.herokuapp.com` until the paid month ends. No manual app delete and no account close |
| 2026-10-10 | Legacy move plan: folder first, archive at cutover | [`LEGACY_MOVE.md`](legacy-migration/LEGACY_MOVE.md). First pass kept a `legacy/` folder so Heroku could still boot this repo. Superseded the same day |
| 2026-10-10 | Legacy move plan: archive, then remove | Heroku does not need to keep deploying this repo. Freeze `archive/legacy`, delete the Express app from `master`, move `public/content/` under `modern/content/`. Superseded 2026-10-12 |
| 2026-10-12 | Legacy stays in-repo as `legacy-2014` | [`LEGACY_MOVE.md`](legacy-migration/LEGACY_MOVE.md). Versions and skins are sibling folders. `modern/` will be renamed. Shared JSON and images move from `public/content/` to `content/`. The new folder name is still open |
| 2026-10-12 | Legacy folder year is 2014 | The Express app moves to `legacy-2014/` |
| 2026-10-13 | Carry out the legacy move, leave `modern/` named | Express sources are in `legacy-2014/`. Pretty JSON and images are repo-root `content/`. Next still imports and syncs that tree. The Next folder name is still open, so Vercel Root Directory stays `modern/` |
| 2026-10-14 | Next.js folder is `www-root/` | Renamed from `modern/`. Root script is `npm run www-root`. Dependabot, gitignore, and the Cloud Agent install follow that folder. Vercel Root Directory changes to `www-root/`. Include files outside the root stays on so `content/` still syncs |
| 2026-10-15 | Vercel Root Directory is `www-root/` | The project setting now matches the folder. Include files outside that root stays on. The 2026-10-14 preview failed while the setting was still `modern/` |
| 2026-10-16 | Split portfolio JSON into menu links, items, and shared text | First post-migration change. `main.json`, `items.json`, and `other.json` compile to the existing `data.json` shape. A content id can sit in more than one menu and is defined once |
| 2026-10-16 | Close the migration | Step 11 is done. The write-up stays in `docs/legacy-migration/`. Later decisions go in this log. How-to notes stay in `www-root/README.md` and `www-root/AGENTS.md` |
| 2026-10-19 | Post-migration phase | `MIGRATION_*`, `LEGACY_*`, and `STACK_DECISION.md` are archived under `docs/legacy-migration/` and are not updated. This log is where later changes are recorded |
