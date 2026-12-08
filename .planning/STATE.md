# STATE: `hivemind-portal-website`

- **Spec:** `.planning/SPEC.md` (`active`, revamped `2026-12-08` for `hmoc-steward-acp@0.7.1` and `hivemind-substrate` `0.2.0-beta.1` / `Epic E4.6 Rev 2.1`).
- **Architecture:** [ADR-001](architecture/ADR-001-precision-dark-control-plane-and-v071-alignment.md) (`Precision Dark Control Plane`, Next `16.5.1`, Zod `4.6.7`, Three.js `0.187.0` + 2D SVG fallback, `MediaCatalogModule`).
- **Position:** R2 revamp implementation in progress/converging across M1 (foundation/modules/media), M3 (UI/Three.js/Playwright E2E), and M4 (planning/workflow alignment).
- **Scope Guard:** `Official Docs`, `Storybook`, `Community Discord`, and `Engineering Blog` are explicitly framed as post-completion roadmap items with zero stub routes or dead links.
- **Deployment Gate:** Local Vercel-target verification (`next build` + `next start` + Playwright E2E) only; `git push` and `vercel --prod` remain explicitly owner-gated (`UAT_PENDING` until owner review).
