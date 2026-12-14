# `src/modules/` — Domain Seams & Invariants

All domain logic, product metadata, bilingual copy, simulator payloads, and media manifests live behind 5 deep modules under `src/modules/`. UI components (`src/components/**`) and Next.js App Router pages (`src/app/**`) consume only these public exports and never duplicate domain facts.

## Module Boundaries

| Module | Public Entry (`index.ts`) | Internal Files | Invariants |
|---|---|---|---|
| `LocaleDictionaryModule` | `getPortalDictionary`, `verifyDictionaryParity`, `LocaleSchema`, `PortalDictionarySchema`, `StewardShotIdSchema`, `SUPPORTED_LOCALES` | `schema.ts`, `en.json`, `vi.json` | Validate both locales with Zod `4.6.7` (`z.strictObject`). Keep recursive keys and array lengths identical, including `steward.showcase` and media captions. |
| `EcosystemModule` | `PRODUCTS`, `HARNESSES`, `LINKS`, `ROADMAP_ITEMS`, `buildInstallPlan`, `getHarnessById` | None | Owns `hmoc-steward-acp@0.8.0`, harness baselines, vault layouts and external URLs. Distinguish published `hivemind-substrate@0.2.0-beta.1` from the `Epic E4.6 Rev 2.1` preview. Keep `ROADMAP_ITEMS` planned, without stub routes. |
| `CommandConsoleModule` | `interpretCommand`, `listPluginCommands`, `commandExamples`, `commandPrefill` | `answers.ts` | Simulate Steward `0.8.0` CLI, TUI and `subagent` commands. Return migration guidance for retired `0.6.x` and `0.7.x` commands instead of simulating success. |
| `TraceExplorerModule` | `getSessionTrajectory`, `formatComposerMention`, `getMcpToolSample` | — | Models Substrate `Epic E4.6` `1:Trajectory` turns, `Related Cross-Harness Activity`, Click-to-`@ Mention` `ComposerNote` payloads, `2:Map` graph nodes/edges, and 4-tool MCP sample responses. |
| `MediaCatalogModule` | `INFOGRAPHICS`, `STEWARD_SCREENSHOTS`, `SUBSTRATE_SCREENSHOTS`, `BRAND_MEDIA`, `ALL_MEDIA_ASSETS`, `getInfographicById`, `getStewardShotById`, `getSubstrateShotById` | None | Verify all 17 paths under `public/media/` with `test/media-catalog.test.ts`. Keep both TUI captures and the `v080-rpc-vault` plate in the Steward set. |

## Release checks

- Match both dictionaries and console answers to `PRODUCTS.steward` and `HARNESSES`. Use OpenCode V2 baseline `2.5.1`, 3 runtime dependencies and the [five vault layouts](GLOSSARY.md#harness-baselines-and-vault-layouts) for `devin 3000.16.16`, `agy 1.5.30`, `claude-acp 0.117.1`, `cursor 2026.12.10` / Grok Build and `github-copilot-acp 1.0.125 / 1.580.1`.
- Name `createStewardAcpPlugin` as the server factory. Describe `@opencode/plugin/rpc` as `ACP-V2-47` capability-gated TUI/GUI parity. Do not advertise unsupported actions or input beyond the text-only boundary.
- Keep per-account vault directories at `0o700` and files at `0o600` in examples. Describe `"same-provider-auto"` as a loopback SSE MCP bridge option.
- Keep 61 `PROTECTED_PERMISSION_ANCHORS` distinct from 13 `PROTECTED_HOME_EXACT_TAILS`. Attribute `100/100` (0 findings) to HOL AI Plugin Scanner.
- Follow [ADR-002](../../.planning/architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md), Architectural Daylight & Obsidian Instrument, for media and copy. Keep typography (`Bricolage Grotesque`, `Plus Jakarta Sans`, `IBM Plex Mono`) in the presentation layer.

## Rules

- Modules may import only `zod` and sibling module seams (e.g., `command-console` imports `HarnessId` from `ecosystem` and `LocaleSchema` from `locale-dictionary`); never import React, Next.js, Three.js, or `src/components/**`.
- Keep every module file `< 1,000` LOC and test every new export through `test/*.test.ts`.
- Keep `test/banned-claims.test.ts` green across all `.ts`/`.tsx`/`.json`/`.css` files.
