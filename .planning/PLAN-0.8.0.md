# PLAN-0.8.0: Hivemind Portal Upgrade for `hmoc-steward-acp@0.8.0`

> **Status:** Implementation-ready execution plan · **Design System:** `ADR-002` Architectural Daylight & Obsidian Instrument · **Targets:** `hmoc-steward-acp@0.8.0` (`v0.8.0` / `ea5ccdf9`) + `hivemind-substrate@0.2.0-beta.1` (`Epic E4.6 Rev 2.1`, structurally preserved)

## Ground-Truth Invariants & Principles Applied

- **Verified Steward `0.8.0` Baseline (`principle-boundary-discipline`):** `hmoc-steward-acp@0.8.0` (MIT, `3` runtime deps: `@opencode/client >=2.1.4 <3`, `diff 8.0.3`, `jsonc-parser ^3.3.1`), OpenCode V2 baseline **`2.5.1`**, frozen plugin ID `hivemind-steward-oc-devin` (disable via `"-hivemind-steward-oc-devin"`), server factory `createStewardAcpPlugin` (replaces legacy export), read-only mirror `github.com/shynlee04/hmoc-steward-acp` (external PRs not accepted; non-attested npm release). Freebuff active runtime purged (`legacy/` only; referral link remains explicitly external).
- **Zero Hardcoded Leaks (`principle-encode-lessons-in-structure`):** Remove hardcoded version/copy leaks (`site-header.tsx:76`, `steward/hero.tsx:75-95`, `steward/permission-mediator.tsx:58-65`, `home/compliance-section.tsx:29-48`, `home/orchestration-explorer.tsx:103-115`). All product metadata flows from `EcosystemModule`, media from `MediaCatalogModule`, and bilingual copy from `LocaleDictionaryModule` (`Zod 4.6.7`, 100% EN/VI parity).
- **Hard Ceilings & Scope Guards:** Every `.ts`/`.tsx`/`.css`/`.json` file stays **`< 1,000` LOC** (`home.module.css` at `1,167` LOC is split and deleted). Preserve `ROADMAP_ITEMS` (`docs`, `storybook`, `discord`, `blog` — zero stub routes). Preserve `ADR-002` palette (`#F5F6F8`, `#FFFFFF`, `#0A0D14`, `#2341E6`, `#0B0E14`, `#0E8259`, `#C93629`; **ZERO violet/purple/lavender**). Never run `git push` or `vercel --prod` without owner approval.

---

## 1. Design & Content Upgrade Strategy (`ADR-002` Evolution for `v0.8.0`)

### 1.1 Global Chrome & Home (`/[locale]`)

| Component | Target File(s) | Exact `0.8.0` Upgrade |
| :--- | :--- | :--- |
| `SiteHeader` | `src/components/site-header.tsx` | Import `PRODUCTS` from `@/modules/ecosystem`; replace literal `0.7.1` at line 76 with `{PRODUCTS.steward.version}`. |
| `HomeHero` + `HeroTopology` | `src/components/home/hero.tsx`, `src/modules/locale-dictionary/{en,vi}.json` | Update eyebrow & copy to `hmoc-steward-acp@0.8.0`, OpenCode `2.5.1`, `@opencode/plugin/rpc`, isolated `0o700` account vaults, and `same-provider-auto` SSE MCP bridge. Change video CTA from `Watch 0.7.1 walkthrough` to truthful `Watch live walkthrough` (Dec 2026 recording). Keep `hero-topology.tsx` (883 LOC) untouched structurally; drive updated `topologyNodes` labels/details (`2.5.1` Host + `@opencode/plugin/rpc`, 5 harnesses with `0.8.0` pins + vault isolation, `same-provider-auto` SSE bridge, Substrate). Preserve WebGL pre-probe + 2D CAD SVG fallback + `prefers-reduced-motion`. |
| `OrchestrationExplorer` | `src/components/home/orchestration-explorer.tsx` | Localize hardcoded `<dt>` labels (`Provider ID`, `Subagent`, `Sample Ref`) via `orchestration.specLabels` and add a 4th spec cell for `activeHarnessSpec.isolationLayout` (`xdg-all`, `agy-dual`, `claude-config-dir`, `cursor-grok-xdg`, `copilot-home-xdg`). Update harness highlights with `0.8.0` baselines, unified Antigravity Google login + `gemini-4-hydrogen#xhigh` failover, `copilot login`, and hardened loopback SSE bridge (`127.0.0.1`, 256-bit Bearer, depth cap `2`). |
| `ComplianceSection` | `src/components/home/compliance-section.tsx` | Replace hardcoded `11` and `3` with data-driven `comparison.legacyMetric` (`"11"`) and `{PRODUCTS.steward.runtimeDeps}` (`3`). Reframe diff as `0.6.x Hosted Facades` -> `0.8.0 Harness-as-Model` (`@opencode/plugin/rpc`, `61` anchors, `0o700` isolated vaults, `159/159` 3-OS CI suite). Add a clean **HOL AI Plugin Scanner `100/100` (`0` findings)** trust callout alongside the existing Antigravity ToS Section 6 white sheet (`.tosSheet` hairline strip; zero boxed card bloat). |
| `InfographicShowcase` | `src/components/home/infographic-showcase.tsx` | Serve all 6 refreshed `0.8.0` light-ground studio-paper blueprints (`public/media/infographics/01..06-*.png`) on pure white `band-sheet` with updated `0.8.0` captions/alts and `MediaLightbox` zoom. |
| `InstallConfigurator` | `src/components/home/install-configurator.tsx` | Automatically emits `opencode plugin add hmoc-steward-acp@0.8.0` via `EcosystemModule.buildInstallPlan`; update `en.json`/`vi.json` plugin label (`Steward 0.8.0`) and install notes (`--check` scans OpenCode `2.5.1` + 5 CLIs; `/acp-harnesses` shows isolated vaults & gated actions). |
| `HomeLedger` | `src/components/home/ledger.tsx` | Update Steward ledger rows: Package (`hmoc-steward-acp@0.8.0`, MIT read-only mirror, `3` runtime deps), Architecture (`@opencode/plugin/rpc` 19 methods + `5` isolated `0o700` account vaults + text-only multimodal boundary), Security & CI (`61` anchors + `13` home exact tails, HOL `100/100` `0` findings, 3-OS 4-shard `159/159` public suite). Keep Substrate ledger (`0.2.0-beta.1` / `Epic E4.6 Rev 2.1`), supporters, Freebuff external disclosure, and `ROADMAP_ITEMS` intact. |

