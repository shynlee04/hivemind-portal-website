# AGENTS.md — `hivemind-portal-website`

## Scope

Bilingual (`en` / `vi`) Vercel-ready public showcase for the Hivemind OpenCode V2 ecosystem. The home route is `/[locale]`. The Steward route `/[locale]/steward` covers `hmoc-steward-acp@0.8.0` on OpenCode V2 `2.5.1`. On `/[locale]/substrate`, distinguish the published `hivemind-substrate@0.2.0-beta.1` from the `Epic E4.6 Rev 2.1` preview.

## Context

Read [`.planning/SPEC.md`](.planning/SPEC.md), [`CODING_STANDARDS.md`](CODING_STANDARDS.md), [`GLOSSARY.md`](GLOSSARY.md), and [`STRUCTURE.md`](STRUCTURE.md) before modifying code. Check claims, CLI flags, harness pins and captions against the [release plan](.planning/PLAN-0.8.0.md) and the source artifacts named in the spec. Treat [Steward on GitHub](https://github.com/shynlee04/hmoc-steward-acp) as a read-only mirror.

## Local Commands

```sh
bun install             # Next 16.5.1, React 19.3.1, Zod 4.6.7, Three 0.187.0
bun run test            # bun test test/ (module seams, media catalog, banned claims)
bun run typecheck       # tsc --noEmit
bun run lint            # eslint src test
bun run build           # next build (Vercel production target)
bun run test:e2e        # playwright test against next start (1440x900 & 390x844)
```

## Repository Map

| Module | Public Seam | Owns |
| :--- | :--- | :--- |
| `LocaleDictionaryModule` | `src/modules/locale-dictionary/index.ts` | Zod `4.6.7`-validated `en`/`vi` copy (`schema.ts`, `{en,vi}.json`) and recursive parity verification (`verifyDictionaryParity`). |
| `EcosystemModule` | `src/modules/ecosystem/index.ts` | `PRODUCTS`, `HARNESSES` (five baselines and isolation layouts), `LINKS`, `ROADMAP_ITEMS`, and `buildInstallPlan`. |
| `CommandConsoleModule` | `src/modules/command-console/index.ts` | Steward `0.8.0` CLI, TUI and subagent simulation with migration advice for `0.6.x` and `0.7.x`. |
| `TraceExplorerModule` | `src/modules/trace-explorer/index.ts` | Substrate `E4.6` trajectory turns, `Related Cross-Harness Activity`, `@ Mention` `ComposerNote` simulator, `2:Map` nodes/edges, and 4-tool MCP samples. |
| `MediaCatalogModule` | `src/modules/media-catalog/index.ts` | Typed manifest of 17 assets in `public/media/{infographics,steward,substrate,brand}/`, including `v080-rpc-vault`. |

Routes under `src/app/[locale]/` are thin Server Component composition shells. Interactive UI lives under `src/components/{home,steward,substrate,visuals}/`. Follow [ADR-002](.planning/architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md), Architectural Daylight & Obsidian Instrument, and [the visual config](.taste-skill/direction.json). Keep the isometric ACP stack and its interactive CAD SVG fallback. Use no violet or purple.

## Project Rules

- **Release claims:** Show 3 runtime dependencies, 61 `PROTECTED_PERMISSION_ANCHORS` and 13 `PROTECTED_HOME_EXACT_TAILS`. Attribute `100/100` (0 findings) to HOL AI Plugin Scanner. Keep the multimodal input boundary text-only.
- **Steward showcase:** Preserve `createStewardAcpPlugin`, `@opencode/plugin/rpc`, `ACP-V2-47` capability-gated TUI/GUI parity, `0o700` directories and `0o600` files per account, and the `"same-provider-auto"` loopback SSE MCP bridge option.
- **Scope guard:** `Official Docs`, `Storybook`, `Community Discord`, and `Engineering Blog` remain post-completion roadmap items (`ROADMAP_ITEMS`) with zero stub routes or broken links.
- **Deployment gate:** Never run `git push` or `vercel --prod` without explicit owner approval.
- **Hygiene & quality:** Update `STRUCTURE.md` on file/dir add, move, or removal. Keep every file `< 1,000` LOC. Zero unnecessary comments. Test behavior at public module seams (`test/*.test.ts`) and keep `test/banned-claims.test.ts` green.
- **Discovery & Hivemind workflow:** Bridge rules/skills via `.agents/{rules,skills}.json`; repo conventions live in `docs/agents/*.md` and `src/modules/{AGENTS,GLOSSARY}.md`.
- **Latest-version auto-alignment:** Inherit `/Users/MAC/Documents/coding-projects/AGENTS.md` latest-version governance — always keep portal showcase copy, install specs, and product metadata (`PRODUCTS`, `CommandConsoleModule`, `en`/`vi` dictionaries) synchronized to the owner's latest published/verified `hmoc-steward-acp` and `hivemind-substrate` versions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
