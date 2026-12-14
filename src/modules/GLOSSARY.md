# `src/modules/` Glossary

Use the [portal glossary](../../GLOSSARY.md) for user-facing terms. The types below describe the data that the portal renders, not a running Steward or Substrate instance.

- **`PortalDictionary` (`locale-dictionary/schema.ts`):** Zod `4.6.7` validates matching `en` and `vi` copy. The `steward.showcase` tabs cover `rpc` (`@opencode/plugin/rpc` and `ACP-V2-47` capability-gated TUI/GUI parity), `isolation` (per-account vaults) and `bridge` (the `"same-provider-auto"` loopback SSE MCP bridge option, telemetry and text-only input).
- **`PRODUCTS.steward` (`ecosystem/index.ts`):** `hmoc-steward-acp@0.8.0` targets OpenCode V2 baseline `2.5.1` with 3 runtime dependencies and server factory `createStewardAcpPlugin`. `protectedAnchors` counts 61 `PROTECTED_PERMISSION_ANCHORS` and `homeExactTails` counts 13 `PROTECTED_HOME_EXACT_TAILS`. `holScanScore` records the HOL AI Plugin Scanner score of `100/100` (0 findings).
- **`HarnessSpec` (`ecosystem/index.ts`):** One `HARNESSES` entry binds `id`, `name`, `providerId`, `delegateAgent` and `configAliases` to `isolationLayout`, `resolutionOrder`, `baseline`, `vendorSignIn` and `sampleRef`.
- **`InstallStep` (`ecosystem/index.ts`):** Ordered CLI (`shell`), `opencode.json` (`json`), or TUI (`tui`) step emitted deterministically by `buildInstallPlan(plugins, scope)`.
- **`RoadmapItemId` (`ecosystem/index.ts`):** Each `ROADMAP_ITEMS` entry has one of `"docs" | "storybook" | "discord" | "blog"` and `status: "planned"`.
- **`CommandAnswer` (`command-console/index.ts`):** Discriminated union of simulated `0.8.0` responses (`cli-check`, `cli-diagnostics`, `cli-project`, `tui-harnesses`, `tui-connect`, `tui-compact`, `subagent`, `config-snippet`, `env-bypass`, `safe-disable`, `retired-migration`, `unknown`).
- **`SessionTrajectoryPackage` (`trace-explorer/index.ts`):** Turns, related activity, map nodes and edges, and four MCP samples model the Substrate `Epic E4.6 Rev 2.1` preview. `PRODUCTS.substrate` identifies the published package as `hivemind-substrate@0.2.0-beta.1`.
- **`ComposerMentionResult` (`trace-explorer/index.ts`):** `formatComposerMention(itemId, locale)` returns a `ComposerNote` chip (`chipLabel`, `meta`, `text`) for a matching turn or activity, or `{ found: false, itemId }`.
- **`MediaAsset` (`media-catalog/index.ts`):** Each of the 17 `ALL_MEDIA_ASSETS` entries has an `id`, `path`, `width`, `height` and `aspectRatio` for a file under `public/media/`. `StewardShotId` selects `tui-picker`, `tui-delegation` or `v080-rpc-vault` via `getStewardShotById`.
- **Presentation boundary:** [ADR-002](../../.planning/architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md), Architectural Daylight & Obsidian Instrument, governs the media and typography. `src/app/fonts.ts` owns `Bricolage Grotesque`, `Plus Jakarta Sans` and `IBM Plex Mono`, not the dictionaries.

## Harness baselines and vault layouts

`HARNESSES` pairs each provider with its `baseline` and `isolationLayout`. Each account uses `0o700` directories and `0o600` files.

| Provider ID | Baseline | Vault layout |
|---|---|---|
| `devin` | `3000.16.16` | `xdg-all` |
| `antigravity` | `agy 1.5.30` | `agy-dual` |
| `claude-acp` | `0.117.1` | `claude-config-dir` |
| `cursor` | `2026.12.10 / Grok Build` | `cursor-grok-xdg` |
| `github-copilot-acp` | `1.0.125 / 1.580.1` | `copilot-home-xdg` |
