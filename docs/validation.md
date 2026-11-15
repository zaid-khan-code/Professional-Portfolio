# Validation — 2026-11-02

- Reference: live Chromium inspection at 1440x900, original video sampled at five-second intervals, original fonts and geometry measured. Reference screenshots captured for hero, projects, recognition, about, journey and contact. Independently authored code; no extension engine or reference media copied into the implementation.
- npm test: 3 passing dependency/cancellation/invalid-graph tests.
- npm run build: strict TypeScript check and Vite production build passed.
- npm audit: 0 vulnerabilities after updating Vitest; production audit also 0.
- tests/browser.cjs against the production preview (4315): initial construction; inert page; wheel/PageDown/End blocked; programmatic scroll; every section visited; all layers complete; LIVE state; manual scroll restored; replay; skip; filters; search; project dialog/Escape; comparison slider; portrait media dialog. No uncaught errors.
- tests/responsive.cjs: 1920x1080, 1440x900, 1366x768, 1024x768, 768x1024, 390x844, 375x667. Reduced motion opens directly into LIVE. Eight sections. No horizontal overflow or broken loaded images. Screenshots captured at 1440 and 390 widths.
- tests/mobile.cjs: 390x844 intro, skip, menu/navigation, replay, resize fallback/unlock passed.
- tests/mobile-tour.cjs: complete 390x844 tour at 3x, touchmove prevented, sound toggles, all sections/layers finish and LIVE transition passed.
- tests/production.cjs: production response, reference-mode switch, screenshots against live reference passed.
- tests/fallback.cjs: forced Canvas 2D failure displays full portfolio, restores scrolling and leaves the site usable.

Limitations: static visual similarity was inspected, not measured by an objective pixel-diff acceptance threshold. Supplied horizontal desk portrait and project/credential substitutions differ from reference assets. Reference mode is a labeled layout study, not the original author's content. No showreel asset was supplied: a labeled portrait gallery is used. Width changes during intro finish the tour safely rather than resume individual tasks. External demos, credentials and CV links were preserved, not independently audited. No hosting deployment performed.
