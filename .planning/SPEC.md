# SPEC: Hivemind Portal (`hivemind-portal-website`)

> **Status:** `active` · Amended `2026-12-14` (`ADR-002` Architectural Daylight & Obsidian Instrument · `hmoc-steward-acp@0.8.0` & `Epic E4.6 Rev 2.1`)

## 1. Purpose & Grounded Sources

Public, bilingual (`en` / `vi`) Vercel-ready showcase for the Hivemind OpenCode V2 ecosystem (`https://hivemind-portal.vercel.app`):

| Product | npm Package | Advertised Status | Source of Truth |
|---|---|---|---|
| **Steward** | `hmoc-steward-acp` | `0.8.0` (`latest` on npm; OpenCode V2 baseline `2.5.1`, host range `>=2.1.4 <3`; `3` runtime deps; MIT full source; read-only GitHub mirror `github.com/shynlee04/hmoc-steward-acp`; HOL AI Plugin Scanner `100/100`, `0` findings) | `hivemind-steward-oc-devin-dev` (`STATE.md`, `src/core/`, `src/harnesses/`, `bin/hmoc-steward-acp.mjs`, `v0.8.0` / `ea5ccdf9`) |
| **Substrate** | `hivemind-substrate` | `0.2.0-beta.1` (`beta` on npm) + `Epic E4.6 Rev 2.1` live preview (`ENGINEERING_VERIFIED`, `UAT_PENDING`) | `hivemind-substrate` (read-only ref, `HEAD 7fd165b` / `29ab131`) + `media/hivemind-substrate-new-revamp-screenshots/` |

Every version, CLI flag, Harness ID, dependency count, capability, and screenshot caption must trace directly to verified repository artifacts. No invented metrics, user counts, testimonials, or unshipped feature links.

## 2. Routes & Metadata

- `/` redirects to `/en`.
- Statically generated bilingual routes: `/en`, `/vi`, `/en/steward`, `/vi/steward`, `/en/substrate`, `/vi/substrate` under multi-root `src/app/(root)/` and `src/app/[locale]/` (`<html lang>` SSR + `LocaleHtmlSync`); unknown locales return `404` (`src/app/(root)/not-found.tsx`, `src/app/[locale]/not-found.tsx`).
- `src/app/[locale]/metadata.ts` sets `metadataBase: new URL("https://hivemind-portal.vercel.app")`, canonical & `en`/`vi` `alternates`, OpenGraph (`1200x630` `/media/brand/og-portal.png`), and `summary_large_image` Twitter card.

## 3. Requirements

- **HP-01 Home (`/[locale]`):** Editorial hero with live copyable `opencode plugin add hmoc-steward-acp@0.8.0` (version sourced from `EcosystemModule`), `Watch live walkthrough` (`https://youtu.be/Vl18dpi6tLc`), read-only GitHub mirror link (`https://github.com/shynlee04/hmoc-steward-acp`), and `HeroTopology` (client-only Three.js `0.187.0` 3-Tier Isometric ACP Architecture Stack with chamfered slabs, orthogonal buses, animated optical pulses, `IntersectionObserver` pause, `dpr <= 2`, unmount cleanup, WebGL pre-probe, and interactive 2D CAD SVG fallback under `prefers-reduced-motion: reduce` or missing WebGL).
- **HP-02 Architecture, Compliance & Media Showcases:**
  - `ComplianceSection`: `0.6.x` hosted facades -> `0.8.0` Harness-as-Model evolution (`11 -> 3` runtime deps, `@opencode/plugin/rpc`, `createStewardAcpPlugin`, `61` protected anchors, `0o700`/`0o600` per-account vaults, MIT read-only mirror), **HOL AI Plugin Scanner `100/100` (`0` findings)** trust callout, and Dec 2026 Google Antigravity ToS Section 6 ACP safety vs OAuth shims.
  - `OrchestrationExplorer`: interactive switcher across the 5 active Harnesses (`devin 3000.16.16`, `agy 1.5.30`, `claude-acp 0.117.1`, `cursor 2026.12.10` / Grok Build, `github-copilot-acp 1.0.125 / 1.580.1`) with localized spec labels including per-account vault `isolationLayout` (`xdg-all`, `agy-dual`, `claude-config-dir`, `cursor-grok-xdg`, `copilot-home-xdg`), Cross-Provider Team Mode (`antigravity/gemini-4-neon#xhigh` -> `.opencode/agents/executor.md` + `judge.md` + parallel `image-generator` subagents), and the hardened `"same-provider-auto"` loopback SSE MCP bridge.
  - `InfographicShowcase`: tab switcher and full-resolution lightbox (`MediaLightbox`) for the 6 refreshed `0.8.0` light-ground studio-paper infographics (`public/media/infographics/01..06-*.png`).
  - `SubstratePreview`: interactive preview of `1:Trajectory`, `2:Map`, `3:Setup`, and Multi-Project Control Center (`public/media/substrate/01..07-*.png`) with explicit `0.2.0-beta.1` npm vs live `Epic E4.6 Rev 2.1` disclosure.
