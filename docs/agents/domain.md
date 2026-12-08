# Domain context (`hivemind-portal-website`)

This repository uses a two-level glossary:

- [`GLOSSARY.md`](../../GLOSSARY.md) — Shared Kernel product and visual vocabulary (`Hivemind`, `Steward`, `Substrate`, `Harness-as-Model`, `ForeignPermissionMediator`, `Precision Dark Control Plane`, `HeroTopology`, `ROADMAP_ITEMS`).
- [`src/modules/GLOSSARY.md`](../../src/modules/GLOSSARY.md) — Module-level boundary types and contracts (`PortalDictionary`, `HarnessSpec`, `InstallStep`, `CommandAnswer`, `SessionTrajectoryPackage`, `MediaAsset`).

## Domain & Grounding Rules

1. **Single source of domain truth:** Product facts (`hmoc-steward-acp@0.7.1`, `hivemind-substrate` `0.2.0-beta.1` + `Epic E4.6 Rev 2.1`) originate in the plugin repos and `.planning/SPEC.md` — never fabricate model IDs, metrics, testimonials, or live capabilities.
2. **One module seam per domain concern:** Copy lives exclusively in `LocaleDictionaryModule`, product/harness/link/install metadata in `EcosystemModule`, CLI/TUI simulator state in `CommandConsoleModule`, Substrate trajectory/MCP samples in `TraceExplorerModule`, and static media entries in `MediaCatalogModule`.
3. **100% bilingual parity:** Every key and array length in `src/modules/locale-dictionary/en.json` and `vi.json` must match identically and validate against `PortalDictionarySchema` (Zod `4.6.7`).
4. **Explicit roadmap boundary:** `Official Docs`, `Storybook`, `Community Discord`, and `Engineering Blog` remain `status: "planned"` under `ROADMAP_ITEMS` with zero stub pages or dead links.
