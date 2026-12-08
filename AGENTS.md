# AGENTS.md — `hivemind-portal-website`

## Purpose & Scope

Bilingual (`en` / `vi`) Vercel-ready public showcase for the Hivemind OpenCode V2 ecosystem: home `/[locale]`, `/[locale]/steward` (`hmoc-steward-acp@0.7.1`), and `/[locale]/substrate` (`hivemind-substrate@0.2.0-beta.1` + live `Epic E4.6 Rev 2.1` preview).

Read [`.planning/SPEC.md`](.planning/SPEC.md), [`CODING_STANDARDS.md`](CODING_STANDARDS.md), [`GLOSSARY.md`](GLOSSARY.md), and [`STRUCTURE.md`](STRUCTURE.md) before modifying code. Every capability claim, version, CLI flag, Harness ID, and screenshot must trace to verified source artifacts (`hivemind-steward-oc-devin-dev`, read-only `hivemind-substrate` `Epic E4.6`, or `.planning/launch-0.7.0/`).

## Commands

```sh
bun install             # Next 16.5.1, React 19.3.1, Zod 4.6.7, Three 0.187.0
bun run test            # bun test test/ (module seams, media catalog, banned claims)
bun run typecheck       # tsc --noEmit
bun run lint            # eslint src test
bun run build           # next build (Vercel production target)
bun run test:e2e        # playwright test against next start (1440x900 & 390x844)
```

## Architecture & Modules (one seam each)

| Module | Public Seam | Owns |
| :--- | :--- | :--- |
| `LocaleDictionaryModule` | `src/modules/locale-dictionary/index.ts` | Zod `4.6.7`-validated `en`/`vi` copy (`schema.ts`, `{en,vi}.json`) and recursive parity verification (`verifyDictionaryParity`). |
| `EcosystemModule` | `src/modules/ecosystem/index.ts` | `PRODUCTS` (`0.7.1` / `0.2.0-beta.1` + `Epic E4.6 Rev 2.1`), `HARNESSES` (5 active Harnesses), `LINKS`, `ROADMAP_ITEMS`, and `buildInstallPlan`. |
| `CommandConsoleModule` | `src/modules/command-console/index.ts` | Steward `0.7.1` CLI/TUI/subagent command simulator (`answers.ts`) plus migration guidance for retired `0.6.x` commands. |
| `TraceExplorerModule` | `src/modules/trace-explorer/index.ts` | Substrate `E4.6` trajectory turns, `Related Cross-Harness Activity`, `@ Mention` `ComposerNote` simulator, `2:Map` nodes/edges, and 4-tool MCP samples. |
| `MediaCatalogModule` | `src/modules/media-catalog/index.ts` | Typed manifest of `public/media/{infographics,substrate,brand}/` verified against disk by `test/media-catalog.test.ts`. |

Routes under `src/app/[locale]/` are thin Server Component composition shells. Interactive UI lives under `src/components/{home,steward,substrate,visuals}/`. Art direction: `.taste-skill/direction.json` (`precision-dark-control-plane`, Three.js constellation + 2D SVG fallback).

## Non-Negotiable Rules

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