### 1.2 Steward Deep-Dive (`/[locale]/steward`)

Maintain strict alternating `ADR-002` ground cadence (`canvas -> sheet -> canvas -> sheet -> instrument -> sheet -> canvas`) with zero adjacent identical bands:

1. **`StewardHero` (`--canvas`, `src/components/steward/hero.tsx`):**
   - Replace hardcoded English `alt` (line 75) with `dict.common.stewardShots["tui-picker"].alt`.
   - Upgrade `<dl className={styles.heroMetrics}>` from 3 hardcoded English metrics to **4 localized, data-driven metrics** (`dict.steward.hero.metrics`): `HARNESSES.length` (`5`), `PRODUCTS.steward.runtimeDeps` (`3`), `PRODUCTS.steward.protectedAnchors` (`61`), and `PRODUCTS.steward.holScanScore` (`100/100`). CSS: `repeat(4, minmax(0, 1fr))` desktop -> `repeat(2, minmax(0, 1fr))` at `<= 560px`.
2. **NEW `StewardV080Showcase` (`band-sheet`, `src/components/steward/steward-showcase.tsx` + `steward-showcase.module.css`):**
   - Placed directly beneath `StewardHero` (`data-testid="steward-v080-showcase"`).
   - **Left/Top Workbench Tabs (`role="tablist"`):** 3 interactive architectural tabs (`rpc`, `isolation`, `bridge`):
     - `rpc`: **Official `@opencode/plugin/rpc` & `ACP-V2-47` Gated UI Parity** — `STEWARD_PROVIDER_RPC` (19 RPC methods + `providers.changed`), strict client-tier isolation for TUI (`/acp-harnesses`) and Desktop GUI (`Settings > ACP Harnesses`), unwired actions (`Add harness [n]`, `Apply update [U]`, `Update from source [f]`) capability-gated `false` in production so zero dead buttons render.
     - `isolation`: **5-Harness Multi-Account Vault Isolation** — per-account `0o700`/`0o600` directories under `<opencode-data>/hivemind-steward-oc-devin/accounts/<harness>/<account>`, `WorkspaceEnginePool` keyed by `${cwd}\0${accountKey}`, `AccountPartitionedMap`, bidirectional `/connect` sync, zero-prompt `verifyManualAuth`, and `stripIsolatedAccountEnv` ambient credential scrubbing.
     - `bridge`: **Hardened Loopback SSE MCP Bridge & Native Telemetry** — `http://127.0.0.1:<port>/mcp`, 256-bit Bearer `timingSafeEqual`, `1 MiB` body cap, `15s` body timeout, Streamable HTTP SSE (`15s` keepalive + parent `Esc` abort), `bridge: true | "same-provider" | "same-provider-auto" | false`, default depth cap `2`, continuation lineage & role-narrowing guard, native `LanguageModelV3Usage` projection + per-account `UsageBoundTracker`, `-32000` quota-vs-auth separation across all 5 dialects (no standalone `/usage` command), strict text-only multimodal boundary (`ADVERTISED_INPUT_MODALITIES = ["text"]`), and `120k`-char protected-tail cold seeding.
   - **Visual Plate (`MediaLightbox`-enabled):** Renders `getStewardShotById("v080-rpc-vault")` (`/media/steward/080-rpc-and-multi-account-vault.png`, `1376×768`) framed cleanly on pure white `band-sheet` paper with expand button (`data-testid="steward-showcase-expand-btn"`).
3. **`HarnessMatrix` (`band-canvas`, `src/components/steward/harness-matrix.tsx`):**
   - Switch section class from `band-sheet` to `band-canvas` to preserve alternating rhythm; add `Isolation` column (`matrix.columns.isolation`) rendering `harness.isolationLayout` as a cobalt-tinted mono badge. Update all 5 rows to exact `0.8.0` baselines, resolution chains, and sign-in contracts (see §3.1).