- **HP-03 Install Configurator (`#install`):** SSR-safe default (`both` + `global`), toggles (`steward | substrate | both` × `global | project`), and copyable steps from `EcosystemModule.buildInstallPlan` emitting `opencode plugin add hmoc-steward-acp@0.8.0`, `npx hmoc-steward-acp --check` (OpenCode `2.5.1` + 5 CLIs), and `/acp-harnesses`.
- **HP-04 Ecosystem Ledger & Post-Completion Roadmap Guard:** Release ledger (Steward `hmoc-steward-acp@0.8.0`, OpenCode V2 `2.5.1`, MIT read-only mirror `github.com/shynlee04/hmoc-steward-acp`, `3` runtime deps, `@opencode/plugin/rpc`, `0o700`/`0o600` per-account vaults, text-only boundary, `61` `PROTECTED_PERMISSION_ANCHORS` + `13` `PROTECTED_HOME_EXACT_TAILS`, HOL `100/100` / `0` findings; Substrate `0.2.0-beta.1` / `Epic E4.6 Rev 2.1`), supporter links (Ko-fi, Buy Me a Coffee, disclosed Z.AI & Freebuff referrals with explicit disclosure that Freebuff is purged/quarantined outside Steward's 5 Harnesses), and a **Planned Next** roadmap strip (`ROADMAP_ITEMS`: `Official Docs`, `Storybook`, `Community Discord`, `Engineering Blog`) with zero broken stubs.
- **ST-01 Steward (`/[locale]/steward`):**
  - Alternating `ADR-002` ground cadence (`canvas -> sheet -> canvas -> sheet -> instrument -> sheet -> canvas`).
  - `StewardHero`: `0.8.0` hero paired with real TUI capture (`tui-model-picker-5-harnesses.png`) and 4 localized data-driven metrics (`5` Harnesses, `3` runtime deps, `61` protected anchors, `100/100` HOL score).
  - `StewardV080Showcase`: interactive 3-tab showcase (`rpc`, `isolation`, `bridge`) framed on pure white `band-sheet` with `MediaLightbox`-enabled plate `public/media/steward/080-rpc-and-multi-account-vault.png` (`1376x768`, `v080-rpc-vault`), detailing official `@opencode/plugin/rpc` (`STEWARD_PROVIDER_RPC`, 19 methods + `providers.changed`), server factory `createStewardAcpPlugin`, `ACP-V2-47` capability-gated TUI/GUI parity (`/acp-harnesses` and Desktop `Settings > ACP Harnesses`, unwired `[n]`, `[U]`, `[f]` gated `false` in production), `0o700`/`0o600` per-account vaults (`<opencode-data>/hivemind-steward-oc-devin/accounts/<harness>/<account>`, `WorkspaceEnginePool`, `AccountPartitionedMap`, `stripIsolatedAccountEnv`), hardened loopback SSE MCP bridge (`127.0.0.1`, 256-bit Bearer `timingSafeEqual`, `1 MiB` / `15s` body limits, `15s` SSE keepalive + `Esc` abort, `"same-provider-auto"` mode, depth cap `2`), native `LanguageModelV3Usage` telemetry + `UsageBoundTracker`, `-32000` quota-vs-auth separation, and strict text-only input boundary (`ADVERTISED_INPUT_MODALITIES = ["text"]`).
  - `HarnessMatrix`: 5-Harness live matrix with `isolationLayout` badges and verified `0.8.0` pins (`devin 3000.16.16` / `xdg-all`, `agy 1.5.30` / `agy-dual`, `claude-acp 0.117.1` / `claude-config-dir`, `cursor 2026.12.10` / Grok Build / `cursor-grok-xdg`, `github-copilot-acp 1.0.125 / 1.580.1` / `copilot-home-xdg` with `nd-delegate` `Auto / Account default`).
  - `ForeignPermissionMediator`: `61` `PROTECTED_PERMISSION_ANCHORS` + `13` `PROTECTED_HOME_EXACT_TAILS`, exact-literal shell approvals + granular `[d]` deny store, scoped `${origin}/*` webfetch rules, strict `realpath` containment (`40`-hop, `16 MiB` cap, zero lexical fallback), `stripIsolatedAccountEnv` + fail-closed credential keys, and HOL `100/100` (`0` findings).
  - `CommandConsoleModule` & `StewardConfig`: `0.8.0` interactive console (`--check`, `--diagnostics --json`, `--project .`, `/acp-harnesses`, `/connect`, `/compact`, `subagent`, `harnesses.*` with `"same-provider-auto"`, plus `retired-migration` guidance for deprecated `0.6.x` slash facades and `0.7.x` breaking changes), `opencode.json` snippet with `"bridge": "same-provider-auto"`, Fail-Closed Credential Guard callout, `HMOC_STEWARD_STARTUP_DISCOVERY=off`, safe disable (`-hivemind-steward-oc-devin`), and read-only GitHub mirror closing strip.
- **SU-01 Substrate (`/[locale]/substrate`):** `~/.hivemind/` out-of-repo control plane (`control-plane.sqlite` `user_version = 4`, `vectors.sqlite` 8-Hall `384`-dim `int8` MemPalace), strict 4-tool MCP explorer (`hivemind_orient`, `hivemind_search`, `hivemind_traverse`, `hivemind_record`), interactive `TraceExplorerModule` (`1:Trajectory` turns, `Related Cross-Harness Activity`, Click-to-`@ Mention` `ComposerNote` simulator, `2:Map` graph), full 7-screenshot gallery (`public/media/substrate/`), and `{ readonly: true }` external DB guarantees (`hivemind-substrate@0.2.0-beta.1` + `Epic E4.6 Rev 2.1`).
- **I18N-01:** Zod `4.6.7`-validated `LocaleDictionaryModule` (`en.json` and `vi.json`) with 100% recursive key and array-length parity (`verifyDictionaryParity()`) and `StewardShotIdSchema` coverage (`tui-picker`, `tui-delegation`, `v080-rpc-vault`).
- **CL-01 & MED-01:** `test/banned-claims.test.ts` guards `src/` code/styles/JSON against retired `0.6.x`, stale `0.7.x`, or fabricated claims; `test/media-catalog.test.ts` proves all 17 `MediaCatalogModule` entries resolve on disk under `public/media/`.

## 4. Art Direction (`ADR-002` Architectural Daylight & Obsidian Instrument)

Config recorded in `.taste-skill/direction.json` (`v3`, `direction: "architectural-daylight-obsidian-instrument"`):
- Palette: `--canvas: #F5F6F8`, `--sheet: #FFFFFF`, `--ink: #0A0D14`, `--cobalt: #2341E6`, `--instrument: #0B0E14`, `--signal-ok: #0E8259`, `--signal-warn: #C93629` (**zero violet/purple**, lavender, neon gradients, glow blobs, split-color headlines, or monospace eyebrows).
- Typography (`src/app/fonts.ts`, `latin` + `vietnamese`): `Bricolage Grotesque` (`500, 600, 700, 800`, sculptural single-ink display headlines), `Plus Jakarta Sans` (`400, 500, 600, 700`, body and UI controls), and `IBM Plex Mono` (`400, 500, 600`, strictly for code, commands, and terminal frames).
- Band cadence & modular CSS: Alternate daylight `#F5F6F8` canvas and pure white `#FFFFFF` technical sheets, reserving matte obsidian `#0B0E14` for real product captures, interactive consoles, and the colophon footer. Keep every `.ts`, `.tsx`, `.css`, and `.json` source file `< 1,000` LOC.

## 5. Verification Gate

1. `bun install` (clean lockfile, Next `16.5.1`, ESLint `^9.39.5`, TypeScript `5.9.3`, Zod `4.6.7`, Three `0.187.0`).
2. `bun run typecheck` (`tsc --noEmit`), `bun run lint` (`eslint src test`), `bun run test` (`bun test test/`), `bun run build` (`next build` Vercel target), and `wc -l src/**/*.{ts,tsx,css,json}` (`< 1,000` LOC per file).
3. `bun run test:e2e` (`playwright test` against running `next start` at `1440x900` and `390x844` across `/en`, `/vi`, `/en/steward`, `/vi/steward`, `/en/substrate`, `/vi/substrate`, `/` redirect, `StewardV080Showcase` tabs/lightbox, plus `prefers-reduced-motion`).
4. Live `git push` and `vercel --prod` remain explicitly owner-gated.
