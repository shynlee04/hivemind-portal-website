# Domain context (`hivemind-portal-website`)

This repository uses a two-level glossary:

- [`GLOSSARY.md`](../../GLOSSARY.md) — Shared Kernel product and visual vocabulary (`Hivemind`, `Steward`, `Substrate`, `Harness-as-Model`, `Provider RPC`, `Per-account vault`, `ForeignPermissionMediator`, `Architectural Daylight & Obsidian Instrument`, `HeroTopology`, `StewardV080Showcase`, `ROADMAP_ITEMS`).
- [`src/modules/GLOSSARY.md`](../../src/modules/GLOSSARY.md) — Module-level boundary types and contracts (`PortalDictionary`, `PRODUCTS.steward`, `HarnessSpec`, `InstallStep`, `CommandAnswer`, `SessionTrajectoryPackage`, `MediaAsset`, `StewardShotId`).

## Domain & Grounding Rules

1. **Single source of domain truth:** Product facts originate in the plugin repos and `.planning/SPEC.md` — never fabricate model IDs, metrics, testimonials, or live capabilities:
   - **Steward (`hmoc-steward-acp@0.8.0`):** OpenCode V2 baseline `2.5.1` (`>=2.1.4 <3`), `3` runtime deps, `@opencode/plugin/rpc` (`19` methods + `providers.changed`), server factory `createStewardAcpPlugin`, `ACP-V2-47` capability-gated TUI/GUI parity, `61` `PROTECTED_PERMISSION_ANCHORS` + `13` `PROTECTED_HOME_EXACT_TAILS`, `0o700`/`0o600` per-account vaults (`xdg-all`, `agy-dual`, `claude-config-dir`, `cursor-grok-xdg`, `copilot-home-xdg`), `"same-provider-auto"` loopback SSE MCP bridge, HOL AI Plugin Scanner `100/100` (`0` findings), text-only input boundary, read-only GitHub mirror `github.com/shynlee04/hmoc-steward-acp`, and 5-harness pins (`devin 3000.16.16`, `agy 1.5.30`, `claude-acp 0.117.1`, `cursor 2026.12.10` / Grok Build, `github-copilot-acp 1.0.125 / 1.580.1`).
   - **Substrate (`hivemind-substrate`):** `0.2.0-beta.1` published on npm + `Epic E4.6 Rev 2.1` live preview (structurally preserved).
2. **One module seam per domain concern:** Copy lives exclusively in `LocaleDictionaryModule`, product/harness/link/install metadata in `EcosystemModule`, CLI/TUI simulator state in `CommandConsoleModule`, Substrate trajectory/MCP samples in `TraceExplorerModule`, and static media entries (including `public/media/steward/080-rpc-and-multi-account-vault.png` for `StewardV080Showcase`) in `MediaCatalogModule`.
3. **100% bilingual parity:** Every key and array length in `src/modules/locale-dictionary/en.json` and `vi.json` must match identically and validate against `PortalDictionarySchema` (Zod `4.6.7`).
4. **Live `ADR-002` visual contract:** All UI and media follow **Architectural Daylight & Obsidian Instrument** (`#F5F6F8`, `#FFFFFF`, `#0A0D14`, `#2341E6`, `#0B0E14`, `#0E8259`, `#C93629`; `Bricolage Grotesque`, `Plus Jakarta Sans`, `IBM Plex Mono`; zero violet/purple).
5. **Explicit roadmap & release boundaries:** `Official Docs`, `Storybook`, `Community Discord`, and `Engineering Blog` remain `status: "planned"` under `ROADMAP_ITEMS` with zero stub pages or dead links; `git push` and `vercel --prod` remain explicitly owner-gated.
