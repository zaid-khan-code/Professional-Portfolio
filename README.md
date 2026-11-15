# Zaid Khan — A Portfolio That Builds Itself

A software-engineering portfolio presented as a live construction experience. Named cursor agents draw frames, type headings, reveal images and assemble the page while the viewport tours the work. After construction, the page returns to the hero and the cursors follow a shared trail into Replay. The completed site becomes a normal, interactive portfolio with animated timelines and project details.

Built for **Muhammad Zaid Khan**, a Karachi-based full-stack/backend developer and cybersecurity learner.

**Frontend only:** this portfolio needs no backend, database, authentication service or AI API. The applications it showcases are separate projects with their own implementations and demo boundaries.

![Completed portfolio hero](docs/readme/hero-desktop.png)

## Portfolio inventory

Counts checked against the source on **3 November 2026**:

| Item | Count | Details |
|---|---:|---|
| Main page sections | **7** | Hero, work, credentials, about, journey, earlier work/services, contact |
| Featured applications | **3** | EMS by Surely, CMS by Surely, Khatahub |
| Earlier projects/experiments | **7** | Social/ecommerce interfaces, games and layout exercises |
| Public showcase entries | **10** | Three featured plus seven earlier projects |
| Credential/training records | **7** | Five have external credential links |
| Credential year groups | **3** | 2026, 2025 and 2024 |
| Work-history entries | **5** | Both ESSPL positions remain separate |
| Education records | **3** | SMIT, Government Degree College and Scholar School System |
| Engineering process stages | **5** | Idea, plan, craft, polish, final frame |
| Toolkit badges | **8** | React, TypeScript, Node.js, Express, PostgreSQL, Git, Vitest, Playwright |
| Services | **2** | Web development and maintenance |
| Contact information blocks | **11** | Email, WhatsApp, GitHub, Facebook, LinkedIn, X, Instagram, YouTube, TikTok, Threads and location |
| Updated CV | **1 PDF, 3 pages** | Local view/download actions |
| Simulated agent identities | **3** | Codex, Claude Code and Gemini |
| Simultaneous cursors | **6 / 10 / 12** | Adaptive to viewport width |
| Tour speed settings | **3** | 1×, 2× and 3× |
| Unit tests | **13 in 6 files** | Scheduling, data, cursor design/motion and docking |

There is also **one unpublished LearnHub record** in the content data. LearnHub appears in the CV with its six-person team context; it is not a fourth published featured card. Atlas appears in work history, not the product showcase.

Construction-layer totals are measured at runtime. The current page produced **331 layers at 1440×900** during the README capture. This is an observation, not a hardcoded promise: font geometry, viewport size and content changes can change the count.

## Screenshots

| Autonomous construction | Credentials timeline |
|---|---|
| ![Named agents and toolbar](docs/readme/construction-desktop.png) | ![Year-grouped credentials](docs/readme/credentials-desktop.png) |

[View the mobile hero](docs/readme/hero-mobile.png).

## The seven sections

### 1. Header and hero

Name, professional focus, location, availability, oversized typography and a transparent foreground portrait. The active portrait retains the person, chair, laptop, microphone and flag; books, cups, tabletop and desk accessories were removed from this edit. Originals are preserved.

The hero shows statistics derived from published content, a project CTA, and two prominent CV view/download buttons. The duplicate bottom strip has been removed. Navigation points to Work, Credentials, About, Journey and Contact. Mobile has an accessible expanded/collapsed menu.

### 2. Selected full-stack work

Project cards include screenshots, categories, technology summaries, live-demo links and detail dialogs. Category controls and case-insensitive search filter the collection; empty results receive clear feedback.

Details explain purpose, contribution, implemented workflows, architecture and demo scope. Dialogs support Escape and return focus to their opening control.