4. **`PermissionMediator` (`band-sheet`, `src/components/steward/permission-mediator.tsx`):**
   - Switch section class from `band-canvas` to `band-sheet`. Update headline & anchor counter to **`61` `PROTECTED_PERMISSION_ANCHORS`** + **`13` `PROTECTED_HOME_EXACT_TAILS`** (sample chips include `.env / .env.*`, `.ssh/* & id_rsa`, `.aws/credentials`, Windows `%APPDATA%` / `LocalAppData` vendor auth, `.git/config & hooks`, `~/.local/share/opencode`, sibling CLI stores).
   - Localize hardcoded `"IN"`, `"HOST RULE"`, `"OpenCode PermissionTable — Deny beats *:* allow"` via `security.probe` (`inLabel`, `ruleLabel`, `decision`).
   - Update interactive rule tabs (`security.rules`) to cover: (0) Exact-Literal Shell Approvals & Granular `[d]` Deny Store (per project/account/provider), (1) Scoped `https://origin/*` Webfetch Origins, (2) Canonical `realpath` Containment (`40`-hop cap, `16 MiB` read cap, zero lexical fallback, pre-write re-verify), (3) `stripIsolatedAccountEnv` + Fail-Closed Credential Keys + Redacted Diagnostics & HOL `100/100` (`0` findings).
5. **`CommandConsole` (`band-instrument`, `src/components/steward/command-console.tsx`):**
   - Powered by upgraded `CommandConsoleModule` (`0.8.0` `--check`, `--diagnostics --json`, `--project .`, `/acp-harnesses` keybindings & `ACP-V2-47` gated notice, `"same-provider-auto"`, plus migration responses for `0.6.x` slash facades and `0.7.x` breaking changes). Polish `steward.module.css` `.tuiLine[data-tone]` selectors to match all `TuiTone` values (`prompt`, `agent`, `tool`, `plan`, `muted`, `ok`) using `ADR-002` obsidian tokens.
6. **`StewardConfig` (`band-sheet`, `src/components/steward/config-section.tsx`):**
   - Update `snippetJson` to highlight `"bridge": "same-provider-auto"` alongside `antigravity`, `cursor`, and `github-copilot` (`runtimeVariant: "cli"`).
   - Add a crisp **Fail-Closed Credential Guard** callout (`config.credentialGuardTitle` / `config.credentialGuardBody`) noting that credential-shaped keys in `opencode.json` are refused fail-closed, alongside `-hivemind-steward-oc-devin` safe disable and `HMOC_STEWARD_STARTUP_DISCOVERY=off`.
7. **`StewardClosing` (`band-canvas`, `src/components/steward/closing.tsx`):** Update body copy to mention the read-only GitHub mirror & `npx hmoc-steward-acp --diagnostics --json`.

### 1.3 CSS Modularization Plan (`home.module.css` `1,167` LOC -> 3 Files `< 450` LOC)

Apply `principle-migrate-callers-then-delete-legacy-apis` and `principle-minimize-reader-load`:
1. **Hoist shared layout primitive:** Promote `.bandHeadRow` (6 lines, duplicated across 3 home components) into `src/app/globals.css` as `.band-head-row` (`globals.css` stays ~360 LOC).
2. **Split & Delete `src/components/home/home.module.css` (`1,167` LOC -> `0`):**
   - `src/components/home/home-hero-orchestration.module.css` (~430 LOC): imported by `hero.tsx` and `orchestration-explorer.tsx` (updated 4-cell `.specKeyRow`: `repeat(4, 1fr)` desktop -> `repeat(2, 1fr)` `<= 1024px` -> `1fr` `<= 720px`) + scoped responsive rules.
   - `src/components/home/home-media-compliance.module.css` (~340 LOC): imported by `substrate-preview.tsx`, `compliance-section.tsx` (including `.holSheet` / HOL `100/100` trust strip), and `infographic-showcase.tsx` + scoped responsive rules.
   - `src/components/home/home-install-ledger.module.css` (~400 LOC): imported by `install-configurator.tsx` and `ledger.tsx` + scoped responsive rules.
   - Update `orchestration-explorer.tsx`, `substrate-preview.tsx`, and `infographic-showcase.tsx` to use global `className="band-head-row"` instead of `styles.bandHeadRow`.
3. **Steward CSS ceiling:** Keep `src/components/steward/steward.module.css` at ~770 LOC (4-col `.heroMetrics` collapsing to `2×2` at `<= 560px`, plus full `TuiTone` color selectors for `prompt`, `agent`, `tool`, `plan`, `muted`, `ok` using `ADR-002` tokens); isolate all new `StewardV080Showcase` styles into `src/components/steward/steward-showcase.module.css` (~160 LOC).

---

## 2. Visual Asset Generation Spec (8 Cohesive Images for `image-generator`)

**Strict `ADR-002` Art Direction Guardrails (all 8 assets):**
- **Palette:** Pure architectural white paper `#FFFFFF` / daylight canvas `#F5F6F8`, dense drafting ink `#0A0D14`, blueprint cobalt `#2341E6`, matte obsidian `#0B0E14` hardware/terminal accents, emerald verified signal `#0E8259`, crimson deny signal `#C93629`.
- **Forbidden:** **ZERO violet, purple, indigo-lavender glow, neon cyan-magenta gradients, cyberpunk bloom, or SaaS blob gradients.** Clean Swiss isometric / orthogonal architectural linework, crisp sans/mono typography, generous whitespace, high contrast.
- **Accuracy:** Zero stale `0.7.1`, `2.4.5`, `48 anchors`, `agy 1.5.25`, `0.115.0`, `1.0.121`, `createDevinPlugin`, or Freebuff as an active harness.

