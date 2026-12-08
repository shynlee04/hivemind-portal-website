# ADR-001: Precision Dark Control Plane & `0.7.1` / `E4.6` Alignment

- **Status:** Accepted (`2026-12-08`)
- **Context:** The `2026-10-22` portal (`one-motif` orange SVG-only direction advertising `hmoc-steward-acp@0.4.0`) predated `hmoc-steward-acp@0.7.1`, the 5-Harness expansion, the `hivemind-substrate` `Epic E4.6 Rev 2.1` 3-tab desktop revamp, and Next `16.4.2` `SecurityFatalError` build regressions.
- **Decision:**
  1. **Framework & Dependency Baseline:** Upgrade to `next@16.5.1`, `react@19.3.1`, `react-dom@19.3.1`, `zod@4.6.7`, `lucide-react@1.88.0`, `three@0.187.0`, `typescript@5.9.3` (`<6.1.0` per ESLint peer bounds), `eslint@^9.39.5`, `eslint-config-next@16.5.1`, and `@playwright/test@1.65.2`. Configure `next.config.mjs` with `reactStrictMode: true` and `images.formats: ["image/avif", "image/webp"]`.
  2. **Visual Direction (`Precision Dark Control Plane`):** Replace the orange hex-only motif with an obsidian-ground (`#07090D`), signal-copper (`#FF6B2B` Steward), precision-cyan (`#38BDF8` Substrate), and emerald (`#10B981` verified) palette, paired with `Be Vietnam Pro` (`latin` + `vietnamese`) and `JetBrains Mono`.
  3. **3D Constellation + Deterministic Fallback (`src/components/visuals/hero-topology.tsx`):** Render the hero ACP orchestration graph in Three.js WebGL (client-only, `dpr <= 2`, `IntersectionObserver` pause, explicit geometry/material/renderer disposal), falling back automatically to an interactive 2D SVG topology graph under `prefers-reduced-motion: reduce` or missing WebGL support.
  4. **Five Deep Domain Seams (`src/modules/`):**
     - `LocaleDictionaryModule` (`schema.ts`, `index.ts`, `{en,vi}.json`): Zod v4 validated copy with 100% recursive key and array-length parity.
     - `EcosystemModule` (`index.ts`): Single owner of `PRODUCTS` (`0.7.1`, `0.2.0-beta.1` / `Epic E4.6 Rev 2.1`), `HARNESSES` (5 active Harnesses), `LINKS`, `ROADMAP_ITEMS`, and `buildInstallPlan`.
     - `CommandConsoleModule` (`index.ts`, `answers.ts`): Simulator for `0.7.1` CLI/TUI/subagent commands plus migration responses for retired `0.6.x` commands.
     - `TraceExplorerModule` (`index.ts`): Substrate `E4.6` trajectory, `Related Cross-Harness Activity`, `@ Mention` `ComposerNote` simulator, `2:Map` nodes/edges, and 4-tool MCP samples.
     - `MediaCatalogModule` (`index.ts`): Typed manifest of all `public/media/**` assets (`6` infographics, `7` Substrate screenshots, `1` `og-portal.png`), verified on disk by `test/media-catalog.test.ts`.
  5. **Vercel & E2E Readiness:** Configure `metadataBase` (`https://hivemind-portal.vercel.app`) with `/media/brand/og-portal.png`, static `en`/`vi` generation, and Playwright E2E checks against `next start` (`1440x900` & `390x844`). Live deployment remains owner-gated.
- **Consequences:** All domain facts, media paths, and copy stay concentrated behind tested module seams, preventing UI drift, broken images, or ungrounded claims while keeping Docs, Storybook, Discord, and Blog cleanly scoped to the post-completion roadmap.
