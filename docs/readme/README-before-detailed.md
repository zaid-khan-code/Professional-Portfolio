# Portfolio revision — 3 November 2026

The existing React/TypeScript/Vite frontend is retained. No backend was added. Run `npm ci`, then `npm run dev`; preview is http://127.0.0.1:4314/ . Build with `npm run build` and deploy dist/ to a static host.

The public site has one personalized presentation and seven sections. Gallery/showreel, comparison and presentation-mode controls have been removed. Published full-stack project cards retain their live demos and explain their actual demo boundaries. CMS is the source-backed Construction Management System; its hosted frontend review demo is not represented as proof of hosted backend behavior.

Credentials use actual month/year fields, grouped chronologically. Complete work history is visible. Live scroll effects and smooth same-page navigation activate after construction releases ownership. Reduced motion opens the completed page immediately.

The tour draws the retained content, returns to the top while locked, constructs Replay and docks named agents individually before unlocking. Codex uses a PNG derivative decoded from the original supplied CUR, preserving embedded transparency and the 96px hotspot (16,31). Other cursor styles use the existing vector fallback. Names are simulated visual identities, not connected AI services.

Sound preference defaults on, with honest pending playback until a permitted gesture. Explicit mute is stored for the session and respected on replay. Skip works without activating sound, returns to the hero and releases input. The sound control reserves its layout width to prevent first-gesture label changes from moving click targets.

Edit src/data/content.ts for content and src/data/timeline.ts for credential grouping. Keep source-backed details separate from public-demo capability. Updated PDF is public/cv/Zaid-Khan-CV-2026-11.pdf. New PDF and editable Markdown are also in the chat outputs. Original CV and cursor hashes are recorded in docs/revision-2026-11-03/validation.md.

Current verification commands:

    npm test
    npm run build
    node tests/revision-tour.cjs
    node tests/revision-responsive.cjs
    node tests/revision-mobile.cjs
    node tests/revision-controls.cjs
    node tests/fallback.cjs

Browser CJS scripts use the Playwright path bundled with this Codex desktop runtime; update that import on another machine. Earlier test files describe the superseded version and are retained as historical evidence, not current acceptance tests. Current observations and remaining content limitations are in docs/revision-2026-11-03/validation.md.