| # | Output Path | Dimensions | Composition & Exact Verified `0.8.0` Labels |
| :--- | :--- | :--- | :--- |
| 1 | `public/media/brand/og-portal.png` | `1200×630` | Asymmetric Architectural Daylight & Obsidian OpenGraph card. Left: `HIVEMIND` brand mark, display title `Five ACP agents. One native terminal.`, badges `hmoc-steward-acp@0.8.0 (MIT)` · `OpenCode V2 2.5.1` · `HOL 100/100` · `61 Anchors`. Right: sleek obsidian/white 3-tier isometric stack (`OpenCode V2 2.5.1` -> `Devin / Antigravity / Claude ACP / Cursor / Copilot` via `@opencode/plugin/rpc` -> `Substrate ~/.hivemind/`). |
| 2 | `public/media/infographics/01-harness-as-model-overview.png` | `1376×768` | White studio-paper technical plate. Top monolith: `OpenCode V2 Host (2.5.1)` + `hmoc-steward-acp@0.8.0` (`3 runtime deps · MIT`). Center bus: `ACP v1 stdio -> Internal v2 Spine` + `@opencode/plugin/rpc (19 methods)`. Five cards: `Devin 3000.16.16 (xdg-all)`, `Antigravity agy 1.5.30 (agy-dual)`, `Claude ACP 0.117.1 (claude-config-dir)`, `Cursor 2026.12.10 / Grok Build (cursor-grok-xdg)`, `GitHub Copilot 1.0.125 / LS 1.580.1 (copilot-home-xdg)`. Footer strip: `Zero prompt-frame discovery · Text-only multimodal boundary`. |
| 3 | `public/media/infographics/02-canonical-architecture-layers.png` | `1376×768` | 4-Tier inward-only dependency diagram on crisp CAD grid. Tier 1 (Client-isolated UI): `TUI /acp-harnesses` + `Desktop Settings > ACP Harnesses` over `STEWARD_PROVIDER_RPC` (`@opencode/plugin/rpc`, `ACP-V2-47` gated actions). Tier 2 (Adapters & Isolation): `5 Harness Adapters` + `WorkspaceEnginePool (${cwd}\0${accountKey})` + `AccountPartitionedMap`. Tier 3 (Neutral Core): `ForeignPermissionMediator` + `LanguageModelV3Usage` + `UsageBoundTracker`. Tier 4 (Contract): `Canonical ACP v2 Spine` + `createStewardAcpPlugin`. Right quarantine box: `legacy/ (Freebuff purged)`. |
| 4 | `public/media/infographics/03-zero-setup-quickstart-journey.png` | `1376×768` | Horizontal 4-step Swiss engineering flow: `01 Check` (`npx hmoc-steward-acp --check`, read-only scan of OpenCode `2.5.1` & 5 CLIs) -> `02 Wire` (`opencode plugin add hmoc-steward-acp@0.8.0` or `--project .`) -> `03 Vendor Sign-In` (`devin auth login`, `agy` unified Google Personal/Enterprise, `claude auth login`, `grok login`, `copilot login`; `verifyManualAuth` zero prompts) -> `04 Discover & Run` (`bounded session/new`, `0 prompt frames`, `/acp-harnesses`, `-hivemind-steward-oc-devin` safe disable). |
| 5 | `public/media/infographics/04-root-and-subagent-execution-flow.png` | `1376×768` | Split execution schematic. Left (`Mode A: Root Provider`): native OpenCode session, `LanguageModelV3Usage` telemetry, `-32000` quota-vs-auth separation, `120k`-char protected-tail cold seeding, barrier-aware `/compact`. Right (`Mode B: Subagents & Loopback MCP`): `ses_fsub*` child projection + hardened `http://127.0.0.1:<port>/mcp` (`256-bit Bearer timingSafeEqual`, `1 MiB` / `15s` body limits, Streamable HTTP SSE `15s` keepalive + `Esc` abort, `bridge: true | same-provider | same-provider-auto | false`, depth cap `2`, role-narrowing guard). |
| 6 | `public/media/infographics/05-security-and-permission-defense.png` | `1376×768` | Architectural defense-in-depth blueprint. Pipeline: `session/request_permission` -> `ForeignPermissionMediator` -> `OpenCode PermissionTable (Deny beats *:* allow)`. Callout shields: `61 PROTECTED_PERMISSION_ANCHORS` (+ 8 Windows AppData anchors), `13 PROTECTED_HOME_EXACT_TAILS`, `Strict realpath containment (40-hop, 16 MiB cap, zero lexical fallback)`, `Exact-literal shell + https://origin/* webfetch + [d] deny store`, `stripIsolatedAccountEnv + Fail-closed credential keys in opencode.json`. Bottom verified banner: `HOL AI Plugin Scanner: 100/100 (0 findings) · 40-char SHA-pinned CI (3-OS · 159/159 tests)`. |
| 7 | `public/media/infographics/06-operator-cheat-sheet-and-surfaces.png` | `1376×768` | Dense, ultra-legible Swiss reference matrix on white paper with obsidian code header. Columns: `5 Active Providers & Baselines` (`devin 3000.16.16`, `antigravity 1.5.30`, `claude-acp 0.117.1`, `cursor 2026.12.10`, `github-copilot-acp 1.0.125/1.580.1`), `CLI & TUI` (`--check`, `--diagnostics --json`, `--project .`, `/acp-harnesses`, `/connect`, `/compact`), `opencode.json` (`bridge: "same-provider-auto"`, `createStewardAcpPlugin`, `HMOC_STEWARD_STARTUP_DISCOVERY=off`, `"-hivemind-steward-oc-devin"`), `Isolation Layouts` (`0o700` per-account vaults). |
| 8 | `public/media/steward/080-rpc-and-multi-account-vault.png` | `1376×768` | **NEW Steward `0.8.0` hero feature plate.** Twin-column architectural schematic on white studio paper. Left column: `@opencode/plugin/rpc` (`STEWARD_PROVIDER_RPC`, `19 methods + providers.changed`) bridging isolated `TUI /acp-harnesses` and `Desktop Settings > ACP Harnesses` with `ACP-V2-47` capability gate pills (`[n]`, `[U]`, `[f]` gated off in prod). Right column: `0o700 / 0o600` per-account vault filesystem tree `<opencode-data>/hivemind-steward-oc-devin/accounts/<harness>/<account>` feeding `WorkspaceEnginePool (${cwd}\0${accountKey})` across `xdg-all`, `agy-dual`, `claude-config-dir`, `cursor-grok-xdg`, and `copilot-home-xdg` with `stripIsolatedAccountEnv`. |

