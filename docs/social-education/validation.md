# Social, education and loader update

Removed the entire redundant hero-bottom strip; the two large CV actions remain. Replaced the quote star with a code mark. Education uses the same supplied three records in readable qualification/institution/date cards with source-based ongoing/completed labels; the same eight tools are grouped by frontend, APIs/data and quality/delivery. No qualifications or skill ratings were invented.

Contact links use the seven URLs supplied directly by the user, including the new LinkedIn URL; email, WhatsApp, GitHub and location remain, for eleven entries total. Icons are locally served. Eight platform SVGs were obtained from the Simple Icons project (https://github.com/simple-icons/simple-icons); LinkedIn, email, location, education and code glyphs are inline SVG. Link destinations were inserted as supplied, not represented as independently authenticated social accounts. The CV PDF itself was not regenerated for this website-contact change.

SWARM_INTRO now lasts 1000ms, independent of speed, with all agents following a full circle around a loading label before any construction task executes. Existing preparation, Skip, sound, scroll lock and reduced-motion behavior remain. Browser-observed phase duration was about 970ms (DOM observer timing), with zero completed tasks during the orbit.

Checks: Vitest thirteen tests pass; TypeScript/Vite build passes. Browser checks at 1440x900,1345x998,802x998,390x844,375x667 confirm removal of the bottom strip, two retained large CV buttons, three education cards, code mark, eleven icon contact entries, all supplied social hrefs and no horizontal overflow. Screenshots saved here. Full-tour regression checks return/docking/live transition after the added construction tasks.
