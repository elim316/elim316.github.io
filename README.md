# Elias Lim, Personal Portfolio

Live site: [https://elim316.github.io/](https://elim316.github.io/)

<!--
================================================================================
AGENT HANDOFF & CONTINUATION GUIDE (HIDDEN FROM PUBLIC GITHUB RENDER)
================================================================================
If you are an AI coding assistant (1P Google Gemini CLI / Antigravity / Antigravity,
or 3P Claude Code, Cursor, Windsurf, GitHub Copilot, OpenAI Codex, etc.) working
on this repository for Elias Lim, read this entire hidden specification before
making any changes. After completing your changes, keep `README.md` (this hidden
comment block), `.cursorrules`, and `.github/copilot-instructions.md`
synchronised so the next agent can pick up seamlessly where you left off.

1. OWNER PREFERENCES & EDITORIAL RULES (STRICT)
--------------------------------------------------------------------------------
- Spelling: Always use British English spelling across all UI copy, comments,
  and documentation (e.g., visualiser, customisable, synchronised, centralised,
  personalise, modelling, defence, behaviour, colour).
- Punctuation & Formatting: Avoid em dashes, en dashes, and middle-dot separators
  in prose, UI copy, and replies (use colons, commas, slashes, or parentheses).
  Avoid bold text formatting in prose or chat replies.
- No Decorative Emojis: Never add decorative emojis (such as robot, wrench, or
  rocket emojis) in headers, badges, or documentation, as they make interfaces
  look "vibe-coded". Keep only minimal functional toolbar symbols (`🌙`/`☀️`,
  `↗`, `+`, `-`) and clean inline SVG vector icons.
- Privacy: Never include Elias's personal email address or internal company
  project IDs anywhere in `index.html`, `app.js`, `projects.json`, or READMEs.
- No Vibe-Coded Tropes: Do not add fake glowing status indicators (such as
  "CONNECT-RPC ACTIVE") or meaningless sci-fi filler text. Every visual
  schematic must represent the real technical architecture of that system.
- Company Naming: Always refer to Grab simply as `Grab` (never `Grab TIS`).
  Always use `astar-logo.png` for the A*STAR company logo badge.

2. REPOSITORY ARCHITECTURE (ZERO-DEPENDENCY STATIC SITE)
--------------------------------------------------------------------------------
This site is deployed directly via GitHub Pages (`https://elim316.github.io/`)
and is also pre-configured with `vercel.json` for zero-config Vercel deployment
from the `main` branch with zero build steps, bundlers, or external runtime
dependencies:
- Local Dev Server: Run `python3 -m http.server 8000` (or `npx serve .`) in the
  repository root and open `http://localhost:8000`.
- `index.html`: Semantic structure containing the sticky glass navigation bar,
  5 full-bleed scroll-animated hardware stages, the interactive experience
  timeline (`#journey`), the filterable project grid (`#projects`),
  peer-reviewed research (`#publications`), and toolkit (`#stack`).
- `styles.css`: Apple-inspired design system in Light Mode by default (`:root`),
  with full Dark Mode variables under `[data-theme="dark"]`.
- `app.js`: Interactive behaviours, scroll-driven 3D stage physics, cursor-
  tracked metallic wordmark specular reflections and 3D hover tilt, About Me
  chapter switcher, flagship sandboxes, custom per-project SVG visualisations,
  Command+K palette, and live GitHub repository synchronisation.
- `projects.json`: Declarative project catalogue and `excludedRepos` list.
- `astar-logo.png`: Official A*STAR logo asset used in `#about` and `#journey`.
- `vercel.json`: Zero-build static hosting and security header configuration
  for Vercel.
- `.cursorrules` & `.github/copilot-instructions.md`: Hidden agent rule files
  mirroring this handoff specification for 1P and 3P coding agents.
- `sandbox/agent-tracer/` (`index.html` + `sandbox-mock.js`): Zero-backend static
  interactive browser sandbox of the Antigravity Agent Tracer (`https://elim316.github.io/sandbox/agent-tracer/`),
  intercepting all 6 `/api/*` endpoints in `window.fetch` across 3 preloaded multi-agent
  scenarios (`01: PR Security Audit`, `02: Dual-VPC Firewall Posture`, `03: 177k Context Compaction`)
  with both standalone full-screen mode and `?embed=1` iframe mode inside `#flagship-tracer-sandbox`.
- `sandbox/meeting-prep/` (`index.html`): Zero-backend static interactive browser sandbox
  of the Smart Meeting Prep & Dossier Agent (`https://elim316.github.io/sandbox/meeting-prep/`),
  pairing a multi-column Week Calendar (`September 2026`) with stacked `Meeting` + `Brief ready ->`
  triggers and a Google Docs Briefing workspace (`isBubbleOpen` tracked across views).
- `sandbox/uq-battery/` (`index.html`): Zero-backend static interactive browser sandbox
  of the IEEE Xplore Doc `11249263` Battery Health UQ & XAI Digital Twin
  (`https://elim316.github.io/sandbox/uq-battery/`), plotting CNN State-of-Health forecasts
  alongside Adaptive Conformal Inference intervals (`90%`, `95.2%`, `98.9%`), stacked cycle nodes
  (`XAI Drivers ->`), floating speech bubbles, and a 4-method XAI attribution report sheet.

3. VISUAL SYSTEM & LAYOUT GUARDRAILS
--------------------------------------------------------------------------------
- Button Hierarchy: Paired CTA buttons must always pair `.apple-pill.solid`
  (blue primary `#0066cc`) for the primary action with `.apple-pill.outline`
  for the secondary action. Never style both buttons in a pair with the same
  solid colour.
- 6 Scroll-Animated & Cursor-Interactive Hardware Stages (`initHeroScrollPhysics()`):
  1. `#hero-stage` (Wordmark: `BUILDER`)
  2. `#about` (Wordmark: `PROFILE`)
  3. `#showcase-jumpgate` (Wordmark: `JUMPGATE`)
  4. `#showcase-agent-tracer` (Wordmark: `TRACER`)
  5. `#showcase-meeting-prep` (Wordmark: `DOSSIER`)
  6. `#showcase-uq-xai` (Wordmark: `RESEARCH`)
  On scroll, `app.js` interpolates `--deck-tilt`, `--deck-scale`, `--deck-y`,
  `--wordmark-y`, and `--wordmark-scale` via `requestAnimationFrame` based on
  `deck.getBoundingClientRect()`. By default, `.metallic-wordmark` continuously
  runs `titaniumShimmer` (with `--wordmark-spot-size: 0px`). On `mousemove`,
  `app.js` toggles `.is-hovered` (activating `--wordmark-spot-size: 260px`) and
  updates `--wordmark-spot-x` and `--wordmark-spot-y` on the backdrop words
  only. Never move the words on mousemove (`--wordmark-mx` / `--wordmark-my`
  are forbidden), and never apply mouse tilt or mouse glare to `.hardware-deck`
  or `.hardware-bezel` (both the words and the box stay steady in position and
  only animate position on scroll).
- Anti-Clipping & Overflow Guardrails (`styles.css`):
  - `.hardware-bezel`, `.bezel-grid` (`grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr)`),
    `.bezel-pane`, and `.about-mini-card` must preserve `min-width: 0;
    max-width: 100%; box-sizing: border-box; overflow: hidden;` so the right
    pane never overflows outside the rounded hardware bezel border.
  - Never apply `stroke` or `stroke-width` directly to `<g class="clickable-node">`
    or `<text>` elements in SVG, as SVG inheritance will outline the text and
    make it look blurry. Always target child shapes
    (`.clickable-node.is-selected .trace-node`) and keep `stroke: none !important`
    on all SVG `<text>` elements.

4. HOW TO ADD OR UPDATE PROJECTS
--------------------------------------------------------------------------------
- Curated Projects (`PROJECTS` in `app.js` & `projects` in `projects.json`):
  There are 14 visible curated projects (plus commented-out `jumpgate-agentic-lz`)
  across 3 categories (`agentic`, `fullstack`, `ml`), including `algo-studio`
  (linked to both `elim316/algo-studio` and live app
  `https://elim316.github.io/algo-studio/`). Keep `ntu-pathfinder-codelab` in
  `excludedRepos` so it does not appear on the portfolio.
- Custom SVG Visualisations (`getProjectVisual(project)` in `app.js`):
  IMPORTANT: Never use a generic "3 boxes lined up" diagram for any project.
  Every project in `#projects-grid` has a bespoke SVG schematic in
  `getProjectVisual(project)` in `app.js`.
  When adding a new project:
  1. Add the project object to `PROJECTS` in `app.js` and `projects` in
     `projects.json`.
  2. Add a dedicated `case '<project-id>':` in `getProjectVisual(project)` in
     `app.js` with a custom SVG visualisation tailored to the project's real
     architecture.
- Excluded Repositories (`EXCLUDED_REPOS` in `app.js` & `projects.json`):
  Coursework, lab, and duplicate repositories are listed in `excludedRepos`
  (`CSC2106-IoT`, `real-time-cv-vlm-pipeline`,
  `WeatherPredictor`, `yolov6-object-detector`, `Opencv-real-time-face-detection`,
  `INF2007_Week2_Lab`, `mylab2`, `Google-Certificate---Introduction-to-Github`,
  `Wind-City-BrainHack-2023`, `COMPUTERFUNCTION-Easy`) so `initScalableProjects()`
  does not auto-import them from the GitHub API.
- Cache Busting on Every Update:
  Whenever you edit `styles.css` or `app.js`, increment the version query string
  in `index.html` (`styles.css?v=YYYYMMDD-N` and `app.js?v=YYYYMMDD-N`) and bump
  `cacheKey` (`gh_repos_v7_elim316`) in `app.js` if the project list changed.

5. CURRENT STATE & CHANGELOG (UPDATE THIS BEFORE ENDING YOUR SESSION)
--------------------------------------------------------------------------------
- Last updated: 2026-11-30
- Asset version in `index.html`: `?v=20261130c`
- SessionStorage cache key in `app.js`: `gh_repos_v7_elim316`
- Recent milestones completed:
  * Relocated the 3D Titanium iPhone out of the hero and restored `#about` as the immediate above-the-fold landing stage (`?v=20261130c`): moved `#iphone-intro` into `#closing-cta` ("LET'S CONNECT" at the bottom of `#stack`) as a compact `218x442px` interactive 3D Pocket Card showing live Singapore (GMT+8) time, drag-to-orbit rotation, and quick-jump buttons back to Profile, Tracer, Algo Studio, and Research; restored `#apple-stage-dock` visibility immediately on Stage 01 (`#about`); and replaced the Algo Studio card's phone mockup with a clean interactive architectural SVG schematic (`Pyodide WASM` -> `AST & Heap` + `Big-O Fitter` -> `60 / 60 Verified`) matching all other project cards at a uniform `184px` visual box height.
  * Optimised the 3D Titanium iPhone Studio Intro (`#iphone-intro`) and aligned Algo Studio card proportions (`?v=20261130b`): locked `.project-visual` to a uniform `184px` desktop height across all project cards and rebuilt `initIphoneStudioIntro()` for silky 60/120fps GPU-composited tilting (trimmed 3D chassis stack to 4 planes without blurred rotating shadows, moved `#iphone-glass-glint` and `#iphone-studio-shadow` via direct `translate3d` without `mix-blend-mode` or CSS-variable subtree recalc, cached `stageRect` for zero DOM reads on `pointermove`, centred symmetric hover tilt with delta-time damped springs, and added `setPointerCapture` 1:1 drag-to-orbit).
  * Shipped two zero-dependency CSS 3D hardware experiences (`?v=20261130a`): (1) Minimalist Light Mode and OLED Dark Mode 3D Titanium iPhone Studio Intro (`#iphone-intro`, `initIphoneStudioIntro()`) with extruded metallic depth slices, machined side buttons, Dynamic Island, live Singapore time and date, pointer/drag 3D orbit, reactive studio shadow, scroll-to-straighten physics, and click-to-dive zoom transition straight into `#about` (or direct quick-launch into Tracer, Algo Studio, or Research while hiding `#apple-stage-dock` until entered); and (2) Interactive 3D Titanium iPhone PWA Showcase inside `getProjectVisual("algo-studio")` (rendered across `#project-algo-studio` and the Closer Look modal with hover 3D tilt and 3 switchable live screens: `3D PWA`, `AST & Heap`, and `Big-O Plot`).
  * Grounded the A*STAR Gemini for Science showcase copy (`#about`, `#milestone-gcloud`, Highlight Card 3) directly in FoldRun (Google Cloud Protein Structure Prediction Agent: Gemini and Google ADK orchestration across AlphaFold 2/3, OpenFold 3, and Boltz-2 with an interactive 3Dmol.js viewer and pLDDT/PAE/ipTM structural analysis, `?v=20261129f`).
  * Aligned `#highlights-section` / `.highlights-carousel-shell` cleanly to `max-width: var(--max-width)` (`1080px`, `padding: 0 24px`) so it matches every other section on the page (`?v=20261129e`), switched `#highlights-track` to uniform-width 2-up cards (`calc((100% - 22px) / 2)`, single-column on `<= 820px`) with identical height/width across all 6 cards (removing `.is-receded-*` scale shrinkage so focused and neighbour cards stay the exact same size), and anchored `.highlights-edge-btn` (`left: 2px` / `right: 2px`) cleanly to the container edges.
  * Excluded `ntu-pathfinder-codelab` from `PROJECTS`, `projects.json`, and GitHub auto-discovery (`excludedRepos`) per owner preference (`?v=20261129d`), keeping 14 visible curated projects led by `agent-tracer` and `algo-studio`.
  * Refined visual cleanliness and expanded live content (`?v=20261129c`): removed the Alcove ambient hero particle canvas (`#hero-particle-canvas` / `.hero-alcove-glow` / `initAlcoveHeroParticles()`) and the circular View Transitions theme-toggle ripple (`document.startViewTransition` / `::view-transition-*`) per owner preference to preserve Apple-clean Light Mode clarity (NEVER re-add ambient hero particles or theme-toggle ripple animations here); expanded `#highlights-track` from 3 to 6 cards (`#highlights-dots` 0..5) with viewport-centred 3D perspective focus and Genie modal triggers (adding Algo Studio, Gemini AI for Science 3D AlphaFold protein viewer showcase at A*STAR, and Verified Meeting Dossier Suite); added `algo-studio` (with Live App link) to `PROJECTS` & `projects.json` with a bespoke SVG schematic; and updated `#about` and `#milestone-gcloud` copy with A*STAR Gemini for Science 3D protein showcase and NTU faculty showcase details.
  * Shipped 5 high-impact visual, UI, and motion upgrades (`?v=20261129b`): kept smooth-gliding pill indicators on `#nav-dock` (`.nav-glide-pill`) and all 4 `.browser-tab-strip` bars (`.tab-glide-bar`, auto-synced via `MutationObserver`), subtle 3D perspective focus (`.is-focused` / `.is-receded-left` / `.is-receded-right`) on `#highlights-track`, scoped Object Click Momentum (`initChipClickMomentum()`) on `#stack` `.skill-chip` and `#leadership-strip` `.award-row-btn`, and the visual declutter pass (removing redundant eyebrows and `.skill-index` counters, updating `Explore GitHub` to `View GitHub`, and dialling up hardware bezel Click Path Reveal aperture).
  * Added three zero-dependency signature interaction upgrades from the `ui-unslop` v2.1.0 Decision Matrix (`?v=20261129a`): (1) Click Path Reveal (`clip-path: inset(...)` via `IntersectionObserver`) across `#about` and the three scroll-stage hardware bezels (`#showcase-agent-tracer`, `#showcase-meeting-prep`, `#showcase-uq-xai`), settling cleanly to `clip-path: none` once revealed; (2) Card-Origin Genie / FLIP modal morph on `#closer-look-backdrop` / `.closer-look-sheet` using the Web Animations API (`300ms` ease-out expansion from the clicked card, `170ms` subtle body cross-settle on Prev/Next, and `220ms` reverse collapse back into the visible card on close); and (3) scoped Gigantic Build staged assembly (`50ms` per-tile stagger + `50ms` trailing `.bento-delta-pill` settle + top hairline sweep) on `#bento-specs-grid`, with full `@media (prefers-reduced-motion: reduce)` fallbacks and 0 findings in `unslop_audit.py` across all 8 files (including fixing 3 remaining `transition: all` lines in `sandbox/agent-tracer/index.html`).
  * Completed the `ui-unslop` v2.0.0 audit (`unslop_audit.py` v2.0 + 110-Point Checklist) across all 9 repository files and all 3 embedded sandboxes to reach 0 findings (`?v=20261109a`): consolidated all scroll listeners in `app.js` into a single coalesced `onViewportScroll()` `requestAnimationFrame` loop, replaced dead anchor links and scroll listeners in `sandbox/agent-tracer/index.html` with accessible `<button type="button">` and `focusin` handlers, replaced stock placeholder company names in `index.html` and `sandbox/meeting-prep/index.html` with realistic sample enterprise names (`Meridian Financial`, `Kestrel Logistics`, `Solstice Bio`, `Vendor Tool Demo`), updated stage/sandbox viewports from `100vh` to `100dvh`, and added `@media (prefers-reduced-transparency: reduce)` solid surface fallbacks plus `:focus-visible` keyboard focus rings in `styles.css`.
  * Ran the dual-pass `ui-unslop` + `humanizer` audit (`unslop_audit.py`) across all 9 repository files and all 3 embedded sandboxes (`sandbox/agent-tracer/index.html`, `sandbox/meeting-prep/index.html`, `sandbox/uq-battery/index.html`) to reach 0 findings (`?v=20261108w`): eliminated all 22 `transition: all` declarations in favour of explicit `background-color`, `color`, `border-color`, `box-shadow`, and `transform` transitions using `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, removed all remaining em/en dashes and middle-dot separators, removed background tab-cycling `setInterval` timers in `initAboutConsole()` and `initFlagshipSandboxes()`, and added Pass 2 UI and animation refinements (`text-wrap: balance` on headlines, `translateX(1px)` optical centering on play icons, concentric 28px/16px nested radii, `scale(0.97)` `:active` tactile press feedback, 20% faster modal/drawer exits without utility bounce, `30ms` project card stagger, origin-anchored speech bubbles starting from `scale(0.95)`, `1:1` direct pointer tracking while dragging `#stage-dock-scrubber`, and a single `confirmPulse` on `Copy BibTeX`).
  * Moved `Experience & Education` (`#journey`), the full-width `HACKATHON HONOURS` card (`#leadership-strip`, styled as a two-by-two award grid on desktop after removing the duplicate workshop card), and the `By the numbers. Built for production.` 4-tile Before/After Bento showcase (`#bento-compare-bar` + `#bento-specs-grid`) to the second section immediately below Stage 01 (`#about`) and above `Get the highlights.` (`#featured`), while keeping `Core technologies.` (`.skills-grid`) and `LET'S CONNECT` (`#closing-cta`) in `Technical Toolkit` (`#stack`) at the bottom, updating `#nav-dock` link order (`Profile`, `Experience`, `Featured Repos`, `All Projects`, `Research`, `Toolkit`) and downward-pointing proof pill arrows (`&#8595;`), and pausing stage auto-advance when scrolling into `#journey` (`?v=20261023-64`).
  * Regenerated the neural voice-over tracks (`audio/stage-tracer.mp3`, `audio/stage-dossier.mp3`, `audio/stage-research.mp3` via `Charon` voice) so Stage 2, Stage 3, and Stage 4 spoken stage numbers match the active 4-stage flow (`01 PROFILE`, `02 TRACER`, `03 DOSSIER`, `04 RESEARCH`), added a minimalist Apple-style interactive audio scrubber (`#stage-dock-scrubber` with `#scrubber-time-current`, `#scrubber-time-total`, and `#teleprompter-close-btn`) inside `#stage-dock-teleprompter`, preserved paused progress and scrubbing state on `pauseNarration()`, and locked smooth-scroll stage navigation (`scrollToStageIndex()`) so intermediate scroll ticks or modal audio endings never hijack active stage narration (`?v=20261023-62`).
  * Removed the secondary sticky sub-navigation bar (`#apple-localnav`) so only the single frosted 44px `#site-header` remains, and shipped 6 UI and aesthetic enhancements (`?v=20261023-61`): (1) auto-compacting bottom stage controller pill (`#apple-stage-dock.is-compact`) when scrolling below Stage 04 into `#projects` through `#stack`, (2) fluid spring blur-and-scale cross-fade (`sceneSpringIn` & `cardFilterSpringIn`) on tab switches and category filters, (3) scroll-linked vertical progress spine (`#timeline-spine-fill`) and interactive proof pills (`.timeline-proof-pill`) on the Experience & Education timeline (`#journey`), (4) expandable `Read Abstract & Results` benchmark drawers (`.pub-abstract-drawer`) on both IEEE Xplore publication cards (`#publications`), (5) cursor-tracked `1px` specular border highlights (`--card-mx`, `--card-my`) across cards, and (6) true OLED Dark Mode surface hierarchy (`[data-theme="dark"]`).
  * Redesigned the Open Graph social preview card (`og-image.png`, rendered at `1200x630` using self-hosted `SF Pro Display` / `SF Pro Text` webfonts) and simplified Open Graph / Twitter metadata (`Elias Lim | Cloud & AI Engineer`) in `index.html` for a minimal, uncluttered Apple-style aesthetic (`?v=20261023-59`).
  * Resolved 6 end-to-end functional, state-sync, dark-mode, and mobile layout bugs (`?v=20261023-58`): synchronised Dark Mode across all 3 embedded sandbox iframes (`sandbox/agent-tracer/`, `sandbox/meeting-prep/`, `sandbox/uq-battery/`), fixed mobile (`390px`) horizontal overflow in `.browser-top-bar` / `.browser-tab-strip` / `.leadership-card` / `.closing-cta-actions`, aligned initial SSR copy and `Next tab` labels across Stages 01/03/04, recalculated `--step-arrow-x` speech-bubble pointers on hidden tab switches, fixed `.skill-chip` query matching and filter-bar state reset, and queued Stage 02 host tour `postMessage` actions until the lazy `#tracer-embedded-iframe` finishes loading.
  * Added 1st Place at Google's AI Agent Lab Hackathon 2026 recognition across Stage 01 (`#about`), Highlight Card 1 & Card 3 (`#highlights-track`), Stage 02 (`#showcase-agent-tracer`), the Google Cloud experience timeline (`#milestone-gcloud`), the Hackathon Honours strip (`#leadership-strip`, updated to `4x`), and the `agent-tracer` project summary in `projects.json` and `app.js` (`?v=20261022-56`).
  * Added authentic self-hosted Apple San Francisco webfonts (`fonts/SFProDisplay-*.woff2` and `fonts/SFProText-*.woff2` with optical sizing across `index.html`, `styles.css`, and all 3 sandboxes) alongside 6 signature Apple aesthetic details: two-tier sticky sub-navigation ribbon (`#apple-localnav` beneath slim 44px `#site-header` with `scroll-padding-top: 104px`), two-tone editorial headlines (`.apple-tone-muted`), Liquid Glass inner specular hairlines (`--glass-specular`) and concentric 28px/16px radii, container-aligned horizontal highlight track gutters, circular dark `+` action controls (`.apple-card-plus`), and continuous scroll-linked stage framing (`?v=20261011-53`).
  * Launched the 3rd live zero-backend browser sandbox for Repo Showcase 03 (`#showcase-uq-xai` / `sandbox/uq-battery/index.html`, IEEE Xplore Doc `11249263`), featuring interactive CNN State-of-Health & Adaptive Conformal Inference curves across McMaster and Oxford battery cells, stacked cycle checkpoints with `XAI Drivers ->` triggers, floating speech bubbles (`#uqPopoverBubble`) with `isBubbleOpen` state preservation, and a full 4-method XAI attribution report sheet (`?v=20261011-49`).
  * Upgraded Stage 03 (`#showcase-meeting-prep` / `sandbox/meeting-prep/index.html`) to a full interactive Day Calendar View (`09:00` to `18:00` hourly grid) with colour-coded qualified external/cross-team calendar blocks vs dashed filtered routine blocks, a live shaded `14:00 - 15:00` 1-hour reminder window band + `13:00` current-time marker, interactive `Test Fake Link Blocker`, and floating speech bubbles (`#prepCoachBubble`) anchored next to the active calendar block (`?v=20261011-45`).
  * Added pop-up explanation speech bubbles (`#tracer-overview-bubble` beneath the 4 SVG steps on Tab 1 `Execution Timeline` with dynamic pointer tail `--step-arrow-x`, plus `#sandboxCoachBubble` floating inside `.canvas-wrapper` of `sandbox/agent-tracer/index.html` tracking active nodes via `network.canvasToDOM()` and `Close Bubble` on Step 4), ordered Stage 02 (`#showcase-agent-tracer`) tabs as `Execution Timeline` first, `200k Memory Meter` second, and `Interactive Sandbox` last, and wrapped `#inspector-title` (`flex-wrap: wrap`) so `Collapse Step Tools` and `<- Overview` stay inside `#right` (`?v=20261010-38`).
  * Unified all 5 visible stage windows (`#hero-hardware-deck`, `#about-hardware-deck` with `Education` tab, `#flagship-tracer-sandbox`, `#flagship-prep-sandbox`, and `#flagship-uq-sandbox`) onto connected top macOS browser tabs (`.browser-window-bezel` + `.browser-top-bar` + `.browser-tab-strip` + `.browser-single-pane`), added Apple-style oversized gradient KPI numbers (`200k`, `95.2%`, `4,000+` via `.highlight-pop-number`) to `#highlights-section`, fixed descender clipping on `.bento-spec-stat` (`line-height: 1.24; padding-bottom: 4px`), and replaced technical acronyms (`No UQ`, `Ad-Hoc`, `JSONL`, `PICP`, `ECE`) across `#highlights-section` and `#stack` with recruiter-friendly plain English.
  * Added 6 Apple-inspired visual and functional upgrades:
    1. "Get the highlights." horizontal carousel (`#highlights-section` with
       `#highlights-track`, `#highlights-dots`, and arrow controls) at the top of
       `#featured`.
    2. Smooth-gliding macOS/iOS segmented pill indicators (`.seg-glide-pill` via
       `initSlidingSegmentedControls()`) on `#bento-compare-bar` (while `#filter-bar`
       uses `#filter-pill-bg` via `initFilters()`).
    3. Interactive `More details` / `Hide details` toggle button (`.bezel-xray-btn`)
       and 4-column architectural specification overlay drawer (`.bezel-xray-drawer`)
       inside all 6 hardware stage bezels (`initHardwareXraySpecs()`).
    4. Live synced voice-over caption ribbon (`#stage-dock-teleprompter` +
       `#teleprompter-text`) and `1x / 1.25x / 1.5x` playback speed toggle
       (`#stage-dock-speed-btn`) above `#apple-stage-dock`.
    5. Scroll-triggered number counter roll-ups and bar fills (`initScrollCountUpAndBars()`
       using `IntersectionObserver`).
    6. Apple-style "Compare systems." side-by-side architecture selector
       (`#compare-systems-box` with `#compare-select-a`, `#compare-select-b`, and
       `#compare-swap-btn`) in `#projects`.
  * Replaced the monospace `JetBrains Mono` coding font across all UI badges,
    readouts (such as `Linter: 0 hallucinated URLs`), eyebrows, pills, and SVG
    diagram labels with Apple's San Francisco (`SF Pro Display` / `SF Pro Text` /
    `-apple-system`) font stack (`--font-sans` and `--font-mono`) paired with
    `font-variant-numeric: tabular-nums`.
  * Made the active stage pill dot (`#apple-stage-dock .stage-dot-fill`) a live
    reading-time progress bar that estimates the reading time of the visible prose
    on the active stage (~228 WPM / 3.8 words per second) plus a 10-second buffer
    (or waits for voice-over completion if narration is active), fills smoothly
    from 0% to 100%, and automatically smooth-scrolls to the next stage when full.
  * Restored the clean `EL` rounded-square monogram for both the Chrome tab icon
    (`favicon.svg`) and the navbar logo (`.nav-monogram`).
  * Added `#showcase-jumpgate` (`JUMPGATE` wordmark + `#flagship-jumpgate-sandbox`
    interactive 4-node Dual-VPC & 14-step ADLC deck) as a full-bleed stage at the
    top of `#featured`, backed by `audio/stage-jumpgate.mp3` (9 neural voice-over
    tracks total).
  * Added a circular SVG progress ring (`#dock-voice-progress-circle`), hover/focus
    audio preloading, keyboard shortcut `V`, and a `Listen` / `Pause` button
    (`#closer-look-listen-btn`) inside the Closer Look (`+`) architecture modal.
  * Added the Apple-style `With Jumpgate & Conformal AI` vs. `Legacy Baseline (Before)`
    comparison toggle (`#bento-compare-bar`) on `#bento-specs-grid` and the
    Hackathon Honours & 4,000+ Engineer Buildathon leadership showcase strip
    (`#leadership-strip`) in `#journey`.
================================================================================
-->