---

## 3. Exact Module & Schema Deltas

### 3.1 `EcosystemModule` (`src/modules/ecosystem/index.ts`)
- Update `PRODUCTS.steward`:
  - `version: "0.8.0"`, `protectedAnchors: 61`, `homeExactTails: 13`, `hostBaseline: "2.5.1"`, `holScanScore: "100/100"`, `pluginId: "hivemind-steward-oc-devin"`, `serverFactory: "createStewardAcpPlugin"`.
  - Keep `runtimeDeps: 3`, `hostRange: ">=2.1.4 <3"`, `channel: "latest"`, `npmUrl`, `repoUrl`, `issuesUrl` unchanged. Keep `PRODUCTS.substrate` completely untouched.
- Extend `HarnessSpec` with `readonly isolationLayout: string;`.
- Update `HARNESSES` rows:
  1. `devin`: `baseline: "3000.16.16"`, `isolationLayout: "xdg-all"`, `resolutionOrder: ["harnesses.devin.bin", "DEVIN_BIN", "devin acp (--process-model in-process)"]`, `vendorSignIn: "devin auth login"`.
  2. `antigravity`: `baseline: "agy 1.5.30"`, `isolationLayout: "agy-dual"`, `resolutionOrder: ["AGY_ACP_BIN", "harnesses.antigravity.bin", "agy acp", "managed 1.4.3 (macOS/Win) / 1.5.2 archive (Linux)"]`, `vendorSignIn: "Google account (Personal or Enterprise) / /connect / GEMINI_API_KEY"`.
  3. `claude-acp`: `baseline: "0.117.1"`, `isolationLayout: "claude-config-dir"`, `resolutionOrder: ["CLAUDE_ACP_BIN", "CLAUDE_CODE_ACP", 'harnesses["claude-acp"].bin', "claude-agent-acp", "npx -y @agentclientprotocol/claude-agent-acp@0.117.1"]`, `vendorSignIn: "claude auth login / ANTHROPIC_API_KEY"`.
  4. `cursor`: `baseline: "2026.12.10 / Grok Build"`, `isolationLayout: "cursor-grok-xdg"`, `resolutionOrder: ["CURSOR_AGENT_BIN", "GROK_AGENT_BIN", "harnesses.cursor.bin", "cursor-agent", "agent", "grok", "~/.grok/bin/agent-host"]` (no unverified auto-download), `vendorSignIn: "grok login / cursor-agent login / XAI_API_KEY / CURSOR_API_KEY"`.
  5. `github-copilot-acp`: `baseline: "1.0.125 / 1.580.1"`, `isolationLayout: "copilot-home-xdg"`, `resolutionOrder: ["COPILOT_ACP_BIN", 'harnesses["github-copilot"].bin', "copilot --acp", "copilot-language-server --acp", "npx 1.0.125 / 1.580.1"]`, `vendorSignIn: "copilot login / COPILOT_GITHUB_TOKEN / GITHUB_TOKEN"`, `sampleRef: "nd-delegate (Auto / Account default)"`.

### 3.2 `MediaCatalogModule` (`src/modules/media-catalog/index.ts`)
- Expand `StewardShotId`: `"tui-picker" | "tui-delegation" | "v080-rpc-vault"`.
- Append `{ id: "v080-rpc-vault", path: "/media/steward/080-rpc-and-multi-account-vault.png", width: 1376, height: 768, aspectRatio: "1376 / 768" }` to `STEWARD_SCREENSHOTS` (automatically covered by `ALL_MEDIA_ASSETS` and `test/media-catalog.test.ts`).

### 3.3 `CommandConsoleModule` (`src/modules/command-console/{index.ts,answers.ts}`)
- Update `cliCheck`, `cliDiagnostics`, `cliProject`, `tuiHarnesses`, `tuiConnect`, `tuiCompact`, `subagent`, `configSnippet`, and `commands` for `0.8.0`:
  - `--check`: OpenCode `2.5.1`, `devin 3000.16.16`, `agy 1.5.30`, `claude-agent-acp 0.117.1`, `cursor 2026.12.10`, `copilot 1.0.125 / 1.580.1`.
  - `--diagnostics --json`: `{"steward":"0.8.0","host":"2.5.1","runtimeDeps":3,"anchors":61,"homeExactTails":13,"holScore":"100/100","harnesses":5}`.
  - `--project .`: patches `hmoc-steward-acp@0.8.0`.
  - `/acp-harnesses`: notes `@opencode/plugin/rpc` (`STEWARD_PROVIDER_RPC`, 19 methods), `[d]` granular deny store, and `ACP-V2-47` capability-gated actions (`[n]`, `[U]`, `[f]` disabled by default in prod).
  - `configSnippetAnswer`: update `cursor` snippet to `"bridge": "same-provider-auto"` and `note` to mention fail-closed refusal of credential-shaped keys.
