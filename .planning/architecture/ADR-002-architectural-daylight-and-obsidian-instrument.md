# ADR-002: Architectural Daylight & Obsidian Instrument Design System

- **Status:** Accepted (supersedes visual art direction in `ADR-001` while retaining all 0.7.1 / E4.6 technical facts, 5-module seams, and late-2026 stack pins)
- **Date:** 2026-12-08

## Context

Owner review rejected the `ADR-001` dark-mode SaaS presentation (`#07090d` near-black ground, `#ff6b2b` / `#38bdf8` corner glow blobs, colored-dot monospace eyebrows on every heading, half-colored orange/cyan headlines, low-poly Three.js ball-and-stick constellation, repetitive dark rounded card grids, bright white blueprints clashing inside dark boxes, and internal status jargon such as `ENGINEERING_VERIFIED` / `UAT_PENDING` exposed in public copy).

## Decision

Abolish the dark-mode SaaS card template completely and rebuild the entire presentation layer around an **Architectural Daylight & Obsidian Instrument** studio identity:

1. **Palette & Cadence:** Crisp daylight studio ground (`#F5F6F8`), pure technical sheets (`#FFFFFF`), dense architectural ink (`#0A0D14`), international blueprint cobalt (`#2341E6`), and deliberate matte obsidian theater bands (`#0B0E14`) reserved for real macOS Desktop/TUI captures, interactive consoles, and the architectural colophon footer.
2. **Typography (Vietnamese + Latin):** `Bricolage Grotesque` for sculptural display headlines (pure ink, zero half-colored word gimmicks), `Plus Jakarta Sans` for body copy, and `IBM Plex Mono` strictly inside code, commands, and terminal frames (zero monospace eyebrows).
3. **Hero 3D Centerpiece:** Replace the low-poly sphere constellation with a frameless **3-Tier Isometric ACP Architecture Stack** in Three.js (`0.187.0`) featuring chamfered architectural slabs, orthogonal Manhattan bus conduits, animated optical pulses, WebGL pre-probe, and a matching interactive CAD 2D SVG blueprint fallback.
4. **Real Product Showcases:** Pair `/steward` and `/substrate` heroes with real Retina captures (`public/media/steward/tui-model-picker-5-harnesses.png`, `public/media/substrate/01-trajectory-cross-harness.png`), frame light-ground technical blueprints natively on white studio paper, and regenerate `public/media/brand/og-portal.png` to match.
5. **Copywriting:** Strip internal workflow codes and robotic boilerplate from `en.json` and `vi.json`, keeping natural candid founder prose with 100% verified factual accuracy.

## Verification

- `bun run typecheck`, `bun run lint`, `bun run build` (9/9 static routes)
- `bun run test` (31/31 tests, 1,845 assertions including `banned-claims.test.ts` and `edge-regressions.test.ts`)
- `bun run test:e2e` (24/24 Playwright checks across `1440x900` and `390x844`, including `390px` header and command-bar bounding-box assertions and reduced-motion SVG fallback)
- Direct visual inspection of refreshed desktop, mobile, and OG renders.
