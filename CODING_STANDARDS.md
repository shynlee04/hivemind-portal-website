# CODING_STANDARDS.md

## 1. Deep Modules & Narrow Seams (`CS-ARCH`, `CS-SEAM`)

- Every domain capability lives behind a typed module seam under `src/modules/<module-name>/index.ts` (see `AGENTS.md` and `src/modules/AGENTS.md`).
- Route files under `src/app/[locale]/**` are thin Server Component composition shells that call module seams and pass typed props to UI components.
- Never scatter copy strings, product versions, install commands, media file paths, or external URLs across components: copy comes from `LocaleDictionaryModule`, versions/Harnesses/URLs from `EcosystemModule`, and media paths from `MediaCatalogModule`.
- Keep modules and components well below `1,000` LOC (target `300–700` LOC; split cohesive CSS or subcomponents before crossing `1,000` LOC).
- Keep home styles in the hero/orchestration, media/compliance and install/ledger CSS modules. Share `.band-head-row` through `src/app/globals.css`. Keep the Steward showcase styles in `src/components/steward/steward-showcase.module.css`.

## 2. Boundary Validation & Total Types (`CS-TYPE`, `CS-SEC`)

- Validate locale inputs (`"en" | "vi"`) and dictionary payloads with Zod `4.6.7` (`PortalDictionarySchema` using `z.strictObject`) at module boundaries.
- Strict TypeScript (`bun run typecheck` with `strict: true`, `noUncheckedIndexedAccess: true`); no `any`, `@ts-ignore`, or `@ts-expect-error`.
- External links (`target="_blank"`) include `rel="noopener noreferrer"`.
- Zero invented claims, metrics, or unverified dependencies (`test/banned-claims.test.ts`).
- Check `hmoc-steward-acp@0.8.0` against [the release contract](.planning/SPEC.md#steward-release-contract). Derive the OpenCode V2 `2.5.1` baseline, 3 runtime dependencies, 61 protected anchors, 13 exact home tails, HOL score and five harness layouts from `PRODUCTS.steward` and `HARNESSES`. Keep the GitHub mirror read-only.
- Describe `ACP-V2-47` as capability-gated TUI/GUI parity over `@opencode/plugin/rpc`. Do not present disabled actions as available. Keep `createStewardAcpPlugin`, `0o700`/`0o600` per-account vault permissions, the `"same-provider-auto"` SSE MCP option and the text-only input boundary consistent in both locales.
- Keep the published `hivemind-substrate@0.2.0-beta.1` distinct from `Epic E4.6 Rev 2.1`. Never turn `ROADMAP_ITEMS` (`docs`, `storybook`, `discord`, `blog`) into stub links or routes.

## 3. Observable Behavioral Tests (`CS-TEST`)

- Unit tests in `test/*.test.ts` exercise public module seams with independent expectations. Check localized shot captions, the HOL AI Plugin Scanner result (`100/100`, 0 findings), diagnostics, migration responses and install commands. Preserve the WebGL fallback and HTML language checks in `test/edge-regressions.test.ts`.
- Real-browser verification (`bun run test:e2e`) checks all statically generated routes at desktop (`1440x900`) and mobile (`390x844`) for zero console/page/network errors, loaded images (`complete && naturalWidth > 0`), zero horizontal overflow, interactive state changes, and `prefers-reduced-motion` compliance.

## 4. Visual, Three.js & Accessibility Discipline

- Follow ADR-002, **Architectural Daylight & Obsidian Instrument** ([direction v3](.taste-skill/direction.json)). Alternate daylight canvas `#F5F6F8` with white studio sheets `#FFFFFF`. Use architectural ink `#0A0D14` and blueprint cobalt `#2341E6`. Reserve matte obsidian `#0B0E14` for instrument bands, captures and the footer. Use `#0E8259` for OK and `#C93629` for warnings. No violet, purple or lavender.
- Use `Bricolage Grotesque` for single-color headings, `Plus Jakarta Sans` for body copy and `IBM Plex Mono` for code, commands and terminals. Check `en` and `vi` at `1440px`, `768px` and `390px` for clipping or overlapping diacritics.
- Client-side Three.js scenes (`src/components/visuals/hero-topology.tsx`) must mount client-only, cap `devicePixelRatio <= 2`, pause via `IntersectionObserver` when off-screen, dispose WebGL geometries/materials/renderers on unmount, and render an interactive 2D SVG fallback when `prefers-reduced-motion: reduce` is active or WebGL is unavailable.
- Every image is served from `public/media/` through `MediaCatalogModule` with localized alt text from `LocaleDictionaryModule`.
