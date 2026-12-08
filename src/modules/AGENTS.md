# `src/modules/` — Domain Seams & Invariants

All domain logic, product metadata, bilingual copy, simulator payloads, and media manifests live behind 5 deep modules under `src/modules/`. UI components (`src/components/**`) and Next.js App Router pages (`src/app/**`) consume only these public exports and never duplicate domain facts.

## Module Boundaries

| Module | Public Entry (`index.ts`) | Internal Files | Invariants |
|---|---|---|---|
| `LocaleDictionaryModule` | `getPortalDictionary`, `verifyDictionaryParity`, `LocaleSchema`, `PortalDictionarySchema`, `SUPPORTED_LOCALES` | `schema.ts`, `en.json`, `vi.json` | Validates with Zod `4.6.7` (`z.strictObject`); maintains 100% recursive key and array-length parity between `en` and `vi`. |
| `EcosystemModule` | `PRODUCTS`, `HARNESSES`, `LINKS`, `ROADMAP_ITEMS`, `buildInstallPlan`, `getHarnessById` | — | Single owner of `hmoc-steward-acp@0.7.1`, `hivemind-substrate@0.2.0-beta.1` (`Epic E4.6 Rev 2.1`), the 5 active Harnesses, external URLs, and post-completion `ROADMAP_ITEMS`. |
| `CommandConsoleModule` | `interpretCommand`, `listPluginCommands`, `commandExamples`, `commandPrefill` | `answers.ts` | Simulates `0.7.1` CLI/TUI/`subagent` commands (`--check`, `--diagnostics`, `--project .`, `/acp-harnesses`, `/connect`, `/compact`, `harnesses.*`) and returns structured migration guidance for retired commands. |
| `TraceExplorerModule` | `getSessionTrajectory`, `formatComposerMention`, `getMcpToolSample` | — | Models Substrate `Epic E4.6` `1:Trajectory` turns, `Related Cross-Harness Activity`, Click-to-`@ Mention` `ComposerNote` payloads, `2:Map` graph nodes/edges, and 4-tool MCP sample responses. |
| `MediaCatalogModule` | `INFOGRAPHICS`, `SUBSTRATE_SCREENSHOTS`, `BRAND_MEDIA`, `ALL_MEDIA_ASSETS`, `getInfographicById`, `getSubstrateShotById` | — | Every asset path under `/media/**` must resolve to an existing file in `public/media/**` (enforced by `test/media-catalog.test.ts`). |

## Rules

- Modules may import only `zod` and sibling module seams (e.g., `command-console` imports `HarnessId` from `ecosystem` and `LocaleSchema` from `locale-dictionary`); never import React, Next.js, Three.js, or `src/components/**`.
- Keep every module file `< 1,000` LOC and test every new export through `test/*.test.ts`.
- Keep `test/banned-claims.test.ts` green across all `.ts`/`.tsx`/`.json`/`.css` files.
