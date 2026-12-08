# STATE: `hivemind-portal-website`

- **Spec:** `.planning/SPEC.md` (`active`, aligned for `hmoc-steward-acp@0.7.1` and `hivemind-substrate` `0.2.0-beta.1` / `Epic E4.6 Rev 2.1`).
- **Architecture:** [ADR-002](architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md) (`Architectural Daylight & Obsidian Instrument` superseding the rejected `ADR-001` dark SaaS visual direction; retains Next `16.5.1`, React `19.3.1`, Zod `4.6.7`, Three.js `0.187.0` isometric ACP stack + CAD SVG fallback, and `MediaCatalogModule`).
- **Position:** Full visual and copy overhaul complete (`ENGINEERING_VERIFIED`, `UAT_PENDING` for owner visual review). All unit (`31/31`), typecheck, lint, static production build (`9/9`), and Playwright E2E (`24/24` desktop + mobile + reduced-motion) gates pass.
- **Scope Guard:** `Official Docs`, `Storybook`, `Community Discord`, and `Engineering Blog` remain scoped as post-launch horizon items with zero stub routes or dead links.
- **Deployment Gate:** Local Vercel-target verification only; `git push` and `vercel --prod` remain explicitly owner-gated.
