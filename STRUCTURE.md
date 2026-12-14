# Structure: `hivemind-portal-website`

## Runtime & Module Architecture

`src/app/` holds Next.js `16.5.1` App Router multi-root shells (`(root)/` for `/` -> `/en` redirect and root 404, and `[locale]/` for statically generated `/[locale]`, `/[locale]/steward`, `/[locale]/substrate`, and localized 404). `src/modules/` owns all domain logic, Zod-validated copy, product metadata, simulators, and media manifests behind 5 deep module seams. `src/components/` owns pure UI presentation and client-side interactive views following `ADR-002` (**Architectural Daylight & Obsidian Instrument**). `public/media/` holds 17 verified static assets (`6` `0.8.0` architecture infographics, `7` Retina Desktop Substrate screenshots, `2` live OpenCode V2 TUI captures + `1` Steward `0.8.0` RPC & Multi-Account Vault plate, and `1` OG portal launch card).

```text
src/
├── app/
│   ├── (root)/
│   │   ├── layout.tsx                              (18 LOC)  — root <html lang="en"> shell, fonts & metadataBase
│   │   ├── not-found.tsx                           (5 LOC)   — root 404 boundary -> NotFoundContent
│   │   └── page.tsx                                (5 LOC)   — / -> /en redirect
│   ├── [locale]/
│   │   ├── layout.tsx                              (55 LOC)  — <html lang={locale}> shell, LocaleHtmlSync & Header/Footer
│   │   ├── metadata.ts                             (53 LOC)  — canonical alternates, OG & Twitter cards
│   │   ├── not-found.tsx                           (5 LOC)   — localized 404 boundary -> NotFoundContent
│   │   ├── page.tsx                                (29 LOC)  — /[locale] home shell
│   │   ├── steward/page.tsx                        (29 LOC)  — /[locale]/steward shell
│   │   └── substrate/page.tsx                      (29 LOC)  — /[locale]/substrate shell
│   ├── fonts.ts                                    (57 LOC)  — Bricolage Grotesque, Plus Jakarta Sans & IBM Plex Mono + rootMetadata
│   └── globals.css                                 (359 LOC) — ADR-002 Architectural Daylight & Obsidian Instrument tokens & shared primitives (.band-head-row)
├── components/
│   ├── copy-button.tsx                             (56 LOC)  — clipboard copy interaction
│   ├── locale-html-sync.tsx                        (12 LOC)  — client document.documentElement.lang sync on navigation
│   ├── not-found-content.tsx                       (70 LOC)  — shared bilingual 404 recovery UI
│   ├── media-lightbox.tsx                          (89 LOC)  — accessible full-res media modal (focus trap & restoration)
│   ├── media-lightbox.module.css                   (88 LOC)
│   ├── site-header.tsx                             (166 LOC) — top nav, PRODUCTS-derived 0.8.0 badge & locale toggle
│   ├── site-header.module.css                      (187 LOC)
│   ├── site-footer.tsx                             (131 LOC) — ecosystem links, disclosures & planned roadmap
│   ├── site-footer.module.css                      (146 LOC)
│   ├── home/
│   │   ├── compliance-section.tsx                  (83 LOC)  — 0.6.x -> 0.8.0 diff + Antigravity ToS Section 6 & HOL 100/100 trust sheets
│   │   ├── hero.tsx                                (98 LOC)  — editorial hero + HeroTopology stage
│   │   ├── home-hero-orchestration.module.css      (457 LOC) — hero & 4-cell orchestration explorer styles
│   │   ├── home-install-ledger.module.css          (419 LOC) — install configurator, ledger, supporters & horizon styles
│   │   ├── home-media-compliance.module.css        (351 LOC) — substrate preview, compliance/HOL trust & infographics styles
│   │   ├── home-page.tsx                           (35 LOC)  — home route composition
│   │   ├── infographic-showcase.tsx                (100 LOC) — 6 x 0.8.0 architecture infographics + lightbox
│   │   ├── install-configurator.tsx                (139 LOC) — interactive Steward 0.8.0 / Substrate install builder
│   │   ├── ledger.tsx                              (124 LOC) — release ledger, supporters & planned roadmap strip
│   │   ├── orchestration-explorer.tsx              (175 LOC) — 5-Harness (with isolation layout) + Cross-Provider Team Mode explorer
│   │   └── substrate-preview.tsx                   (94 LOC)  — live E4.6 3-tab preview + beta disclosure
│   ├── steward/
│   │   ├── closing.tsx                             (41 LOC)
│   │   ├── command-console.tsx                     (183 LOC) — interactive 0.8.0 CommandConsoleModule simulator
│   │   ├── config-section.tsx                      (92 LOC)  — opencode.json (same-provider-auto), safe disable & fail-closed credential guard
│   │   ├── harness-matrix.tsx                      (76 LOC)  — 5-Harness 0.8.0 resolution, isolation vault & baseline matrix
│   │   ├── hero.tsx                                (104 LOC) — 0.8.0 hero with 4 localized metrics (5, 3, 61, 100/100) & TUI capture
│   │   ├── permission-mediator.tsx                 (114 LOC) — 61 anchors, 13 home exact tails, HOL 100/100 & localized probe readout
│   │   ├── steward-page.tsx                        (28 LOC)  — steward route composition (alternating ADR-002 cadence)
│   │   ├── steward-showcase.tsx                    (146 LOC) — interactive 0.8.0 RPC/Vaults/SSE workbench + plate lightbox
│   │   ├── steward-showcase.module.css             (166 LOC)
│   │   └── steward.module.css                      (868 LOC)
│   ├── substrate/
│   │   ├── architecture-section.tsx                (52 LOC)  — ~/.hivemind/ & 8-Hall MemPalace overview
│   │   ├── closing.tsx                             (34 LOC)
│   │   ├── hero.tsx                                (105 LOC)
│   │   ├── mcp-explorer.tsx                        (76 LOC)  — strict 4-tool MCP sample explorer
│   │   ├── screenshot-gallery.tsx                  (78 LOC)  — 7 Retina E4.6 Desktop screenshots + lightbox
│   │   ├── substrate-page.tsx                      (29 LOC)
│   │   ├── substrate.module.css                    (894 LOC)
│   │   └── trace-explorer.tsx                      (241 LOC) — 1:Trajectory, 2:Map & @ Mention ComposerNote simulator
│   └── visuals/
│       ├── hero-topology.tsx                       (883 LOC) — Three.js 0.187.0 3-tier isometric ACP stack (WebGL pre-probe) + 2D CAD SVG fallback
│       └── hero-topology.module.css                (157 LOC)
└── modules/
    ├── AGENTS.md                                   — module tier boundaries & invariants
    ├── GLOSSARY.md                                 — module-level domain terms
    ├── command-console/
    │   ├── answers.ts                              (654 LOC) — EN/VI 0.8.0 command & 0.6.x/0.7.x migration payload tables
    │   └── index.ts                                (312 LOC) — CommandConsoleModule seam
    ├── ecosystem/
    │   └── index.ts                                (259 LOC) — PRODUCTS (0.8.0 / Substrate), 5 HARNESSES + isolationLayout, LINKS, ROADMAP_ITEMS, buildInstallPlan
    ├── locale-dictionary/
    │   ├── en.json                                 (780 LOC) — English copy & alt text
    │   ├── vi.json                                 (780 LOC) — Vietnamese copy & alt text
    │   ├── index.ts                                (126 LOC) — LocaleDictionaryModule seam & parity verifier
    │   └── schema.ts                               (503 LOC) — Zod 4.6.7 strict schema
    ├── media-catalog/
    │   └── index.ts                                (196 LOC) — MediaCatalogModule typed 17-asset public/media/ manifest
    └── trace-explorer/
        └── index.ts                                (466 LOC) — TraceExplorerModule E4.6 trajectory & MCP samples
```

