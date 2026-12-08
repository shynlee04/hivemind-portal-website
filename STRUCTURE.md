# Structure: `hivemind-portal-website`

## Runtime & Module Architecture

`src/app/` holds Next.js `16.5.1` App Router multi-root shells (`(root)/` for `/` -> `/en` redirect and root 404, and `[locale]/` for statically generated `/[locale]`, `/[locale]/steward`, `/[locale]/substrate`, and localized 404). `src/modules/` owns all domain logic, Zod-validated copy, product metadata, simulators, and media manifests behind 5 deep module seams. `src/components/` owns pure UI presentation and client-side interactive views. `public/media/` holds verified static assets (`6` infographics, `7` Retina Desktop screenshots, `2` live OpenCode TUI captures, `1` OG portal card).

```text
src/
├── app/
│   ├── (root)/
│   │   ├── layout.tsx                   (18 LOC)  — root <html lang="en"> shell, fonts & metadataBase
│   │   ├── not-found.tsx                (5 LOC)   — root 404 boundary -> NotFoundContent
│   │   └── page.tsx                     (5 LOC)   — / -> /en redirect
│   ├── [locale]/
│   │   ├── layout.tsx                   (55 LOC)  — <html lang={locale}> shell, LocaleHtmlSync & Header/Footer
│   │   ├── metadata.ts                  (53 LOC)  — canonical alternates, OG & Twitter cards
│   │   ├── not-found.tsx                (5 LOC)   — localized 404 boundary -> NotFoundContent
│   │   ├── page.tsx                     (29 LOC)  — /[locale] home shell
│   │   ├── steward/page.tsx             (29 LOC)  — /[locale]/steward shell
│   │   └── substrate/page.tsx           (29 LOC)  — /[locale]/substrate shell
│   ├── fonts.ts                                 — Bricolage Grotesque, Plus Jakarta Sans & IBM Plex Mono + rootMetadata
│   └── globals.css                              — Architectural Daylight & Obsidian Instrument tokens & band primitives
├── components/
│   ├── copy-button.tsx                  (56 LOC)  — clipboard copy interaction
│   ├── locale-html-sync.tsx             (12 LOC)  — client document.documentElement.lang sync on navigation
│   ├── not-found-content.tsx            (52 LOC)  — shared bilingual 404 recovery UI
│   ├── media-lightbox.tsx               (80 LOC)  — accessible full-res media modal
│   ├── media-lightbox.module.css        (80 LOC)
│   ├── site-header.tsx                  (161 LOC) — top nav & locale toggle
│   ├── site-header.module.css           (159 LOC)
│   ├── site-footer.tsx                  (131 LOC) — ecosystem links, disclosures & planned roadmap
│   ├── site-footer.module.css           (127 LOC)
│   ├── home/
│   │   ├── compliance-section.tsx       (69 LOC)  — 0.6.x -> 0.7.1 + Dec 2026 Antigravity ToS ACP safety
│   │   ├── hero.tsx                     (102 LOC) — editorial hero + HeroTopology stage
│   │   ├── home-page.tsx                (35 LOC)  — home route composition
│   │   ├── home.module.css              (961 LOC)
│   │   ├── infographic-showcase.tsx     (104 LOC) — 6 x 0.7.1 architecture infographics + lightbox
│   │   ├── install-configurator.tsx     (143 LOC) — interactive Steward/Substrate install builder
│   │   ├── ledger.tsx                   (132 LOC) — release ledger, supporters & planned roadmap strip
│   │   ├── orchestration-explorer.tsx   (166 LOC) — 5-Harness + Cross-Provider Team Mode explorer
│   │   └── substrate-preview.tsx        (103 LOC) — live E4.6 3-tab preview + beta disclosure
│   ├── steward/
│   │   ├── closing.tsx                  (43 LOC)
│   │   ├── command-console.tsx          (154 LOC) — interactive CommandConsoleModule simulator
│   │   ├── config-section.tsx           (77 LOC)  — opencode.json & safe disable snippet
│   │   ├── harness-matrix.tsx           (72 LOC)  — 5-Harness resolution & baseline matrix
│   │   ├── hero.tsx                     (69 LOC)
│   │   ├── permission-mediator.tsx      (99 LOC)  — 48 anchors & exact-literal save visualizer
│   │   ├── steward-page.tsx             (26 LOC)
│   │   └── steward.module.css           (537 LOC)
│   ├── substrate/
│   │   ├── architecture-section.tsx     (69 LOC)  — ~/.hivemind/ & 8-Hall MemPalace overview
│   │   ├── closing.tsx                  (38 LOC)
│   │   ├── hero.tsx                     (74 LOC)
│   │   ├── mcp-explorer.tsx             (79 LOC)  — strict 4-tool MCP sample explorer
│   │   ├── screenshot-gallery.tsx       (81 LOC)  — 7 Retina E4.6 Desktop screenshots + lightbox
│   │   ├── substrate-page.tsx           (29 LOC)
│   │   ├── substrate.module.css         (690 LOC)
│   │   └── trace-explorer.tsx           (246 LOC) — 1:Trajectory, 2:Map & @ Mention ComposerNote simulator
│   └── visuals/
│       ├── hero-topology.tsx                    — Three.js 0.187.0 3-tier isometric ACP stack (WebGL pre-probe) + 2D CAD SVG fallback
│       └── hero-topology.module.css
└── modules/
    ├── AGENTS.md                        — module tier boundaries & invariants
    ├── GLOSSARY.md                      — module-level domain terms
    ├── command-console/
    │   ├── answers.ts                   (588 LOC) — EN/VI 0.7.1 command & migration payload tables
    │   └── index.ts                     (313 LOC) — CommandConsoleModule seam
    ├── ecosystem/
    │   └── index.ts                     (243 LOC) — PRODUCTS, HARNESSES, LINKS, ROADMAP_ITEMS, buildInstallPlan
    ├── locale-dictionary/
    │   ├── en.json                      (685 LOC) — English copy & alt text
    │   ├── vi.json                      (685 LOC) — Vietnamese copy & alt text
    │   ├── index.ts                     (122 LOC) — LocaleDictionaryModule seam & parity verifier
    │   └── schema.ts                    (445 LOC) — Zod 4.6.7 strict schema
    ├── media-catalog/
    │   └── index.ts                     (159 LOC) — MediaCatalogModule typed public/media/ manifest
    └── trace-explorer/
        └── index.ts                     (466 LOC) — TraceExplorerModule E4.6 trajectory & MCP samples
```

