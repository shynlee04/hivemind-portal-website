# hivemind-portal-website

Bilingual (`en` / `vi`) public launch showcase for **Hivemind**, two independent plugins for OpenCode V2 (`>=2.1.4 <3`, baseline `2.5.1`):

- **Steward** ([`hmoc-steward-acp@0.8.0`](https://www.npmjs.com/package/hmoc-steward-acp)): Native Harness-as-Model ACP integration (`createStewardAcpPlugin`, MIT read-only mirror at [github.com/shynlee04/hmoc-steward-acp](https://github.com/shynlee04/hmoc-steward-acp)) for `devin` (`3000.16.16`), `antigravity` (`agy 1.5.30`), `claude-acp` (`0.117.1`), `cursor` (`2026.12.10` / Grok Build), and `github-copilot-acp` (`1.0.125 / 1.580.1`) with `3` runtime dependencies, official `@opencode/plugin/rpc` TUI/GUI parity (`ACP-V2-47` gated actions), `0o700` per-account isolated vaults, `61` `PROTECTED_PERMISSION_ANCHORS` + `13` `PROTECTED_HOME_EXACT_TAILS`, hardened `"same-provider-auto"` SSE loopback `opencode_subagent` MCP bridging, native `LanguageModelV3Usage` telemetry, and `100/100` (`0` findings) HOL AI Plugin Scanner verification.
- **Substrate** ([`hivemind-substrate`](https://www.npmjs.com/package/hivemind-substrate)): Out-of-repo `~/.hivemind/` control plane (`0.2.0-beta.1` on npm + `Epic E4.6 Rev 2.1` live preview) featuring `1:Trajectory`, `2:Map`, `3:Setup`, Click-to-`@ Mention` `ComposerNote` chips, `8`-Hall MemPalace vectors, and strict 4-tool MCP.

Live target: [hivemind-portal.vercel.app](https://hivemind-portal.vercel.app)

## Develop & Verify

```sh
bun install          # Next 16.5.1, React 19.3.1, Zod 4.6.7, Three 0.187.0
bun run dev          # http://localhost:3000/en
bun run test         # bun test test/ (33 unit/seam/media/banned-claims tests)
bun run typecheck    # tsc --noEmit
bun run lint         # eslint src test
bun run build        # next build (Vercel production target, 9/9 static/SSG routes)
bun run test:e2e     # playwright test against next start (25 checks at 1440x900 & 390x844)
```

- Copy & alt text live in `src/modules/locale-dictionary/{en,vi}.json` (Zod-validated via `schema.ts`).
- Versions, 5 Harnesses (+ isolation layouts), links, and install plan live in `src/modules/ecosystem/index.ts`.
- Verified visual assets (`17` files) live under `public/media/{infographics,steward,substrate,brand}/` via `src/modules/media-catalog/index.ts`.
- Design system follows `ADR-002` (**Architectural Daylight & Obsidian Instrument**, `.taste-skill/direction.json` v3).
- Official Docs, Storybook, Community Discord, and Engineering Blog remain scoped to the post-completion roadmap.
