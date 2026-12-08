# hivemind-portal-website

Bilingual (`en` / `vi`) public launch showcase for **Hivemind**, two independent plugins for OpenCode V2 (`>=2.1.4 <3`, baseline `2.4.5`):

- **Steward** ([`hmoc-steward-acp@0.7.1`](https://www.npmjs.com/package/hmoc-steward-acp)): Native Harness-as-Model ACP integration for `devin`, `antigravity`, `claude-acp`, `cursor` (Cursor / Grok Build `2.x`), and `github-copilot-acp` with `3` runtime deps, `48` protected permission anchors, multi-account `/connect`, and loopback `opencode_subagent` orchestration.
- **Substrate** ([`hivemind-substrate`](https://www.npmjs.com/package/hivemind-substrate)): Out-of-repo `~/.hivemind/` control plane (`0.2.0-beta.1` on npm + `Epic E4.6 Rev 2.1` live preview) featuring `1:Trajectory`, `2:Map`, `3:Setup`, Click-to-`@ Mention` `ComposerNote` chips, `8`-Hall MemPalace vectors, and strict 4-tool MCP.

Live target: [hivemind-portal.vercel.app](https://hivemind-portal.vercel.app)

## Develop & Verify

```sh
bun install          # Next 16.5.1, React 19.3.1, Zod 4.6.7, Three 0.187.0
bun run dev          # http://localhost:3000/en
bun run test         # bun test test/ (seams, media catalog, banned claims)
bun run typecheck    # tsc --noEmit
bun run lint         # eslint src test
bun run build        # next build (Vercel production target)
bun run test:e2e     # playwright test against next start (1440x900 & 390x844)
```

- Copy & alt text live in `src/modules/locale-dictionary/{en,vi}.json` (Zod-validated via `schema.ts`).
- Versions, 5 Harnesses, links, and install plan live in `src/modules/ecosystem/index.ts`.
- Verified visual assets live under `public/media/{infographics,substrate,brand}/` via `src/modules/media-catalog/index.ts`.
- Official Docs, Storybook, Community Discord, and Blog are scoped to the post-completion roadmap.