*(All active `.ts`/`.tsx`/`.css`/`.json` source files are under `1,000` LOC; `src/` + `test/` total `10,863` LOC at baseline check.)*

## Tests, E2E & Public Media

```text
test/
├── banned-claims.test.ts                (75 LOC)  — guards src/ code, styles & JSON from retired claims
├── command-console.test.ts              (132 LOC) — 0.7.1 CLI/TUI/subagent & 0.6.x migration tests
├── ecosystem.test.ts                    (248 LOC) — PRODUCTS, 5 HARNESSES & buildInstallPlan tests
├── edge-regressions.test.ts             (153 LOC) — WebGL pre-probe & multi-root <html lang> regression guards
├── locale-dictionary.test.ts            (76 LOC)  — Zod 4.6.7 & 100% EN/VI parity check
├── media-catalog.test.ts                (36 LOC)  — verifies every MediaCatalogModule asset exists on disk
└── trace-explorer.test.ts               (75 LOC)  — Trajectory, ComposerNote & 4-tool MCP sample tests

playwright.config.ts                     (39 LOC)  — E2E runner targeting next start (testDir: ./playwright)
playwright/
└── portal.spec.ts                       (493 LOC) — desktop/mobile E2E & reduced-motion browser verification

public/media/
├── brand/og-portal.png                  — 1200x630 Daylight & Obsidian OpenGraph launch card
├── infographics/01..06-*.png            — 6 x 1376x768 Steward 0.7.1 architecture blueprints
├── steward/tui-*.png                    — 2 x 2560x1440 live OpenCode V2 TUI captures
└── substrate/01..07-*.png               — 7 x 3248x1992 Substrate Epic E4.6 Rev 2.1 Desktop screenshots
```

## Planning, Workflow & Agent Guidance

- `.planning/`: `PROJECT.md`, `ROADMAP.md`, `SPEC.md`, `STATE.md`, `architecture/ADR-001-precision-dark-control-plane-and-v071-alignment.md`, and `architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md`.
- `.agents/`: `rules.json` and `skills.json` bridging workspace HQ rules and skills across `.git`.
- `docs/agents/`: `artifacts.md`, `domain.md`, `harness-and-agents.md`, `issue-tracker.md`, `triage-labels.md`.
- Root docs: `AGENTS.md`, `CODING_STANDARDS.md`, `GLOSSARY.md`, `README.md`, `STRUCTURE.md`, `.taste-skill/direction.json`.