*(Every active `.ts`/`.tsx`/`.css`/`.json` source file is strictly under `1,000` LOC — max `894` LOC in `substrate.module.css`; `src/` + `test/` + `playwright/` total `13,775` LOC.)*

## Tests, E2E & Public Media

```text
test/
├── banned-claims.test.ts                           (95 LOC)  — guards src/ code, styles & JSON from retired 0.6.x/0.7.x & fabricated claims
├── command-console.test.ts                         (189 LOC) — 0.8.0 CLI/TUI/subagent & 0.6.x/0.7.x migration tests
├── ecosystem.test.ts                               (292 LOC) — PRODUCTS, 5 HARNESSES + isolation layouts & buildInstallPlan tests
├── edge-regressions.test.ts                        (153 LOC) — WebGL pre-probe & multi-root <html lang> regression guards
├── locale-dictionary.test.ts                       (99 LOC)  — Zod 4.6.7 & 100% EN/VI parity check (including stewardShots & showcase tabs)
├── media-catalog.test.ts                           (48 LOC)  — verifies all 17 MediaCatalogModule assets exist on disk (> 1024 bytes)
└── trace-explorer.test.ts                          (100 LOC) — Trajectory, ComposerNote, 4-tool MCP & 0.8.0 narrative alignment tests

playwright.config.ts                                (39 LOC)  — E2E runner targeting next start (testDir: ./playwright)
playwright/
└── portal.spec.ts                                  (692 LOC) — 25 desktop/mobile E2E & reduced-motion browser checks (shots -> test-results/portal-0.8.0-shots/)

public/media/
├── brand/og-portal.png                             — 1200x630 Daylight & Obsidian 0.8.0 OpenGraph launch card
├── infographics/01..06-*.png                       — 6 x 1376x768 Steward 0.8.0 architectural studio plates
├── steward/080-rpc-and-multi-account-vault.png     — 1376x768 Steward 0.8.0 @opencode/plugin/rpc & 0o700 Vault Isolation plate
├── steward/tui-*.png                               — 2 x 2560x1440 live OpenCode V2 TUI captures
└── substrate/01..07-*.png                          — 7 x 3248x1992 Substrate Epic E4.6 Rev 2.1 Desktop screenshots
```

## Planning, Workflow & Agent Guidance

- `.planning/`: `PROJECT.md`, `ROADMAP.md`, `SPEC.md`, `STATE.md`, `PLAN-0.8.0.md`, `architecture/ADR-001-precision-dark-control-plane-and-v071-alignment.md` (superseded), and `architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md` (active).
- `.agents/`: `rules.json` and `skills.json` bridging workspace HQ rules and skills across `.git`.
- `docs/agents/`: `artifacts.md`, `domain.md`, `harness-and-agents.md`, `issue-tracker.md`, `triage-labels.md`.
- Root docs: `AGENTS.md`, `CODING_STANDARDS.md`, `GLOSSARY.md`, `README.md`, `STRUCTURE.md`, `.taste-skill/direction.json` (v3).
