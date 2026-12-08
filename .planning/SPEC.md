# SPEC: Hivemind Portal (`hivemind-portal-website`)

> **Status:** `active` · Revamped `2026-12-08` (Precision Dark Control Plane · `0.7.1` & `Epic E4.6`)

## 1. Purpose & Grounded Sources

Public, bilingual (`en` / `vi`) Vercel-ready showcase for the Hivemind OpenCode V2 ecosystem (`https://hivemind-portal.vercel.app`):

| Product | npm Package | Advertised Status | Source of Truth |
|---|---|---|---|
| **Steward** | `hmoc-steward-acp` | `0.7.1` (`latest` on npm; `3` runtime deps; MIT full source) | `hivemind-steward-oc-devin-dev` (`STATE.md`, `src/core/`, `src/harnesses/`, `bin/hmoc-steward-acp.mjs`, `v0.7.1`) |
| **Substrate** | `hivemind-substrate` | `0.2.0-beta.1` (`beta` on npm) + `Epic E4.6 Rev 2.1` live preview (`ENGINEERING_VERIFIED`, `UAT_PENDING`) | `hivemind-substrate` (read-only ref, `HEAD 7fd165b` / `29ab131`) + `media/hivemind-substrate-new-revamp-screenshots/` |

Every version, CLI flag, Harness ID, dependency count, capability, and screenshot caption must trace directly to verified repository artifacts. No invented metrics, user counts, testimonials, or unshipped feature links.

## 2. Routes & Metadata

- `/` redirects to `/en`.
- Statically generated bilingual routes: `/en`, `/vi`, `/en/steward`, `/vi/steward`, `/en/substrate`, `/vi/substrate` under multi-root `src/app/(root)/` and `src/app/[locale]/` (`<html lang>` SSR + `LocaleHtmlSync`); unknown locales return `404` (`src/app/(root)/not-found.tsx`, `src/app/[locale]/not-found.tsx`).
- `src/app/[locale]/metadata.ts` sets `metadataBase: new URL("https://hivemind-portal.vercel.app")`, canonical & `en`/`vi` `alternates`, OpenGraph (`1200x630` `/media/brand/og-portal.png`), and `summary_large_image` Twitter card.

## 3. Requirements

- **HP-01 Home (`/[locale]`):** Editorial hero with live copyable `opencode plugin add hmoc-steward-acp@0.7.1`, `Watch Live Demo` (`https://youtu.be/Vl18dpi6tLc`), GitHub link, and `HeroTopology` (client-only Three.js `0.187.0` 3D constellation with `IntersectionObserver` pause, `dpr <= 2`, unmount cleanup, and 2D SVG fallback under `prefers-reduced-motion: reduce` or missing WebGL).
- **HP-02 Architecture, Compliance & Media Showcases:**
  - `ComplianceSection`: `0.6.x` -> `0.7.1` Harness-as-Model evolution (`11 -> 3` runtime deps, full MIT source) and Dec 2026 Google Antigravity ToS Section 6 ACP safety vs OAuth shims.
  - `OrchestrationExplorer`: interactive switcher across the 5 active Harnesses (`devin`, `antigravity`, `claude-acp`, `cursor`, `github-copilot-acp`) plus Cross-Provider Team Mode (`antigravity/gemini-4-neon#xhigh` -> `.opencode/agents/executor.md` + `judge.md` + parallel `image-generator` subagents).
  - `InfographicShowcase`: tab switcher and full-resolution lightbox (`MediaLightbox`) for the 6 `0.7.1` architecture infographics (`public/media/infographics/01..06-*.png`).
  - `SubstratePreview`: interactive preview of `1:Trajectory`, `2:Map`, `3:Setup`, and Multi-Project Control Center (`public/media/substrate/01..07-*.png`) with explicit `0.2.0-beta.1` npm vs live `Epic E4.6 Rev 2.1` disclosure.