- Add `0.7.x` breaking-change migration categories to `retiredMigrationAnswer` (`"factory" | "cliArgs" | "oauthLegacy"`), using char-class regexes in `index.ts` (matching existing `/^\/free[b]uff$/i` convention so `test/banned-claims.test.ts` never triggers on literal retired tokens):
  - `/^create[D]evinPlugin$/i` -> `"factory"` -> directs to `createStewardAcpPlugin` (`@opencode/plugin/rpc`).
  - `/^(?:npx\s+hmoc-steward-acp\s+)?(preview|apply)$/i` -> `"cliArgs"` -> directs to `--check`, `--diagnostics --json`, or `--project .`.
  - `/oauth-[e]nterprise/i` -> `"oauthLegacy"` -> directs to Antigravity's unified `"Google account (Personal or Enterprise)"`.
  - `/copilot\s+auth\s+login/i` -> `"cliArgs"` -> directs to `copilot login`.

### 3.4 `LocaleDictionaryModule` (`src/modules/locale-dictionary/{schema.ts,index.ts,en.json,vi.json}`)
- **`schema.ts` & `index.ts`:**
  - Export `StewardShotIdSchema = z.enum(["tui-picker", "tui-delegation", "v080-rpc-vault"])` and `type StewardShotId`.
  - Add `common.stewardShots: z.strictObject({ "tui-picker": MediaCaptionSchema, "tui-delegation": MediaCaptionSchema, "v080-rpc-vault": MediaCaptionSchema })`.
  - Extend `home.compliance.comparison` with `legacyMetric: z.string()`, and `home.compliance` with `holBadge: z.strictObject({ badge: z.string(), title: z.string(), body: z.string() })` (or attach `holScoreBadge` + `holScoreSummary` inside `tosBanner` / dedicated `trustStrip` — use `home.compliance.holTrust: z.strictObject({ badge: z.string(), title: z.string(), body: z.string() })` for clean separation).
  - Extend `home.orchestration` with `specLabels: z.strictObject({ providerId: z.string(), subagent: z.string(), sampleRef: z.string(), isolation: z.string() })`.
  - Extend `steward.hero` with `metrics: z.strictObject({ harnesses: z.string(), runtimeDeps: z.string(), protectedAnchors: z.string(), holScan: z.string() })`.
  - Add `steward.showcase: z.strictObject({ eyebrow: z.string(), heading: z.string(), body: z.string(), expandPlate: z.string(), tabs: z.array(z.strictObject({ id: z.enum(["rpc", "isolation", "bridge"]), label: z.string(), badge: z.string(), title: z.string(), summary: z.string(), bullets: z.array(z.string()), codeLabel: z.string(), codeSample: z.string() })) })`.
  - Extend `steward.matrix.columns` with `isolation: z.string()`.
  - Extend `steward.security` with `homeTailsLabel: z.string()`, `holBadge: z.string()`, and `probe: z.strictObject({ inLabel: z.string(), ruleLabel: z.string(), decision: z.string() })`.
  - Extend `steward.config` with `credentialGuardTitle: z.string()`, `credentialGuardBody: z.string()`.
- **`en.json` & `vi.json`:** Populate all new fields cleanly (~800 LOC each, `< 1,000` LOC) with natural candid EN and idiomatic Vietnamese (zero stale `0.7.1`, `2.4.5`, `48`, or `ADR-001` strings; 100% recursive parity verified by `verifyDictionaryParity()`).

### 3.5 `TraceExplorerModule` (`src/modules/trace-explorer/index.ts`)
- Light narrative alignment only: replace `0.7.1` -> `0.8.0` and `48` -> `61` protected anchors across `turns`, `relatedActivity`, `mapNodes`, and `hivemind_search` sample lines (`en` & `vi`). Keep all Substrate `Epic E4.6 Rev 2.1` IDs, `4` MCP tools, `branchSha`, and structure intact.

### 3.6 Cross-Lane Prop & `data-testid` Contracts (Zero-Drift Seam for Waves 1 & 2)

| Surface / Component | Props / Export Contract | Required `data-testid` Anchors |
| :--- | :--- | :--- |
| `SiteHeader` | Uses `PRODUCTS.steward.version` directly (no new props) | Preserve `nav-brand`, `locale-switcher`, `mobile-menu-toggle`; add `header-version-tag` on version span. |
| `ComplianceSection` | `compliance: PortalDictionary["home"]["compliance"]` (`comparison.legacyMetric`, `holTrust`) | Preserve `compliance-section`, `tos-compliance-banner`; add `hol-trust-sheet`. |
| `StewardHero` | `dict: PortalDictionary` (reads `dict.steward.hero.metrics`, `dict.common.stewardShots["tui-picker"].alt`, `HARNESSES.length`, `PRODUCTS.steward`) | Preserve `steward-hero`, `steward-copy-install`; add `steward-hero-metrics`. |
| `StewardV080Showcase` | `export function StewardV080Showcase({ showcase, common }: { readonly showcase: PortalDictionary["steward"]["showcase"]; readonly common: PortalDictionary["common"] })` | `steward-v080-showcase`, `steward-showcase-tab-rpc`, `steward-showcase-tab-isolation`, `steward-showcase-tab-bridge`, `steward-showcase-panel`, `steward-showcase-plate`, `steward-showcase-expand-btn`. |
| `HarnessMatrix` | `matrix: PortalDictionary["steward"]["matrix"]` (renders `harness.isolationLayout`) | Preserve `steward-harness-matrix`, `matrix-row-${harness.id}`; add `matrix-isolation-${harness.id}`. |
| `PermissionMediator` | `security: PortalDictionary["steward"]["security"]` (renders `homeTailsLabel`, `holBadge`, `probe.{inLabel,ruleLabel,decision}`) | Preserve `foreign-permission-mediator`, `anchor-chip-${anchor}`, `anchor-probe-readout`, `security-rule-tab-${index}`, `security-rule-detail`; add `security-hol-badge`. |
| `StewardConfig` | `config: PortalDictionary["steward"]["config"]`, `common: PortalDictionary["common"]` | Preserve `steward-config`; add `credential-guard-callout`. |

