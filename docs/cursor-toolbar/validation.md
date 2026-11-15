# Cursor and toolbar enhancement — 3 November 2026

Scope: cursor orientation/rendering, identity assets and floating construction toolbar only. Portfolio sections/content, scroll controllers, task scheduler, construction task geometry/timing and tail docking path are unchanged.

Reference inspected: https://github.com/zaid-khan-code/swarm-cursors . Its renderer rotates around cursor hotspots and derives smoothed heading from velocity while separate labels remain readable. Reference code is retained for analysis only; the new PointerMotion implementation is independent.

Official, unchanged icon artwork downloaded from:
- OpenAI service mark: https://cdn.oaistatic.com/assets/favicon-o20kmmos.svg
- Claude: https://claude.ai/favicon.svg
- Gemini: https://www.gstatic.com/lamda/images/gemini_sparkle_4g_512_lt_f94943af3be039176192d.png

The OpenAI mark is used to identify the simulated Codex agent, not as portfolio branding. The existing simulated-agent accessibility labels remain. No connected-agent, endorsement or sponsorship claim is introduced. Icons are local assets; there are no live third-party asset requests for this interface.

Uploaded CUR source and base pointer PNG preserved. Pointer variants retain the same per-pixel alpha silhouette and hotspot (16,31) at source size 96x96. Codex uses monochrome fill/black outline; Claude keeps #CC785C and black outline; Gemini uses a blue/purple/magenta fill with the same silhouette. Official logos themselves are not recolored.

PointerMotion uses measured native tip heading -1.967357329491125 radians, filtered observed movement, shortest-angle interpolation, bounded turn speed, low-motion hold and restrained typing posture. Canvas rotates only the pointer around the translated hotspot, then restores the transform for tool glyphs and upright icon/name labels. No task-target coordinates or scroll trajectories were changed.

Toolbar: local official icons, visible brand names and dynamically numbered worker indicators grouped by identity. Working, moving, idle and docked states come from the real agents. Existing total-agent count, layer count/progress, status, speed, sound and Skip Intro remain. Numbered duplicates share consistent brand styling.

Verification: twelve unit tests pass, strict TypeScript/Vite build passes. Browser checks at 1440,1125,768,390,375 widths confirm all three icons loaded, actual worker counts/states, nonzero pointer rotation, in-viewport toolbar geometry, speed selection and successful Skip/unlock without browser exceptions. Screenshots saved here. Full-tour regression is run after the final build to verify unchanged completion, docking, navigation and replay.

Preview restarted after detecting a stale Vite transform cache, so the local URL serves the current source.

Final full-tour regression passed on the updated preview: return-to-top, individual tail docking, live transition, sound mute persistence, navigation and replay. No uncaught browser errors. Portfolio section/content components and scrolling/task-controller files were not edited by this enhancement.
