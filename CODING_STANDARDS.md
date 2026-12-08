# CODING_STANDARDS.md

## 1. Deep Modules & Narrow Seams (`CS-ARCH`, `CS-SEAM`)

- Every domain capability lives behind a typed module seam under `src/modules/<module-name>/index.ts` (see `AGENTS.md` and `src/modules/AGENTS.md`).
- Route files under `src/app/[locale]/**` are thin Server Component composition shells that call module seams and pass typed props to UI components.
- Never scatter copy strings, product versions, install commands, media file paths, or external URLs across components: copy comes from `LocaleDictionaryModule`, versions/Harnesses/URLs from `EcosystemModule`, and media paths from `MediaCatalogModule`.
- Keep modules and components well below `1,000` LOC (target `300–700` LOC; split cohesive CSS or subcomponents before crossing `1,000` LOC).

## 2. Boundary Validation & Total Types (`CS-TYPE`, `CS-SEC`)

- Validate locale inputs (`"en" | "vi"`) and dictionary payloads with Zod `4.6.7` (`PortalDictionarySchema` using `z.strictObject`) at module boundaries.
- Strict TypeScript (`bun run typecheck` with `strict: true`, `noUncheckedIndexedAccess: true`); no `any`, `@ts-ignore`, or `@ts-expect-error`.
- External links (`target="_blank"`) include `rel="noopener noreferrer"`.
- Zero invented claims, metrics, or unverified dependencies (`test/banned-claims.test.ts`).

## 3. Observable Behavioral Tests (`CS-TEST`)

- Unit tests in `test/*.test.ts` exercise public module seams with independently written expectations (`locale-dictionary`, `ecosystem`, `command-console`, `trace-explorer`, `media-catalog`, `banned-claims`).
- Real-browser verification (`bun run test:e2e`) checks all statically generated routes at desktop (`1440x900`) and mobile (`390x844`) for zero console/page/network errors, loaded images (`complete && naturalWidth > 0`), zero horizontal overflow, interactive state changes, and `prefers-reduced-motion` compliance.

## 4. Visual, Three.js & Accessibility Discipline

- Follow the **Precision Dark Control Plane** direction (`.taste-skill/direction.json`, [`.planning/SPEC.md`](.planning/SPEC.md) §4): obsidian ground (`#07090D`), signal copper (`#FF6B2B`), precision cyan (`#38BDF8`), emerald (`#10B981`), `Be Vietnam Pro` + `JetBrains Mono`.
- Every headline fits cleanly at `1440px`, `768px`, and `390px` in both `en` and `vi` with `line-height >= 1.08` so Vietnamese diacritics never clip or collide.
- Client-side Three.js scenes (`src/components/visuals/hero-topology.tsx`) must mount client-only, cap `devicePixelRatio <= 2`, pause via `IntersectionObserver` when off-screen, dispose WebGL geometries/materials/renderers on unmount, and render an interactive 2D SVG fallback when `prefers-reduced-motion: reduce` is active or WebGL is unavailable.
- Every image is served from `public/media/` through `MediaCatalogModule` with localized alt text from `LocaleDictionaryModule`.