---

## 4. Disjoint Parallel Execution Waves & Write Leases

Every parallel lane owns a strictly disjoint file set (`principle-separate-before-serializing-shared-state`) and closes with a binary Nyquist gate (`principle-sequence-verifiable-units`).

| Wave | Lane & Assigned Agent | Disjoint Write Lease (Exact Paths) | Dependencies & Exit Gate |
| :--- | :--- | :--- | :--- |
| **0** | **0A · Antigravity `image-generator`** | `public/media/brand/og-portal.png`, `public/media/infographics/01..06-*.png`, `public/media/steward/080-rpc-and-multi-account-vault.png` | None. Gate: all 8 PNGs exist, exact pixel dims (`1200×630` / `1376×768`), visual check (zero violet/stale text). |
| **0** | **0B · Antigravity `executor`** | `src/modules/ecosystem/index.ts`, `src/modules/media-catalog/index.ts`, `src/modules/locale-dictionary/schema.ts`, `src/modules/locale-dictionary/index.ts`, `src/modules/trace-explorer/index.ts` | None. Gate: module seams export clean strict types. |
| **0** | **0C · OpenCode `@executor`** | `src/modules/command-console/index.ts`, `src/modules/command-console/answers.ts` | None (`HarnessId` & `Locale` unchanged). Gate: clean TS types, zero literal banned claims. |
| **1** | **1A · OpenCode `@executor`** | `src/modules/locale-dictionary/en.json`, `src/modules/locale-dictionary/vi.json` | After 0B. Gate: `PortalDictionarySchema.parse` + `verifyDictionaryParity()` pass; `< 900` LOC each. |
| **1** | **1B · Antigravity `executor`** | `src/app/globals.css`, `src/components/site-header.tsx`, `src/components/home/home.module.css` *(delete)*, `src/components/home/home-{hero-orchestration,media-compliance,install-ledger}.module.css` *(new)*, `src/components/home/{hero,orchestration-explorer,substrate-preview,compliance-section,infographic-showcase,install-configurator,ledger}.tsx` | After 0B. Gate: all 3 home CSS files `< 500` LOC; zero hardcoded version/English leaks. |
| **1** | **1C · OpenCode `@executor-2`** | `src/components/steward/{steward-page,hero,harness-matrix,permission-mediator,command-console,config-section,closing}.tsx`, `src/components/steward/steward.module.css`, `src/components/steward/steward-showcase.tsx` *(new)*, `src/components/steward/steward-showcase.module.css` *(new)* | After 0B + 0C. Gate: `bun run typecheck` + `bun run lint` green once 1A/1B/1C land. |
| **2** | **2A · Antigravity `executor`** | `test/{ecosystem,command-console,media-catalog,locale-dictionary,trace-explorer,banned-claims}.test.ts`, `playwright/portal.spec.ts` | After Wave 0 + 1. Gate: `bun run test`, `bun run build`, `bun run test:e2e` all green. |
| **2** | **2B · OpenCode `@executor`** | `AGENTS.md`, `CODING_STANDARDS.md`, `GLOSSARY.md`, `STRUCTURE.md`, `src/modules/{AGENTS,GLOSSARY}.md`, `docs/agents/{domain,artifacts}.md`, `.planning/{SPEC,STATE}.md`, `.taste-skill/direction.json` | After Wave 1 (exact LOC counts settled). Gate: zero stale `0.7.1`/`48`/`ADR-001` references in docs. |
| **3** | **3A · Antigravity `reviewer`** *(read-only)* & **3B · OpenCode `@reviewer`** *(read-only)* | None (read-only audit). **3A:** Architecture, `ADR-002` visual/screenshot QA, `< 1,000` LOC & a11y. **3B:** `v0.8.0` ground-truth accuracy, Zod/i18n parity, `banned-claims` & security audit. | After Wave 2. 1-pass consolidated remediation by Antigravity `executor` if needed -> re-run full gate -> `atomic-git-commit` -> report `ENGINEERING_VERIFIED` / `UAT_PENDING`. |

---

## 5. Test, E2E & Doc Sync Checklist