- **HP-03 Install Configurator (`#install`):** SSR-safe default (`both` + `global`), toggles (`steward | substrate | both` × `global | project`), and copyable steps from `EcosystemModule.buildInstallPlan`.
- **HP-04 Ecosystem Ledger & Post-Completion Roadmap Guard:** Release ledger, supporter links (Ko-fi, Buy Me a Coffee, disclosed Zap GLM & Freebuff referrals with explicit disclosure that Freebuff is quarantined outside Steward's 5 Harnesses), and a **Planned Next** roadmap strip (`Official Docs`, `Storybook`, `Community Discord`, `Engineering Blog`) with zero broken stubs.
- **ST-01 Steward (`/[locale]/steward`):** `0.7.1` hero, 5-Harness live matrix (including Cursor / Grok Build `2.x` and Free Copilot `1.0.121` `nd-delegate` `Auto / Account default`), `ForeignPermissionMediator` (`48` `PROTECTED_PERMISSION_ANCHORS`, exact-literal shell & `${origin}/*` webfetch saves), interactive `CommandConsoleModule` (`--check`, `--diagnostics`, `--project .`, `/acp-harnesses`, `/connect`, `/compact`, `subagent`, `harnesses.*`, plus migration guidance for retired `0.6.x` commands), `opencode.json` snippet, and safe disable (`-hivemind-steward-oc-devin`).
- **SU-01 Substrate (`/[locale]/substrate`):** `~/.hivemind/` out-of-repo control plane (`control-plane.sqlite` `user_version = 4`, `vectors.sqlite` 8-Hall `384`-dim `int8` MemPalace), strict 4-tool MCP explorer (`hivemind_orient`, `hivemind_search`, `hivemind_traverse`, `hivemind_record`), interactive `TraceExplorerModule` (`1:Trajectory` turns, `Related Cross-Harness Activity`, Click-to-`@ Mention` `ComposerNote` simulator, `2:Map` graph), full 7-screenshot gallery (`public/media/substrate/`), and `{ readonly: true }` external DB guarantees.
- **I18N-01:** Zod `4.6.7`-validated `LocaleDictionaryModule` (`en.json` and `vi.json`) with 100% recursive key and array-length parity (`verifyDictionaryParity()`).
- **CL-01 & MED-01:** `test/banned-claims.test.ts` guards `src/` code/styles/JSON against retired `0.6.x` or fabricated claims; `test/media-catalog.test.ts` proves every `MediaCatalogModule` entry resolves on disk under `public/media/`.

## 4. Art Direction (`Precision Dark Control Plane`)

Config recorded in `.taste-skill/direction.json` (v2):
- Palette: `--bg-obsidian: #07090d`, `--bg-elevated: #0d1118`, `--bg-surface: #131924`, `--border-hairline: rgba(255, 255, 255, 0.09)`, `--ink-primary: #f4f6fa`, `--ink-muted: #94a3b8`, `--accent-steward: #ff6b2b`, `--accent-substrate: #38bdf8`, `--accent-verified: #10b981`.
- Typography: `Be Vietnam Pro` (`400, 500, 600, 700`, `latin` + `vietnamese`) + `JetBrains Mono` (`400, 500`, `latin` + `vietnamese`), headline `clamp(2.25rem, 4.4vw, 4.5rem)`, `line-height >= 1.08`, `-0.025em` tracking for clean Vietnamese diacritics.

## 5. Verification Gate

1. `bun install` (clean lockfile, Next `16.5.1`, ESLint `^9.39.5`, TypeScript `5.9.3`, Zod `4.6.7`, Three `0.187.0`).
2. `bun run typecheck` (`tsc --noEmit`), `bun run lint` (`eslint src test`), `bun run test` (`bun test test/`), `bun run build` (`next build` Vercel target).
3. `bun run test:e2e` (`playwright test` against running `next start` at `1440x900` and `390x844` across `/en`, `/vi`, `/en/steward`, `/vi/steward`, `/en/substrate`, `/vi/substrate`, `/` redirect, plus `prefers-reduced-motion`).
4. Live `git push` and `vercel --prod` remain explicitly owner-gated.
