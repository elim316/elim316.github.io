# Elias Lim, Personal Portfolio

Live site: [https://elim316.github.io/](https://elim316.github.io/)

<!--
================================================================================
AGENT HANDOFF & CONTINUATION GUIDE (HIDDEN FROM PUBLIC GITHUB RENDER)
================================================================================
If you are an AI coding assistant (1P Google Gemini CLI / Antigravity, or 3P
Claude Code, Cursor, Windsurf, GitHub Copilot, OpenAI Codex, etc.) working on
this repository for Elias Lim, read this entire hidden specification before
making any changes. After completing your changes, keep `README.md` (this hidden
comment block), `.cursorrules`, and `.github/copilot-instructions.md`
synchronised so the next agent can pick up seamlessly where you left off.

1. OWNER PREFERENCES & EDITORIAL RULES (STRICT)
--------------------------------------------------------------------------------
- Spelling: Always use British English spelling across all UI copy, comments,
  and documentation (e.g., visualiser, customisable, synchronised, centralised,
  personalise, modelling, defence, behaviour, colour, centred, optimised).
- Punctuation & Formatting: Avoid em dashes, en dashes, and middle-dot separators
  in prose, UI copy, and replies (use colons, commas, slashes, or parentheses).
  Avoid bold text formatting in prose or chat replies.
- No Decorative Emojis: Never add decorative emojis (such as robot, wrench, or
  rocket emojis) in headers, badges, or documentation, as they make interfaces
  look "vibe-coded". Keep only minimal functional toolbar symbols and clean
  inline SVG vector icons.
- Privacy & Security: Never include Elias's personal email address, internal
  corporate URLs/shortlinks, internal codenames, unpublished commercial revenue
  metrics, or external CDN scripts anywhere in `index.html`, `app.js`,
  `projects.json`, sandboxes, or documentation.
- No Vibe-Coded Tropes: Do not add fake glowing status indicators or
  meaningless sci-fi filler text. Never re-add ambient hero particle canvases
  or View Transitions theme-toggle ripples. Every visual schematic must
  represent the real technical architecture of that system.
- Company Naming: Always refer to Grab simply as `Grab` (never `Grab TIS`).
  Always use `astar-logo.png` for the A*STAR company logo badge.

2. REPOSITORY ARCHITECTURE (ZERO-DEPENDENCY STATIC SITE)
--------------------------------------------------------------------------------
This site is deployed directly via GitHub Pages (`https://elim316.github.io/`)
and pre-configured with `vercel.json` for zero-config Vercel deployment from
`main` with zero build steps, bundlers, or external CDN script/font dependencies:
- Local Dev Server: Run `python3 -m http.server 8000` (or `npx serve .`) in the
  repository root and open `http://localhost:8000`.
- `index.html`: Semantic structure with sticky glass navbar + `2px` scroll
  progress hairline (`#nav-scroll-progress`), 4 active full-bleed scroll-animated
  hardware stages, interactive experience timeline (`#journey`), 6-card
  highlights carousel (`#highlights-section`), filterable 14-project grid
  (`#projects`), peer-reviewed IEEE research (`#publications`), interactive
  toolkit (`#stack`), 3D Titanium Pocket Card inside `#closing-cta`, Closer Look
  architecture modal (`#closer-look-backdrop`), and Command+K recruiter Q&A
  palette (`#cmd-backdrop`).
- `styles.css`: Apple-inspired minimal design system in Light Mode by default
  (`:root`), with full OLED Dark Mode variables under `[data-theme="dark"]`,
  luminous non-triangle liquid-glass hover fade overlays on `.bento-spec-tile`,
  `.highlight-card`, and `.project-card` (fading out the resting 2px top blue
  hairline on `.bento-spec-tile:hover`), opt-in `Studio` creative UI mode under
  `html[data-style="studio"]` working across both Light and OLED Dark themes
  (translucent polygon backdrop, chamfered bezels and cards, counter-shifting
  architectural slabs, diagonal corner prism overlay, and parallelogram
  buttons), dedicated `390px` mobile and `768px` tablet responsive rules,
  reduced-motion fallbacks, and reduced-transparency solid surface fallbacks
  (`var(--bg-elevated)`).
- `app.js`: Single coalesced `onViewportScroll()` RAF loop, decoupled Light/Dark
  theme (`#theme-toggle-btn`, `eliaslim_theme_pref`) and `Studio` creative UI
  mode (`#studio-toggle-btn`, `eliaslim_style_pref`, on-demand Light/Dark
  `initStudioBackdropCanvas()`), scroll-driven 3D stage physics (cached stage
  nodes), cursor-tracked metallic wordmark specular reflections, About Me
  chapter switcher, flagship sandboxes, bespoke per-project SVG visualisations,
  zero-dependency HiDPI Canvas 3D FoldRun protein ribbon visualiser
  (`initFoldRun3DViewer()`), engineering trade-offs callout, grounded Command+K
  recruiter Q&A (`PORTFOLIO_QA` + `QUICK_PROMPTS`), live in-place GitHub
  freshness badges (`initScalableProjects()`), and GPU-composited 3D Titanium
  Pocket Card (`initIphoneStudioIntro()`, positioned in `#connect-pocket-stage`
  directly above `#projects`).
- `projects.json`: Declarative 15-project catalogue (each with `tradeoff`
  rationale) and `excludedRepos` list.
- `fonts/`: Self-hosted `SFProDisplay-*.woff2` and `SFProText-*.woff2` webfonts
  used across the main site and all 3 sandboxes.
- `audio/`: 8 neural voice-over tracks (`stage-builder.mp3`,
  `stage-profile-google.mp3`, `stage-profile-grab.mp3`,
  `stage-profile-astar.mp3`, `stage-profile-beyond.mp3`, `stage-tracer.mp3`,
  `stage-dossier.mp3`, `stage-research.mp3`).
- `video/`: 1080p 30fps Apple keynote portfolio launch film
  (`portfolio-film.mp4`, `portfolio-film-poster.jpg`, `portfolio-film.vtt`)
  and 1:11 Antigravity Agent Tracer launch film (`agent-tracer-film.mp4`,
  `agent-tracer-film-poster.jpg`, `agent-tracer-film.vtt`) opened from
  `#hero-watch-film-btn`, `#tracer-watch-film-btn`, and `⌘K` inside the shared
  `#film-modal-backdrop` (`preload="none"` for zero initial landing page overhead).
- `astar-logo.png`, `favicon.svg`, `og-image.png`: Static visual assets.
- `vercel.json`: Static hosting and strict self-hosted security headers (`CSP`,
  `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`).
- `.cursorrules` & `.github/copilot-instructions.md`: Hidden agent rule files
  mirroring this handoff specification for 1P and 3P coding agents.
- `sandbox/agent-tracer/` (`index.html`, `sandbox-mock.js`,
  `vendor/vis-network.min.js` v9.1.9, `vendor/marked.min.js` v12.0.2):
  100% self-hosted zero-backend interactive browser sandbox of Antigravity Agent
  Tracer (`https://elim316.github.io/sandbox/agent-tracer/`), intercepting all 6
  `/api/*` endpoints in `window.fetch` across 3 preloaded multi-agent scenarios
  with strict CSP, fail-closed `postMessage` origin verification, and URL-parsed
  HTML sanitisation (`sanitizeRenderedHtml`).
- `sandbox/meeting-prep/` (`index.html`): Self-hosted interactive sandbox of the
  Smart Meeting Prep & Dossier Agent (`https://elim316.github.io/sandbox/meeting-prep/`)
  with multi-column Week Calendar, Google Docs Briefing workspace, strict CSP,
  and fail-closed `postMessage` origin verification.
- `sandbox/uq-battery/` (`index.html`): Self-hosted interactive sandbox of the
  IEEE Xplore Doc `11249263` Battery Health UQ & XAI Digital Twin
  (`https://elim316.github.io/sandbox/uq-battery/`) plotting CNN State-of-Health
  forecasts alongside calibrated Adaptive Conformal Inference intervals (`90%`,
  `95.2%`, `98.9%`), 4-method XAI attribution sheet, strict CSP, and fail-closed
  `postMessage` origin verification.

3. VISUAL SYSTEM, SECURITY & LAYOUT GUARDRAILS
--------------------------------------------------------------------------------
- Security & CSP: Every HTML entry point (`index.html` and all 3 sandboxes)
  carries a strict `<meta http-equiv="Content-Security-Policy">` and
  `<meta name="referrer" content="strict-origin-when-cross-origin">`. All JS
  libraries (`vis-network` 9.1.9, `marked` 12.0.2) and webfonts (`SF Pro`) are
  vendored locally so zero third-party CDNs execute code on the site.
- Button Hierarchy: Paired CTA buttons must always pair `.apple-pill.solid`
  (blue primary `#0066cc`) for the primary action with `.apple-pill.outline`
  for the secondary action. Never style both buttons in a pair with the same
  solid colour.
- 5 Active Scroll-Animated Hardware Stages (`initHeroScrollPhysics()`):
  1. `#about` (Wordmark: `PROFILE`, immediate above-the-fold hero)
  2. `#showcase-agent-tracer` (Wordmark: `TRACER`)
  3. `#showcase-jumpgate` (Wordmark: `JUMPGATE`)
  4. `#showcase-algo-studio` (Wordmark: `ALGO`)
  5. `#showcase-uq-xai` (Wordmark: `RESEARCH`)
  On scroll, `app.js` interpolates `--deck-tilt`, `--deck-scale`, `--deck-y`,
  `--wordmark-y`, and `--wordmark-scale` inside the single shared
  `onViewportScroll()` RAF loop using cached stage nodes. On `mousemove`,
  `app.js` updates only `--wordmark-spot-x` and `--wordmark-spot-y` (never move
  the words on mousemove, and never apply mouse tilt to `.hardware-deck`).
- Anti-Clipping & Overflow Guardrails (`styles.css`):
  - `.hardware-bezel`, `.bezel-grid`, `.bezel-pane`, and `.about-mini-card` must
    preserve `min-width: 0; max-width: 100%; box-sizing: border-box; overflow: hidden;`.
  - `.project-visual` stays uniform at `184px` desktop height (`auto` on `<=640px`).
  - Never apply `stroke` directly to `<g class="clickable-node">` or `<text>` in
    SVG; target child shapes and keep `stroke: none !important` on SVG `<text>`.
  - Closed modal backdrops (`.closer-look-backdrop`, `.cmd-backdrop`) must keep
    `visibility: hidden` when closed and `visibility: visible` when `.is-open`
    so keyboard focus cannot reach hidden modals, with `.cmd-backdrop` (`z-index: 100`)
    stacked cleanly above `.closer-look-backdrop` (`z-index: 95`).

4. HOW TO ADD OR UPDATE PROJECTS
--------------------------------------------------------------------------------
- Curated Projects (`PROJECTS` in `app.js` & `projects` in `projects.json`):
  There are 15 curated projects across 3 categories (`agentic`, `fullstack`,
  `ml`), plus `SPECIAL_SHOWCASES["foldrun-showcase"]` for the interactive 3D
  FoldRun protein visualiser. Every curated project includes a `"tradeoff"`
  engineering decision note displayed in `#closer-look-tradeoff-box`.
- Custom Visualisations (`getProjectVisual(project)` in `app.js`):
  IMPORTANT: Never use a generic "3 boxes lined up" diagram for any project.
  When adding a new project:
  1. Add the project object (including `"tradeoff"`) to `PROJECTS` in `app.js`
     and `projects` in `projects.json`, plus an entry in `PROJECT_TRADEOFFS`.
  2. Add a dedicated `case '<project-id>':` in `getProjectVisual(project)` in
     `app.js` with a custom SVG schematic tailored to the project's architecture.
- Excluded Repositories (`excludedRepos` in `app.js` & `projects.json`):
  Keep `elim316`, `elim316.github.io`, `ntu-pathfinder-codelab`, `resume-studio`,
  `CSC2106-IoT`, `WeatherPredictor`, `yolov6-object-detector`,
  `Opencv-real-time-face-detection`, `INF2007_Week2_Lab`, `mylab2`,
  `Google-Certificate---Introduction-to-Github`, `Wind-City-BrainHack-2023`, and
  `COMPUTERFUNCTION-Easy` excluded so `initScalableProjects()` does not
  auto-import them from the GitHub API.
- Cache Busting on Every Update:
  Whenever you edit `styles.css`, `app.js`, or any embedded sandbox, increment
  the `?v=YYYYMMDDx` query string in `index.html` (and bump `cacheKey`
  `gh_repos_v7_elim316` in `app.js` if the project catalogue changes).

5. CURRENT STATE & CHANGELOG (UPDATE THIS BEFORE ENDING YOUR SESSION)
--------------------------------------------------------------------------------
- Last updated: 2026-12-15
- Asset version in `index.html`: `app.js?v=20261215e` and `styles.css?v=20261215e` (`audio/stage-jumpgate.mp3?v=20261215e`; `portrait.webp`, `video/hero-ambient-poster.jpg`, `video/hero-ambient-dark.mp4`, `video/hero-ambient-dark-poster.jpg`, `video/agent-tracer-film-poster.jpg`, `video/algo-studio-demo.mp4`, `thumb-*.jpg`, and updated `audio/*.mp3` tracks at `?v=20261214b`; `apple-touch-icon.png` and `video/portfolio-film.mp4` at `?v=20261214a`; Meeting Prep sandbox at `?v=20261213c`)
- Portrait hosting note: `portrait.webp` (transparent-background cutout, 420x504) is uploaded directly to `elim316/elim316.github.io` (`main`) and intentionally kept out of the local Jetski folder (and out of `DEPLOY_FILES` in `deploy_github_pages.py`, which never deletes remote files).
- SessionStorage cache key in `app.js`: `gh_repos_v7_elim316`
- Recent milestones completed:
  * Four featured showcases and Jumpgate overview (`?v=20261215e`): expanded `#featured` from 3 to 4 showcases with matching metallic titanium wordmarks and alternating brushed-silver frames (`TRACER` full-width `surface-white`, `JUMPGATE` copy-left `surface-alabaster`, `ALGO` preview-left `surface-white`, `RESEARCH` copy-left `surface-alabaster`); added `#showcase-jumpgate` with an interactive 3-probe dual-VPC topology SVG (`Private Gemini (PSC)`, `Allowlisted host (SWP)`, `Blocked / bypass`), filterable `36/36 checks` hairline list (network ingress, egress, and container posture only, no blanket compliance claim), `Zero-trust IAM` edge-case rows, rounded `$3.5M in deals ($2.0M ARR)` figure (individual organisations omitted, co-built), fresh Charon narration `audio/stage-jumpgate.mp3?v=20261215e` (`25.62s`), and link to the code-free public overview repo `elim316/jumpgate-architecture-overview`; added `#showcase-algo-studio` with lazy-loaded silent seamless `video/algo-studio-demo.mp4?v=20261214b` (plus top-bar Play/Pause button), clickable 4-step `AST & runtime` flow, and 4-row `Curriculum & tests` list wired to `audio/project-algo-studio.mp3?v=20261214b`; updated `#showcase-uq-xai` (`data-listen-stage="4"`), the 5 floating `#apple-stage-dock` dots, Google proof pills, 3D iPhone `Algo` tile, `PORTFOLIO_QA`, `baseCommands`, and `initHardwareXraySpecs()`; added `jumpgate-agentic-lz` to `projects.json` and `app.js` (15 curated projects total) and moved `meeting-prep-agent` (`Enterprise Meeting Briefing and Scribe Agent`, preserving `secondaryRepoUrl` to the live sandbox and `audio/stage-dossier.mp3?v=20261214b`) right behind `agent-tracer`.
  * Click-to-play for Agent Tracer inline film (`?v=20261215d`): switched `#tracer-inline-video` from scroll-triggered muted autoplay to click-to-play so visitors always start at `0:00` with sound on click and zero bytes of `video/agent-tracer-film.mp4` load while scrolling past; removed the `preloadObs` and autoplay `IntersectionObserver` logic, keeping an off-screen/tab-switch/visibility auto-pause (without auto-resuming), `AbortError` retry on `canplay`/`loadeddata`, `NotAllowedError` muted fallback, the `Now try it for yourself.` 2.4-second end-of-film handoff into `Interactive sandbox`, and all download/scraping guards (while keeping `#hero-ambient-video` and the Algo Studio closer-look preview as short silent autoplaying loops).
  * Autoplay fixes, download removal, and anti-scraping friction (`?v=20261215c`): fixed the async HTML5 `pause` event race in `pauseInlineFilmInternal()` where clearing the programmatic pause flag synchronously caused scroll-away pauses to set `inlineUserPaused = true` permanently; moved `#tracer-inline-video` observation onto `#tracer-film-stage` with a forgiving hysteresis threshold (`0.15` enter, `0.05` exit, replacing `0.45` on the full 747px card) and a `900px` preload margin that switches `preload` to `auto`; enforced `defaultMuted`, `muted`, `playsInline`, and `webkit-playsinline` across `#tracer-inline-video`, `#hero-ambient-video`, and the dynamically injected Algo Studio preview video with `AbortError` retries on `canplay`/`loadeddata`, and fixed the `#apple-stage-dock .is-speaking` narration check plus resume on tab return; removed native download, remote playback, and Picture-in-Picture controls across every `<video>` (`controlslist="nodownload noremoteplayback"`, `disablepictureinpicture`, `disableremoteplayback`, plus the WebKit download button CSS rule); added a single CSP-safe delegated `contextmenu` and `dragstart` blocker on `img, video, audio, .about-portrait-frame, .tracer-film-stage, .film-video-frame, .closer-look-demo-video` (keeping text selection, `Copy BibTeX`, `#foldrun-3d-canvas`, and the 3D iPhone pocket card unaffected) alongside `draggable="false"` on static images and `-webkit-user-drag: none` / `-webkit-touch-callout: none` in `styles.css`; added `<meta name="robots" content="index, follow, noarchive, noai, noimageai" />` and `<meta name="tdm-reservation" content="1" />` in `index.html`, expanded `robots.txt` to disallow media paths (`/portrait.webp`, `/portrait.jpg`, `/video/`, `/audio/`, `/thumb-*.jpg`, keeping `og-image.png` crawlable for social cards) and major AI/bulk scraper bots (`GPTBot`, `ChatGPT-User`, `CCBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`, `Bytespider`, `Amazonbot`, `meta-externalagent`, `Applebot-Extended`, `PerplexityBot`, `Diffbot`, `Omgilibot`, `Scrapy`), and added `X-Robots-Tag`, `Content-Disposition: inline`, and `Cross-Origin-Resource-Policy: same-origin` headers on those media routes in `vercel.json` (for future Vercel hosting; GitHub Pages ignores `vercel.json`).
  * In-card Agent Tracer product film and sandbox handoff (`?v=20261215b`): added `Product film` as the default first tab inside `#flagship-tracer-sandbox` (sharing the `min(1160px, 95vw)` wide card width) reusing the existing `video/agent-tracer-film.mp4` (5.8 MB, 1:11, `faststart`), `video/agent-tracer-film-poster.jpg`, and `video/agent-tracer-film.vtt` (disabled by default to avoid doubling the burned-in subtitle pill); placed `Unmute` and `Skip to sandbox` controls inside `.browser-top-bar` beside `.bezel-xray-btn` so the video stays unobstructed; lazy-loaded the `<source>` via `IntersectionObserver` (`400px` margin), auto-played muted once 45% visible (respecting `prefers-reduced-motion`, `saveData`/2G, manual pause, tab visibility, active narration, and the cinema film modal, and falling back to a centred play button that starts with sound); displayed an in-card `Now try it for yourself.` transition screen on `ended` with `Try it now` and `Replay film` buttons and a 2.4-second auto-advance bar into `Interactive sandbox`; deferred `#tracer-embedded-iframe` `src` until `Interactive sandbox` opens (keeping `data-src`) so Vis.js initialises at full width and syncs the active Light or Dark theme.
  * Portrait save-friction and crawler hints (`?v=20261215a`): kept `elim316/elim316.github.io` public while wrapping `#about-portrait-img` inside `.about-portrait-frame` with a transparent `.about-portrait-shield` overlay, `draggable="false"`, `decoding="async"`, `pointer-events: none`, `user-select: none`, and `-webkit-touch-callout: none` (moving frame sizing, dark radial gradient, and `Studio` square corners onto `.about-portrait-frame` and preserving the `.no-portrait` fallback); blocked `contextmenu`, `dragstart`, and `selectstart` strictly on `#about-portrait-frame` inside `initPortraitAndMobilePolish()` in `app.js` (CSP-safe, no inline handlers); disallowed `/portrait.webp` and `/portrait.jpg` for `*` and `Googlebot-Image` in `robots.txt`; and added `X-Robots-Tag: noindex, noimageindex, noarchive` headers for `/portrait.webp` and `/portrait.jpg` in `vercel.json` for future Vercel hosting.
  * Media refresh and dark hero loop (`?v=20261214b`): replaced baked-background `portrait.jpg` with transparent-background `portrait.webp` (420x504, 26 KB, hosted only on GitHub) over `#eef1f5` in Light Mode and a soft slate radial gradient in Dark Mode; rendered a dedicated 18.0s 1080p dark-mode WebGL2 hero loop (`video/hero-ambient-dark.mp4`, 2.5 MB, plus `video/hero-ambient-dark-poster.jpg`) using native dark 1600x1000 sandbox and Algo Studio captures, swapped lazily via `syncHeroAmbientTheme()` only in Dark Mode so default Light Mode downloads zero extra bytes, kept `video/hero-ambient.mp4` (3.7 MB, already `faststart`) uncompressed to keep small UI text sharp, and removed the extra dark brightness filter while tuning dark `.hero-reel-scrim` into `#0b0d11`; restyled `video/agent-tracer-film-poster.jpg` (40 KB, down from 82 KB) to match `portfolio-film-poster.jpg` and re-optimised `video/hero-ambient-poster.jpg` (65 KB, down from 139 KB); added `thumb-meeting-prep.jpg` and `thumb-battery-uq.jpg` previews inside the mobile `.mobile-sandbox-card` launch cards; added `thumb-algo-studio.jpg` and a 14.5s silent seamless 720p walkthrough loop (`video/algo-studio-demo.mp4`, 1.1 MB) inside `#closer-look-visual` when inspecting `algo-studio` (respecting `prefers-reduced-motion` and pausing on modal switch or close, leaving the grid card SVG schematic untouched); regenerated 5 Charon TTS narration tracks (`stage-profile-google.mp3`, `stage-profile-beyond.mp3`, `stage-tracer.mp3`, `stage-dossier.mp3` fixing 6 PM to 5 PM, and `stage-research.mp3`, dropping spoken stage prefixes and updating hackathon/paper details) and added 2 new tracks (`project-algo-studio.mp3`, `project-foldrun.mp3`) wired into `HUMAN_AUDIO_PROJECT_IDS` and `projectAudioMap`.
  * Portrait, mobile UX, speed, accessibility, and crawl polish (`?v=20261214a`): added `portrait.jpg` (420x504 cropped headshot on `#eef1f5`, CSP-safe error fallback `.no-portrait`) in a balanced 3-column `#about` `.about-editorial-grid`; removed remaining overhanging `border-bottom` rules on `#journey.section` and `#connect-pocket-stage.section`; levelled desktop split showcase headings (`padding-top: clamp(72px, 8.2vw, 118px)`) with the top rim of each titanium frame; aligned copy (`36/36 Verified Checks` on `#prep-tag-1`, sentence-case `Featured repos` and `All projects` nav links, JSON-LD `jobTitle` set to `Cloud and AI Engineer`, `Ctrl K` on non-Apple desktops); labelled `#cmd-palette-trigger` as `Menu` on `<=840px` and grouped all 6 section jumps near the top of `baseCommands`; added `.mobile-sandbox-card` launch cards with `Load preview here` toggles for Meeting Prep and Battery Health on `<=640px`, plus an `IntersectionObserver`-driven right-edge fade on scrollable showcase tab strips; added `loading="lazy"` to `#prep-embedded-iframe` and `#uq-embedded-iframe`, preloaded `SFProDisplay-Bold.woff2`, switched `#hero-ambient-video` to `preload="metadata"` with `saveData`/2G auto-pause, skipped idle `initHeroScrollPhysics()` scroll writes on `.showcase-editorial`, and re-encoded `video/portfolio-film.mp4` at CRF 25 with `faststart` (from 20 MB to 11 MB); added a keyboard `Skip to content` link, `Tab` focus trapping plus background `inert`/`aria-hidden` synchronisation across all 3 modals with trigger focus return, dynamic `theme-color` meta tag, `og:image:alt`/`twitter:image:alt`, `apple-touch-icon.png`, `robots.txt`, `sitemap.xml`, and `404.html`.
  * CONNECT metallic wordmark (`?v=20261213g`): added matching left-aligned `.metallic-wordmark.showcase-card-wordmark` (`CONNECT`) behind `#closing-cta` (`position: relative; z-index: 2`) inside `#connect-pocket-stage`, completing the matching four-card hardware set (`TRACER`, `DOSSIER`, `RESEARCH`, `CONNECT`) while keeping `#about`, `#projects`, and hairline sections clean.
  * Matching metallic showcase wordmarks (`?v=20261213f`): extended `.showcase-with-wordmark` and `.metallic-wordmark.showcase-card-wordmark` (left-aligned titanium shimmer, no cursor glow or hover opacity jump) from `TRACER` (`#showcase-agent-tracer`) to `DOSSIER` (`#showcase-meeting-prep`) and `RESEARCH` (`#showcase-uq-xai`), aligned `.showcase-split .showcase-copy` top padding on desktop (`>1080px`) to sit level with the titanium frame rim, and scaled mobile (`<=640px`) wordmarks to `clamp(2.45rem, 11.4vw, 3.6rem)` so all three fit cleanly without overflow; `#about` remains a borderless bio without a wordmark.
  * Balanced 3-column Research publication rows (`?v=20261213e`): rebuilt `#publications` (`.pub-card-top-row`) from a cramped 640px left-stacked column into a full-width 3-column hairline grid (`215px` stacked venue/year/doc-id column matching `#journey`, fluid title/description/inline-links column with `Copy BibTeX` matching the blue links, and right-aligned bordered `Read abstract +` toggle matching `.closer-look-trigger-btn`, collapsing to 1 column at `<=860px`); aligned `.pub-abstract-drawer` under column 2 (`margin-left: 243px` desktop, `0` mobile) with elevated `var(--bg-elevated)` `.pub-metric-cell` tiles (2x2 on narrow screens) and square `Studio` corners; removed overhanging `border-bottom` lines on `#projects.section` and `#publications.section`; and fixed `app.js` abstract toggle text to stay sentence case (`Hide abstract` / `Read abstract`).
  * Balanced Apple-editorial middle ground (`?v=20261213d`): kept the minimal hairline layout, asymmetric showcases, live Agent Tracer default sandbox, `List` default in `#projects`, reduced pills/blur, stepped charcoal Dark Mode, and non-overlapping bottom-right `Listen` dock, while restoring three Apple keynote touches: brushed-silver titanium frames (concentric `24px`/`18px` radii, dark anodised titanium in Dark Mode) around the 3 live sandboxes with underline tabs preserved, one restrained left-aligned metallic `TRACER` wordmark (`.tracer-lead-wordmark`, shimmer only, no cursor glow) behind `#flagship-tracer-sandbox`, and a soft rounded `28px` elevated card around `Get in touch` and the floating 3D Titanium iPhone Pocket Card.
  * Editorial anti-slop redesign and bug fixes (`?v=20261213c`): stripped the hero eyebrow, trimmed hero CTAs to 2 primary pills plus quiet inline profile links, and sharpened the hero subhead; replaced the centred `#about` browser-frame card, 4-box SVG diagram, and "Scroll down to explore" cue with a compact left-aligned borderless editorial bio with underline tabs (ready for an optional `portrait.jpg` comment slot); flattened `Experience` (3 crisp bullets per role), `By the numbers` (`36/36` check stat), `Research` publications, and the outer `Get in touch` wrapper into borderless hairline layouts matching `Hackathon honours` and `Technical toolkit` while keeping the floating 3D Titanium iPhone Pocket Card intact; removed giant backdrop wordmarks and gave the 3 featured showcases distinct layouts (`#showcase-agent-tracer` full-width opening directly on the live Vis.js `Interactive sandbox` tab, `#showcase-meeting-prep` copy-left/sandbox-right split, `#showcase-uq-xai` sandbox-left/copy-right split) with slim `1px` frames, underline tabs, and 1 primary CTA plus quiet links; added inline `.stage-listen-btn` controls per narrated section and hid `#apple-stage-dock` until narration is active (anchored bottom-right with solid non-blur surfaces so it never overlaps sandbox coach bubbles); defaulted `#projects` to `List` view (`eliaslim_projects_view_pref`), switched `#filter-bar` and `#projects-view-switcher` to concentric `10px`/`7px` segmented controls (single-row horizontally scrollable `#filter-bar` on `<=640px`), converted static badges/tags/links off pill chrome (cutting visible pills from 243 to 12, only 6 actual buttons outside the nav), capped active `backdrop-filter` to 1 (`#site-header`), disabled cursor-tracked card/wordmark glows in minimal mode, shifted Dark Mode from pure `#000000` to stepped charcoal (`#0b0d11` / `#14171f` / `#181c26`), added `hover: hover` guards and `text-wrap: balance`/`pretty`, removed the live footer clock (leaving static `Singapore`), replaced `Alex Morgan` with `Daniel Tan` in `sandbox/meeting-prep/index.html`, and fixed `GEMINI AI` / `Gemini agent` naming leftovers to `Gemini`.
  * Seamless hero video to Profile transition (`?v=20261213b`): removed the `1px` bottom border on `#hero-reel-stage`, matched its bottom Light Mode scrim feather to the measured `#e7ebf1` video studio floor (leaving 3D bezels crisp down to 91% height), bridged `#about.profile-stage` (`margin-top: -1px`) smoothly from `#e7ebf1` into `var(--bg-hero)`, eased Dark Mode scrim stops all the way to solid `#000000`, added matching translucent backdrop masking for `Studio` mode, and aligned the mobile `<=768px` fade stops.
  * All projects layout view switcher (`?v=20261213a`): added a segmented switcher (`#projects-view-switcher` with sliding `#view-pill-bg`) alongside `#filter-bar` in `#projects` so visitors can switch between `Showcase` (default asymmetric lead card plus 2-column grid with interactive SVG diagrams), `Grid` (uniform 3-column compact cards hiding tall visuals, 2-column on tablet, 1-column on mobile), and `List` (borderless Apple hairline rows matching Hackathon honours with aligned action columns), toggling `data-view` on `#projects-grid` in place without rebuilding DOM so open drawers and `.is-skill-matched` highlights stay intact, persisting selection to `localStorage` (`eliaslim_projects_view_pref`), and respecting `Studio` mode and `prefers-reduced-motion`.
  * Consistent Light Mode throughout and seamless hero video loop (`?v=20261212f`): switched `#showcase-uq-xai` (`Research`) back from dark obsidian to `surface-white` with `#uq-embedded-iframe` following the active theme (`light` in Light Mode, `dark` in Dark Mode), updated `.hardware-bezel.browser-window-bezel` and `.browser-top-bar` in Light Mode to brushed silver-titanium and frosted `#f5f5f7` alabaster with white active pill tabs (keeping dark obsidian bezels strictly under `[data-theme="dark"]`), and fixed all three discontinuities in `video/hero-ambient.mp4` (5.2s Act 1 to 2 camera/sheen/pan snap, 15.2s Act 3 to 4 rotation/camera/scale cut, and frame 539 to 0 vertical Y wrap pop) for a continuous seamless 18-second loop.
  * Full Apple industrial design-language refinement (`?v=20261212e`): retired the 4-colour KPI rainbow in `#bento-specs-grid` in favour of monochrome figures (`200k`, `4,000+`, `100%`, `95.2%`) with quiet sentence-case labels and removed inner `.bento-delta-pill` badges; neutralised `--wordmark-gradient` and hover spotlights to brushed natural titanium silver; styled `#showcase-uq-xai` (`Research`) as one intentional full-bleed matte obsidian hardware band (`surface-obsidian`) with `#uq-embedded-iframe` locked to dark theme; unified `#about` and the 3 flagship sandbox frames to slim dark-glass anodised-titanium bezels with concentric `26px`/`20px` radii, dark pill tabs (`.tab-glide-bar` and traffic-light dots hidden), and white-backed `astar-logo.png`; flattened `#leadership-strip` (`Hackathon honours`) into a borderless horizontal hairline list with plain rank text; varied section headings to concise single phrases (`Experience`, `By the numbers`, `All projects`, `Research`, `Technical toolkit`), cut duplicate subtitles, and reduced uppercase eyebrows to 2 across the page (hero and `#closing-cta`); commented out `#bento-compare-bar` and `#highlights-section` cleanly in `index.html` (retargeting the Profile footer button to `Featured` -> `#showcase-agent-tracer`); added parity-aware asymmetric lead-card layout (`.project-card.is-lead-card`) in `#projects` (1 wide hero card for `agent-tracer` + 14 paired tiles on `All`, zero orphans); replaced the 26 toolkit chips in `#stack` with a compact 8-tag `Filter projects` bar above a borderless 3-column Apple Tech Specs grid; restrained stacked card hover effects (removing secondary cursor-tracked `::after` glows on static cards); and scoped `#apple-stage-dock` (with clean labels `Profile`, `Tracer`, `Dossier`, `Research`) strictly to active interactive hardware stages unless narration is playing.
  * Refined hero readability, bento card blending, and 3D Apple hardware materials (`?v=20261212d`): added a soft feathered pure-white readability backdrop strictly under `.hero-reel-copy` (plus opaque white fill on `.hero-reel-copy .apple-pill.outline` and matching dark-mode plate) and lowered 3D hero framing so headline and buttons never collide with screen UI; replaced the clipped 2px top blue bar on `.bento-spec-tile::before` with a curved inset top ambient blend following `border-radius: inherit`; commented out the redundant `#compare-systems-box` side-by-side comparison section in `index.html` for optional future restoration; and re-paletted the 3D exploded glass stack and silicon baseplate in `video/hero-ambient.mp4` and `video/portfolio-film.mp4` from sci-fi cyan to authentic Apple neutral frosted optical glass (light studio hero), smoked obsidian glass (dark launch film internals), and brushed natural titanium silicon.
  * Upgraded both the full-bleed silent Hero Background Video (`video/hero-ambient.mp4`, 18.0s 1080p 30fps Rec.709 `yuv420p`) and the 1:23 Portfolio Launch Film (`video/portfolio-film.mp4`, `video/portfolio-film-poster.jpg`, `video/portfolio-film.vtt`, `?v=20261212c`) using a custom zero-dependency WebGL2 PBR 3D studio hardware engine inspired by Apple's iPhone Duo, HomeView, and iPhone 18 Pro launch commercials: bevelled anodised-titanium 3D displays with grazing rim reflections and soft floor contact ambient occlusion, radial 4-device curved fan-out arrays, 85mm studio camera orbits, live Calendar-to-Google-Docs briefing morph, exploded Z-axis optical glass architecture layers (`Multi-Agent Runtime`, `36/36 Verification & 95.2% Conformal Safety`, and laser-etched `CLOUD RUN / GEMINI PLATFORM` silicon baseplate), kinetic SF Pro Display cascade headlines with true 3D Z-depth text-behind-bezel occlusion, waveform-synced `GovTech -> DBS -> NTU -> A*STAR` partner pills, burned-in frosted subtitles, Charon narration, tactile Apple foley, and broadcast `-14.0 LUFS` indie-groove soundtrack.
  * Added an Apple-style full-bleed ambient hero background video stage (`#hero-reel-stage`, `video/hero-ambient.mp4` + `video/hero-ambient-poster.jpg`, `?v=20261212b`) directly above `#about` (`PROFILE`), with adaptive OLED Dark Mode scrim, tactile corner pause/play button (`#hero-reel-toggle-btn`), `prefers-reduced-motion` static fallback, `IntersectionObserver` off-screen pause, modal auto-pause, and automatic `#apple-stage-dock` hiding while the hero stage fills the viewport.
  * Added the 1:11 public-safe Antigravity Agent Tracer launch film (`video/agent-tracer-film.mp4`, 5.8 MB 1080p 30fps Rec.709 H.264, `video/agent-tracer-film-poster.jpg`, `video/agent-tracer-film.vtt`, `?v=20261212a`) with royalty-free synthesised score, Aoede narration, scrolling raw JSONL opener, Live Telemetry and Slow Calls walkthrough, and kinetic metrics CTA; wired `#tracer-watch-film-btn` on Stage 02 (`#showcase-agent-tracer`) and `⌘K` Command Palette into the generalised multi-film `#film-modal-backdrop` cinema lightbox with 7 synced chapter jumps (`Overview`, `Timeline`, `Architecture`, `Orbit`, `References`, `Telemetry`, `Metrics`), independent `sessionStorage` resume memory (`elias_tracer_film_resume_s`), and contextual sandbox and GitHub CTAs.
  * Upgraded the launch film soundtrack and interactive cinema lightbox (`?v=20261207j`): remuxed `video/portfolio-film.mp4` (`-c:v copy`, 0 video re-render) with an audible, broadcast-mastered (`-14.0 LUFS / -1.0 dBTP`) 105 BPM Apple keynote indie-groove score (Rhodes chords, crisp studio finger snaps, F-major pentatonic marimba/kalimba melody, warm stereo pad, bass, and brushed hats with gentle vocal-pocket ducking); added a subtle `1:51` duration cue on `#hero-watch-film-btn`, modal header, and `⌘K` palette; added a 6-chapter interactive jump bar (`Profile`, `Agent Tracer`, `Algo Studio`, `Meeting Prep`, `Research`, `Projects`) synced live to video playback alongside a contextual live sandbox CTA button (`#film-live-cta`), a `1x` / `1.25x` / `1.5x` playback speed selector (`#film-speed-btn`), keyboard shortcuts (`Space`, `ArrowLeft`/`ArrowRight`, `M`, `F`, `Escape`), and `sessionStorage` resume timestamp memory (`elias_portfolio_film_resume_s`).
  * Moved the "Let's Connect" 3D Titanium Pocket Card (`#closing-cta` inside `#connect-pocket-stage`) directly above `#projects` (with viewport-intersection dock auto-hide), updated `.bento-spec-tile` so its 2px top blue hairline fades cleanly to 0 on hover while revealing the unified liquid-glass fading hover wash (also extended to `.highlight-card`), and replaced the 3-tab navbar bar with a compact moon/sun `#theme-toggle-btn` plus a dedicated `#studio-toggle-btn` (`Studio` creative UI mode working across both Light and OLED Dark themes, `?v=20261207e`).
  * Re-engineered the embedded Apple launch film (`video/portfolio-film.mp4`, `video/portfolio-film-poster.jpg`, `video/portfolio-film.vtt`, 111.3s 1080p 30fps Rec.709 `yuv420p`) with consistent Light Mode styling across every chapter (including Research), calibrated cool studio stone lighting, anodised Space Black hardware framing, boosted light-UI contrast, direct opening onto Elias Lim's portfolio without a Profile intro card, expanded Google Cloud + Grab + A*STAR profile narrative with live Grab tab switch leading smoothly into Agent Tracer ("Without further ado, let's dive right into Agent Tracer"), dedicated user and engineer impact takeaways at the close of every chapter (Agent Tracer, Algo Studio, Meeting Prep, and Research explainability), expanded two-sentence closing call to action, burned-in Apple-style bottom subtitle pills synced to real acoustic phrase pauses alongside matching WebVTT captions, steady optical camera glides and macro zooms replacing 2D-to-3D tilts, exact waveform-verified `GovTech -> DBS -> NTU -> A*STAR` pill lighting above `15 Curated Projects` and `4,000+` engineers trained, 105 BPM indie-soul groove, and 22 tactile Apple foley cues (`?v=20261207i`).
  * Added 3-way Appearance Segmented Switcher (`#theme-mode-switch`: `Light` | `Dark` | `Cubist`) in `#site-header` and `⌘K` Command Palette, upgraded `.project-card::before` in Light and Dark modes to a luminous non-triangle Apple liquid-glass radial and top-edge sheen overlay, and shipped opt-in Full Digital Cubism mode (`html[data-style="cubist"]`, zero-dependency HiDPI `#cubist-backdrop-canvas` with 0 RAF overhead when inactive, chamfered polygon hardware bezels and cards, dual counter-shifting architectural slabs, diagonal corner prism hover overlay, and parallelogram CTA pills, `?v=20261207a`).
  * Upgraded the 3D Titanium Pocket Card identity box (`.iphone-identity-chip`, "EL Elias Lim / Singapore (GMT+8)") to a semantic `<button type="button" data-phone-target="#about">` with matching Apple-blue hover outline, lift, and active press feedback in Light and Dark Mode (`?v=20261202a`).
  * Shipped 5 high-impact feature & UI upgrades plus 3 full audit passes (`?v=20261130e`):
    1. Interactive FoldRun 3D Protein Ribbon Visualiser (`#inspect-foldrun-showcase`, `initFoldRun3DViewer()`): zero-dependency HiDPI Canvas 2D rotatable 3D alpha-helix and catalytic-loop ribbon coloured by AlphaFold pLDDT confidence bands with `AlphaFold 3` / `OpenFold 3` / `Boltz-2` model selector, `ResizeObserver` full-resolution sizing (immune to FLIP scale transforms), pointerId-filtered drag rotation, and theme/reduced-motion redraws.
    2. Grounded Recruiter Q&A inside `⌘K` Command Palette (`#cmd-qa-slot`, `PORTFOLIO_QA`, `QUICK_PROMPTS`): quick-ask chips when empty, exact-token short-keyword matching (`matchPortfolioQa`) to prevent substring false positives, in-place arrow selection (`updateSelectedCommandItem`), and `Enter` action fallback when only a Q&A card matches.
    3. Engineering Trade-offs ("WHY BUILT THIS WAY", `#closer-look-tradeoff-box`) inside the Closer Look modal across all 14 curated projects (`projects.json` + `PROJECT_TRADEOFFS`) and FoldRun.
    4. Live GitHub Freshness Badges (`.project-freshness`) showing `Updated MMM YYYY` (and star count when > 0) patched in-place onto existing cards without collapsing open architecture drawers, reusing the single `sessionStorage`-cached GitHub API call with isolated inner `try/catch` storage handling and Safari-safe `AbortSignal?.timeout`.
    5. Slim `2px` Apple-blue scroll progress hairline (`#nav-scroll-progress`) along `#site-header`, plus `390px` mobile and `768px` tablet polish (2-row `.browser-top-bar` on narrow screens so tabs never clip, right-aligned tablet `.nav-content` grid, auto-hiding `#apple-stage-dock` on `#closing-cta`, and clean `.cmd-input` focus styling).
    6. Pass 1 Code Quality & Bug Fixes: eliminated FoldRun fast-close rAF race (`pendingFoldRunInitRaf`) and Closer Look reopen timer race (`closerLookCloseTimer` + `oncancel`), fixed `V` shortcut and Prev/Next over `SPECIAL_SHOWCASES`, cleared `#inspect-*` hash on close, fixed all 26 `#stack` skill chips (23 repo-filtering + 3 `data-skill-jump` chapter links), fixed `prefers-reduced-transparency` (`var(--bg-elevated)`) and `.arch-drawer.is-open .arch-collapse` transitions, folded stage-dock scroll into `onViewportScroll()`, switched `#timeline-spine-fill` to GPU `scaleY()`, guarded all 3 sandbox tabs from stage auto-advance, refreshed Stage 2 X-Ray and AI Singapore copy, and pruned dead CSS/JS.
    7. Pass 2 Security & Privacy Hardening: scrubbed all internal corporate URLs, codenames, shortlink parsers, and unpublished commercial ARR comments across the main site and `sandbox/agent-tracer/index.html`; self-hosted `vis-network@9.1.9` and `marked@12.0.2` under `sandbox/agent-tracer/vendor/` plus self-hosted `SF Pro` fonts (zero external CDN scripts/fonts); added strict `<meta http-equiv="Content-Security-Policy">` and `<meta name="referrer">` to `index.html` and all 3 sandboxes + tightened `vercel.json`; fixed `postMessage` origin checks to fail closed; hardened `sanitizeRenderedHtml` with `new URL(...)` scheme allowlisting; added `hasOwnProperty` + `CSS.escape` guards; and hardened `deploy_github_pages.py` with `DEPLOY_FILES` allowlist enforcement, Git blob SHA-1 diff skipping, and non-404 GET error aborts.
  * Relocated the 3D Titanium iPhone out of the hero and restored `#about` as the immediate above-the-fold landing stage (`?v=20261130c`): moved `#iphone-intro` into `#closing-cta` ("LET'S CONNECT" at the bottom of `#stack`) as a compact `218x442px` interactive 3D Pocket Card showing live Singapore (GMT+8) time, drag-to-orbit rotation, and quick-jump buttons back to Profile, Tracer, Algo Studio, and Research; restored `#apple-stage-dock` visibility immediately on Stage 01 (`#about`); and replaced the Algo Studio card's phone mockup with a clean interactive architectural SVG schematic (`Pyodide WASM` -> `AST & Heap` + `Big-O Fitter` -> `60 / 60 Verified`) matching all other project cards at a uniform `184px` visual box height.
  * Optimised the 3D Titanium iPhone Studio Intro (`?v=20261130b`) for 60/120fps GPU-composited tilting (4-plane stack, direct `translate3d`, cached `stageRect`, symmetric hover tilt, `setPointerCapture` 1:1 drag-to-orbit).
  * Grounded the A*STAR Gemini for Science showcase copy (`#about`, `#milestone-gcloud`, Highlight Card 3) directly in FoldRun (Gemini + Google ADK orchestration of AlphaFold 2/3, OpenFold 3, and Boltz-2 with 3Dmol.js viewer and pLDDT/PAE/ipTM analysis, `?v=20261129f`).
  * Aligned `#highlights-section` to `max-width: var(--max-width)` (`1080px`) with uniform 2-up cards (`?v=20261129e`), excluded `ntu-pathfinder-codelab` (`?v=20261129d`), expanded `#highlights-track` to 6 cards including `algo-studio` (`?v=20261129c`), added smooth-gliding nav/tab pills (`?v=20261129b`), Click Path Reveal + Genie FLIP modal morph + Bento staged assembly (`?v=20261129a`), and reached 0 findings in `unslop_audit.py` across all files (`?v=20261109a`).
================================================================================
-->