### 5.1 Unit Tests (`bun run test`)
- **`test/ecosystem.test.ts`:** Assert `PRODUCTS.steward` (`0.8.0`, `61` anchors, `13` home tails, `2.5.1` host baseline, `100/100` HOL score, `createStewardAcpPlugin`), all 5 `HARNESSES` `0.8.0` baselines + `isolationLayout` values, and `buildInstallPlan` emitting `hmoc-steward-acp@0.8.0`.
- **`test/command-console.test.ts`:** Assert `0.8.0` `--diagnostics --json` (`"steward":"0.8.0"`, `"anchors":61`, `"holScore":"100/100"`), `harnesses.cursor` (`same-provider-auto`), `/acp-harnesses` (`@opencode/plugin/rpc`), and `retired-migration` handling for both `0.6.x` (`/devin`, `/freebuff`, `hivemind-delegate`) and `0.7.x` (`createDevinPlugin`, `oauth-enterprise`, `preview`, `apply`, `copilot auth login`) in `en` and `vi`.
- **`test/media-catalog.test.ts`:** Assert `STEWARD_SCREENSHOTS` has length `3` (including `v080-rpc-vault` `1376×768`) and every asset in `ALL_MEDIA_ASSETS` exists on disk (`> 1024` bytes).
- **`test/locale-dictionary.test.ts`:** Assert `StewardShotIdSchema` caption coverage in `common.stewardShots`, `verifyDictionaryParity()` valid, and `steward.hero.installCommand === buildInstallPlan("steward", "global")[0]!.text`.
- **`test/trace-explorer.test.ts`:** Verify `0.8.0` / `61` anchor narrative alignment while keeping all E4.6 turn/activity/map/MCP assertions green.
- **`test/banned-claims.test.ts`:** Add `0.8.0` staleness bans to `BANNED_ALL_SRC` (without false-triggering char-class regexes in `command-console/index.ts`):
  `"hmoc-steward-acp@0.7.0"`, `"hmoc-steward-acp@0.7.1"`, `"createDevinPlugin"`, `"@opencode/schema/rpc"`, `"oauth-enterprise"`, `"copilot auth login"`, `"48 protected anchors"`, `"49 protected anchors"`, `"48 PROTECTED_PERMISSION_ANCHORS"`, `"49 PROTECTED_PERMISSION_ANCHORS"`, `"48 neo quyền"`, `"49 neo quyền"`, `"baseline 2.4.5"`, `"v2.4.5"`, `"agy 1.5.25"`, `"claude-agent-acp@0.115.0"`, `"claude-agent-acp 0.115.0"`, `"2026.12.04"`, `"1.0.121 / 1.577.0"`, `"copilot --acp (1.0.121)"`.
- **`test/edge-regressions.test.ts`:** Keep WebGL fallback (`0` console errors) and `/vi` SSR + client `<html lang="vi">` checks green unchanged.

### 5.2 Playwright E2E (`playwright/portal.spec.ts` -> `bun run test:e2e`)
- Replace machine-specific `SCREENSHOT_DIR` with `process.env.PLAYWRIGHT_SHOT_DIR ?? join(process.cwd(), "test-results/portal-0.8.0-shots")`.
- Update assertions: `hmoc-steward-acp@0.8.0`, `2026.12.10`, `Grok Build`, `0.8.0` header badge & diagnostics output.
- Add assertions across `/en`, `/vi`, `/en/steward`, `/vi/steward`:
  - `StewardHero` renders 4 metrics (`5`, `3`, `61`, `100/100`) with Vietnamese labels on `/vi/steward` and zero overflow at `390×844`.
  - `StewardV080Showcase` switches all 3 tabs (`rpc`, `isolation`, `bridge`), loads `080-rpc-and-multi-account-vault.png` (`naturalWidth > 0`), and opens/closes `MediaLightbox` via `Escape`.
  - `HarnessMatrix` displays all 5 `isolationLayout` pills (`xdg-all` .. `copilot-home-xdg`).
  - `PermissionMediator` displays `61` anchors, `13` home exact tails, HOL `100/100`, and localized probe readout on `/vi/steward`.
  - `CommandConsole` returns `retired-migration` (`createStewardAcpPlugin`) for `createDevinPlugin`.

### 5.3 Living Documentation & Governance Sync (Lane 2B)
- Sync **`0.8.0` facts** AND scrub lingering **`ADR-001` (`Precision Dark Control Plane` / `Be Vietnam Pro` / `JetBrains Mono`)** drift to live **`ADR-002` (`Architectural Daylight & Obsidian Instrument` / `Bricolage Grotesque` + `Plus Jakarta Sans` + `IBM Plex Mono`)** across:
  - `.taste-skill/direction.json` (bump to `version: 3`, `direction: "architectural-daylight-obsidian-instrument"`, exact `ADR-002` palette/fonts, add `public/media/steward/080-rpc-and-multi-account-vault.png`).
  - `AGENTS.md`, `CODING_STANDARDS.md`, `GLOSSARY.md`, `STRUCTURE.md` (updated file tree + verified LOC counts showing deleted `home.module.css`, 3 new home CSS files, `steward-showcase.{tsx,module.css}`, and 8 refreshed/new media assets).
  - `src/modules/AGENTS.md`, `src/modules/GLOSSARY.md`, `docs/agents/domain.md`, `docs/agents/artifacts.md`.
  - `.planning/SPEC.md` (amend to `0.8.0` + `ADR-002`) and `.planning/STATE.md` (`<= 60` lines, updated position & test counts after Wave 3).

### 5.4 Final Verification Gate (Before Reporting `ENGINEERING_VERIFIED` / `UAT_PENDING`)
```sh
bun run test && bun run typecheck && bun run lint && bun run build && bun run test:e2e
```
- Audit `wc -l src/**/*.{ts,tsx,css,json}` (`max < 1,000` LOC).
- Inspect captured screenshots in `test-results/portal-0.8.0-shots/` at `1440×900` and `390×844` (EN & VI) to confirm zero violet/purple, crisp Vietnamese diacritics, loaded images, and clean band cadence.
- Pause after atomic local commit for human UAT; do **not** run `git push` or `vercel --prod` without explicit owner authorization.