| Project | What it showcases | Demo |
|---|---|---|
| **EMS by Surely** | Employees/employment records, attendance/shifts, leave policies/balances, role-based HR workflows, announcements, notifications and audit modules | [Open EMS](https://ems-by-surely.vercel.app/login) |
| **CMS by Surely** | Construction vendors/sites/materials, receipts, payments, monthly ledgers, administration, company profiles, reports and audit modules | [Open CMS](https://cms-by-surely.vercel.app/) |
| **Khatahub** | Workshop vehicles/vendors, service history, receivables, payables, expenses and financial reports | [Open Khatahub](https://khatahub-zeta.vercel.app/) |

**Implementation and demo boundaries:**

- EMS is described through its React/TypeScript interface, Express APIs and PostgreSQL implementation.
- CMS means **Construction Management System** here. Its implementation includes Next.js/TypeScript, Express, PostgreSQL and Supabase authentication/storage. Its separately hosted review demo is a React/Vite frontend. Frontend-demo behavior does not prove hosted backend persistence or production authorization.
- Khatahub's backend source remains private. Its supplied workflow descriptions are retained without inventing an unverified backend stack or repository URL.
- Public source links are not manufactured where repository visibility has not been established.

### 3. Credentials and training

Seven records appear in a chronological timeline, newest first. Desktop uses large sticky year labels and adjacent entries. Mobile stacks year groups around a compact vertical spine.

| Year | Record | Issuer in the supplied records |
|---|---|---|
| 2026 | Foundations of Cybersecurity | Google |
| 2026 | Network Architecture Fundamentals | Cisco Networking Academy |
| 2026 | Saylani Mass I.T Training Diploma | SMIT |
| 2025 | CSS Essentials | Cisco Networking Academy |
| 2025 | JavaScript Essentials | Cisco Networking Academy |
| 2025 | HTML Essentials | Cisco Networking Academy |
| 2024 | Web Development | SZABIST ZABTech iTVE |

Entries can show title, issuer, month/year, type, ID and credential link. Issue dates are stored separately from formatted display labels. Courses/training are not described as professional awards.

Cursors construct the spine, connectors, nodes, year labels and entries. After construction, scroll position drives line progress, active-year emphasis and title transitions.

### 4. About and engineering process

Biography, learning background, education and project toolkit are paired with five engineering stages:

1. **The idea:** understand the people, problem and outcome.
2. **The plan:** map workflows, data and interfaces.
3. **The craft:** implement interfaces, APIs and database behavior.
4. **The polish:** review details, test edge cases and iterate.
5. **The final frame:** validate, document and prepare the handover.

Education covers SMIT, Intermediate (Computer Science) at Government Degree College, and matric-level Computer Science at Scholar School System. The newer supplied CV provides the college qualification wording.

### 5. Professional journey

Primary responsibilities remain visible rather than being hidden inside collapsed panels.

| Role | Organization | Recorded dates |
|---|---|---|
| Founder | Atlas by Surely | June 2026–Present |
| Junior Full-Stack Developer | ESSPL | May 2026–Present |
| Class Representative and Student Guide | SMIT | November 2025–June 2026 |
| Full-Stack Developer Intern | ESSPL | November 2025–April 2026 |
| Lead Generation Executive | Globium Clouds | April–May 2025 |

The two ESSPL roles communicate career progression separately. Live scrolling advances the spine and emphasizes active entries after the construction system releases control.

### 6. Earlier work and services

| Earlier work | Focus |
|---|---|
| The Social Network | Hackathon social interface using browser-local storage |
| Sell-In | Ecommerce learning project using Firebase Authentication/Firestore |
| Rock-Paper-Scissors | JavaScript browser game |
| Head Tail | Coin-flip game and result tracking |
| Netflix UI Clone | HTML/CSS interface exercise; no Netflix affiliation |
| Devago UI Clone | Responsive HTML/CSS layout exercise |
| Earlier Portfolio | AI-assisted portfolio layout experiment |

The two services are **web development** and **maintenance**. Existing descriptions preserve their AI-assistance context where supplied.

### 7. Contact and footer

Professional enquiry CTA and icon-based cards for email, WhatsApp, GitHub, Facebook, LinkedIn, X, Instagram, YouTube, TikTok, Threads and location. The footer includes site identity and replay. After completion, the persistent floating control is **Replay only**.

There is no public presentation selector, portrait gallery, showreel or image-comparison section.

## How the website builds itself

```mermaid
flowchart TD
    A[Prepare fonts, images and icons] --> B[Measure the real DOM]
    B --> C[Create task dependencies]
    C --> D[Assign ready tasks to agents]
    D --> E[Draw, type, reveal and duplicate]
    E --> F{Viewport batch complete?}
    F -- No --> D
    F -- Yes --> G{More content?}
    G -- Yes --> H[Auto-scroll to the next batch]
    H --> D
    G -- No --> I[Return to the hero while locked]
    I --> J[Build Replay and dock the tail]
    J --> K[Unlock the interactive portfolio]
```

### Real DOM, with a tool overlay

The finished site is real HTML and React components, not a video, screenshot or canvas-only imitation. Canvas 2D draws the cursors, guides, dimension badges and temporary design-tool feedback. The actual DOM supplies the final content and interactions.

The reusable `B` component marks buildable elements:

```tsx
<B type="TEXT_TYPE"><h2>Work that speaks.</h2></B>
<B type="IMAGE_REVEAL">
  <img src="/assets/project-preview.webp" alt="Application preview" />
</B>
```

The initial cursor swarm circles the loading message for one second before construction begins. Reduced-motion mode bypasses this sequence.

### Blueprint extraction

`BlueprintExtractor.ts` measures visible `[data-build]` elements relative to the actual scroll container. Each blueprint records bounds, section, type, dependencies, priority and original styles.

For text, browser Range measurements capture actual glyph and line-wrap geometry. Character-by-character clipping reveals the existing formatted content while the caret follows the measured position. Font readiness and image decoding are considered before measurement, with bounded waits so preparation cannot block the site indefinitely.

### Construction operations

| Operation | Visible behavior |
|---|---|
| `RECTANGLE_DRAW` | Growing boundary and dimension badge, followed by the real element |
| `TEXT_TYPE` | Measured character reveal and caret; large year labels settle into final scale |
| `IMAGE_REVEAL` | Frame/placeholder and clipping-mask sweep |
| `LINE_DRAW` | Horizontal/vertical line construction and anchors |
| `GUIDE_CREATE` | Temporary alignment guides and positioning labels |
| `DUPLICATE` | Geometric Alt-drag-style preview, spacing feedback and destination reveal |
| `STYLE_APPLY` | Progressive reveal of final styling |

Completion restores the original element presentation and removes temporary construction styling. Duplicate ghosts are geometric previews, not whole-page screenshots.

### Scheduling and automatic scrolling

`ConstructionScheduler.ts` validates unique IDs, missing dependencies and cycles. It selects eligible ready tasks by priority, allowing concurrent work when dependencies permit it. Child elements wait for parents; duplicates can wait for a preceding master. States are pending, running, complete and cancelled. Progress reflects actual tasks rather than a simulated percentage.

The site uses a dedicated scroll container. GSAP moves it when the current task batch is complete. The tour follows measured geometry and readiness rather than a single fixed-duration scroll animation.

While the tour is active, content is `inert`; wheel, touch movement and page-scroll keys are blocked. Programmatic movement continues. Toolbar controls remain outside inert content. A stable scroll gutter avoids a layout jump at unlock.

```text
INITIALIZING → PREPARING → SWARM_INTRO
                         ↓
            CONSTRUCTING ↔ AUTO_TOURING
                         ↓
                 RETURNING_TO_TOP
                         ↓
                 DOCKING_TO_REPLAY
                         ↓
                        LIVE
```

Replay starts a new run. Critical errors reveal the complete portfolio and release input rather than leaving it locked.

## Cursor agents and branded toolbar

The agents are simulated visual characters, not live connections to AI services or claims of endorsement.

| Identity | Visual treatment |
|---|---|
| **Codex** | Official OpenAI service mark, monochrome pointer and high-contrast black/white badge |
| **Claude Code** | Official Claude icon, `#CC785C` pointer fill with black outline, warm badge |
| **Gemini / Anti-Gravity** | Official Gemini icon, blue/purple/magenta pointer fill and gradient badge |

Every pointer is derived from the supplied Windows `pointer.cur` artwork. Its alpha silhouette is preserved. The source dimensions are **96×96**, with hotspot **(16,31)**. Rendering at 48×48 maps that hotspot to **(8,15.5)**.

`CursorAgent.ts` provides flocking movement. `PointerMotion.ts` filters observed velocity, takes the shortest angular turn, caps turn speed and holds orientation when nearly stationary. Typing has a restrained posture. Canvas rotates the pointer around its hotspot, then restores the transform before drawing icons, names and tool hints, keeping labels upright.

| Viewport width | Cursor count |
|---|---:|
| Below 600px | 6 |
| 600–999px | 10 |
| 1000px and above | 12 |

At desktop width, each identity has four cursors. Agent numbers remain consistent throughout a run.

The floating toolbar provides:

- Local official identity icons and names.
- Individually numbered worker indicators.
- Working, moving, idle and docked states from the real agent instances.
- Remaining agent count, completed/total layers and progress.
- Preparation, touring, returning and docking status.
- 1× / 2× / 3× playback.
- Sound control and pending-audio status.
- Skip Intro.

It reflows on smaller screens without removing controls. It disappears at completion, leaving Replay.

### The fast trailing finale

After construction, the viewport returns to the hero while locked. A cursor visibly constructs Replay. Agents then form a tail and follow the same quadratic curve into the button, with a **55ms gap** between consecutive agents.

At 1×, travel and shrink timing is approximately **1.58 seconds for 12 agents**, excluding button construction and the short formation step. The selected speed scales this sequence. Each arrival shrinks into Replay and produces restrained feedback; only after the final arrival does the site unlock.

## Sound and accessibility

Procedural Web Audio feedback covers typing, construction clicks/completion, guide snaps, image completion, transitions and docking. Large prerecorded audio files are unnecessary.

Sound defaults to enabled as a preference. Browser autoplay restrictions are respected: **“Sound on — tap to enable”** means playback is not yet active. The tour does not wait for audio permission. Explicit mute is stored in `sessionStorage` under `portfolio.sound` and respected on replay.

Implemented accessibility behavior includes:

- Keyboard-accessible links, dialogs and toolbar controls.
- Visible focus indicators and dialog focus restoration.
- Escape to Skip Intro during the tour.
- Immediate Skip that exposes the finished hero without forcing the finale.
- Reduced-motion mode that opens the complete usable site immediately.
- Reduced-motion-aware navigation and replay.
- Readable labels independent of pointer rotation.

These are implemented accommodations, not a claim of complete accessibility certification.

## Animation after construction

`useLiveExperience.ts` starts live effects after construction releases ownership:

- Scroll-driven credential/career spine progress and active-year/entry emphasis.
- Title transitions, section-heading emphasis and restrained hero movement.
- Project hover/focus and button feedback.
- Same-page navigation using the actual scroll container.
- Hash updates without a second native jump, followed by target focus.
- Cancellation of earlier navigation when a new destination is selected.
- Wheel/touch interruption of live navigation and coherent back/forward behavior.

Resize observation refreshes geometry when the viewport or portfolio content changes, including filtering. Replay disposes live effects before reconstruction so the systems do not compete for the same properties.

## Technology and architecture

| Technology | Responsibility |
|---|---|
| React 19 and TypeScript 5.8 | Components, content types and application state |
| Vite 6 | Development server and static production bundle |
| Tailwind CSS 4 and custom CSS | Styling pipeline and visual detail |
| GSAP 3 and ScrollTrigger | Tour, docking, navigation and live scroll effects |
| Canvas 2D | Cursors, guides and design-tool overlay |
| DOM Range / TreeWalker | Character and line geometry |
| requestAnimationFrame | Frame-based movement and rendering |
| ResizeObserver | Responsive/layout measurement refresh |
| Web Audio API | Synthesized feedback |
| Vitest 5 | Unit testing |
| Playwright | Browser checks and screenshots |

Fonts are **Anton**, **Caveat** and **Manrope**, loaded through Google Fonts with fallbacks. Pointer assets, identity icons, screenshots, hero artwork and the CV are local assets.

```text
src/
├── App.tsx                         # Lifecycle, toolbar and dialogs
├── main.tsx                        # React entry point
├── components/
│   ├── Portfolio.tsx               # Sections, filters and project details
│   ├── Timelines.tsx               # Credentials and work history
│   ├── Build.tsx                   # Buildable-element marker
│   └── AgentRoster.tsx             # Branded worker indicators
├── animation/
│   ├── SwarmEngine.ts              # Construction and Canvas rendering
│   ├── BlueprintExtractor.ts       # DOM geometry and dependencies
│   ├── ConstructionScheduler.ts    # Graph validation and ready queue
│   ├── CursorAgent.ts              # Agent state and flocking
│   ├── PointerMotion.ts            # Directional hotspot rotation
│   ├── DockingTrail.ts             # Shared tail path/timing
│   ├── AutoTourController.ts       # Programmatic tour scroll
│   ├── ScrollLockController.ts     # Input isolation and release
│   ├── AudioEngine.ts              # Preference and synthesis
│   ├── useLiveExperience.ts        # Post-intro motion/navigation
│   ├── identities.ts               # Names, assets, colors and hotspots
│   ├── pointer-metadata.json       # Original pointer geometry
│   └── types.ts                    # Task/lifecycle types
├── data/
│   ├── content.ts                  # Profile and portfolio records
│   ├── timeline.ts                 # Date-based credential grouping
│   └── presentation.ts             # Headings and process content
└── styles/site.css                 # Portfolio/responsive/toolbar styles

public/
├── assets/                         # Hero edits and project screenshots
├── agent-icons/                    # Local official-hosted artwork
├── cursors/                        # Original CUR and PNG variants
└── cv/Zaid-Khan-CV-2026-11.pdf

tests/                              # Unit/browser scripts
docs/                               # Screenshots and validation records
legacy/                             # Preserved earlier static version
```

### Rendering and reliability choices

- Reuse real DOM content rather than a separate canvas copy of the completed page.
- Measure typography before hiding buildable elements.
- Limit agents by viewport width and cache decoded images/icons.
- Use a device-pixel-ratio-aware Canvas capped at 2×.
- Publish toolbar snapshots periodically instead of rerendering React every frame.
- Maintain one scroll owner for construction, completion and live navigation.
- Clean up listeners, tweens and scroll effects during replay/recovery.
- Bound preparation/construction waits and expose a functional fallback.

## Local setup

Verified locally with **Node.js 24.15.0**. Use a version supported by the lockfile: installed Vitest 5 declares Node `^22.12.0 || ^24.0.0 || >=26.0.0`.

```bash
npm ci
npm run dev
```

Open **http://127.0.0.1:4314/**. The port is strict: stop a previous instance of this project or select a different port deliberately. The portfolio itself needs no environment variables or API keys.

| Command | Purpose |
|---|---|
| `npm run dev` | Vite on 127.0.0.1:4314 |
| `npm test` | Vitest unit suite |
| `npm run build` | TypeScript check, then production bundle |
| `npm run preview` | Serve the build on 127.0.0.1:4315 |

## Editing the portfolio

| Change | Location |
|---|---|
| Profile, projects, career, education, credentials, services and contacts | `src/data/content.ts` |
| Social profile URLs | `src/data/social.ts` |
| Credential grouping | `src/data/timeline.ts` |
| Headings and engineering process | `src/data/presentation.ts` |
| Cursor names, icons, colors and hotspots | `src/animation/identities.ts` |
| Tail spacing and docking timing | `src/animation/DockingTrail.ts` |
| Visual design and toolbar | `src/styles/site.css` |
| Active hero artwork | `public/assets/portrait-no-books.png`, referenced by `Portfolio.tsx` |
| CV file | `public/cv/Zaid-Khan-CV-2026-11.pdf` |

Use `published` for featured-project visibility. Keep issue dates in `YYYY-MM` form. After content changes, run tests/build and review responsive layouts; visible additions change the task graph and layer total.

The updated CV has selectable text and links. It expands EMS, CMS, Khatahub and LearnHub, retains both ESSPL roles and includes the available newer credentials. Original source documents are preserved; an editable Markdown CV was also produced as a separate deliverable.

## Testing and validation

Current unit suite: **13 tests across 6 files**.

| Test file | Coverage |
|---|---|
| `scheduler.test.ts` | Dependencies, concurrency, cancellation and invalid graphs |
| `social.test.ts` | Seven supplied social URLs and the updated LinkedIn address |
| `revision.test.ts` | Credential grouping, persistent identities and audio fallback |
| `pointer-design.test.ts` | Supplied silhouette assets, hotspot and Claude color |
| `docking-trail.test.ts` | Shared path, follower lag and fast completion |
| `pointer-motion.test.ts` | Smooth turning, shortest-angle behavior, stationary/typing states and brand configuration |

Current browser acceptance commands:

```bash
node tests/revision-tour.cjs
node tests/revision-responsive.cjs
node tests/revision-mobile.cjs
node tests/revision-controls.cjs
node tests/compact-toolbar.cjs
node tests/social-education.cjs
node tests/fallback.cjs
```

They cover construction, scroll locking, return-to-top/docking, live transition, repeated replay, phase-specific Skip, audio preference, filtering/details, the CV asset, navigation, reduced motion, pointer rotation, icon loading, worker indicators and Canvas failure recovery.

**Browser-test portability:** these CJS scripts import Playwright from this Codex desktop runtime's absolute path. On another machine, provide Playwright and update those imports first. `npm test` and the production build use regular project dependencies.

Responsive validation has included:

```text
1920×1080 · 1440×900 · 1366×768 · 1024×768
768×1024 · 390×844 · 375×667
```

The toolbar additionally has 1125px-width checks. Earlier-design browser scripts remain as historical evidence; the commands above are the current acceptance paths. See `docs/revision-2026-11-03/` and `docs/cursor-toolbar/` for records.

## Static deployment

```bash
npm ci
npm run build
```

Publish **`dist/`** with a static host. Configure `npm run build` as the build command and `dist` as the output directory. The page uses hash navigation rather than separate server routes. Host at the site root unless Vite's base path is configured for subdirectory hosting.

This deployment does not provision the showcased applications' backends. Their hosting, credentials, storage and authorization remain separate.

## Current boundaries

- Credential dates and experience reflect supplied records; not every issuer record is independently authenticated.
- Demo availability was observed during development, not continuously monitored.
- Khatahub's exact backend stack and some repository visibility remain unverified.
- A width change during construction safely reveals/unlocks the responsive site; it does not resume the interrupted task. Replay measures a fresh layout.
- Audio can remain suspended until a permitted gesture; this never blocks construction.
- Chromium/responsive checks do not certify every browser, physical device or accessibility standard.
- The portfolio has no admin backend, contact-submission service, analytics service or live AI-agent connection.

## References and asset credits

The construction experience takes visual inspiration from [Swarm Cursors / Swarm Rebuild](https://github.com/zaid-khan-code/swarm-cursors) and the portfolio reference discussed during development. This site's animation implementation is independently authored; the extension's unlicensed engine was not incorporated into production code.

Unmodified identity artwork came from official-hosted assets:

- [OpenAI service icon](https://cdn.oaistatic.com/assets/favicon-o20kmmos.svg)
- [Claude icon](https://claude.ai/favicon.svg)
- [Gemini icon](https://www.gstatic.com/lamda/images/gemini_sparkle_4g_512_lt_f94943af3be039176192d.png)

Marks remain their respective owners' property. The pointer artwork and portraits were supplied by the portfolio owner; edits were saved separately. Interface-exercise names describe learning work rather than product affiliations.
