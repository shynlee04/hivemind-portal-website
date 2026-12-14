# Artifacts: paths and naming

Read this before creating or locating any planning artifact in `hivemind-portal-website`.

| Artifact | Path | Purpose |
|---|---|---|
| Product & launch overview | `.planning/PROJECT.md` | High-level bilingual site summary and authoritative anchors |
| Milestone roadmap | `.planning/ROADMAP.md` | Release history (R1/R2) and explicit `ROADMAP_ITEMS` post-completion scope guard |
| `0.8.0` upgrade plan | `.planning/PLAN-0.8.0.md` | Execution plan for `hmoc-steward-acp@0.8.0` (OpenCode V2 `2.5.1`, `3` runtime deps, `@opencode/plugin/rpc`, `createStewardAcpPlugin`, `ACP-V2-47` capability-gated TUI/GUI parity, `61` `PROTECTED_PERMISSION_ANCHORS` + `13` `PROTECTED_HOME_EXACT_TAILS`, `0o700`/`0o600` per-account vaults, `"same-provider-auto"` SSE MCP bridge, HOL `100/100` / `0` findings, text-only boundary, read-only GitHub mirror `github.com/shynlee04/hmoc-steward-acp`, 5-harness pins `devin 3000.16.16`, `agy 1.5.30`, `claude-acp 0.117.1`, `cursor 2026.12.10` / Grok Build, `github-copilot-acp 1.0.125 / 1.580.1`) while preserving Substrate `0.2.0-beta.1` / `Epic E4.6 Rev 2.1` |
| Canonical product spec | `.planning/SPEC.md` | Grounded capabilities, routes, requirements (`HP-*`, `ST-*`, `SU-*`, `I18N-01`, `CL-01`, `MED-01`), `StewardV080Showcase` (`080-rpc-and-multi-account-vault.png`), `ADR-002` art direction, `ROADMAP_ITEMS` scope guard, and owner-gated `git push` / `vercel --prod` verification gates |
| Current project state | `.planning/STATE.md` | Live position, `ROADMAP_ITEMS` scope guard, and owner-gated `git push` / `vercel --prod` release gate |
| Architecture decisions | `.planning/architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md` | Active visual design decision (`ADR-002` **Architectural Daylight & Obsidian Instrument**: `#F5F6F8`, `#FFFFFF`, `#0A0D14`, `#2341E6`, `#0B0E14`, `#0E8259`, `#C93629`; `Bricolage Grotesque`, `Plus Jakarta Sans`, `IBM Plex Mono`; zero violet/purple) |
| Visual direction | `.taste-skill/direction.json` | `v3` `ADR-002` palette, typography, 17-asset media manifest anchors (including `public/media/steward/080-rpc-and-multi-account-vault.png`), and `ROADMAP_ITEMS` live-vs-planned scope guard |
| Root steering & structure | `AGENTS.md`, `CODING_STANDARDS.md`, `GLOSSARY.md`, `STRUCTURE.md` | Repo rules, engineering standards, shared domain vocabulary, and module/file inventory |
| Module guidance | `src/modules/AGENTS.md`, `src/modules/GLOSSARY.md` | Module-seam invariants, dependency boundaries, and implementation terms |
| Workflow conventions | `docs/agents/*.md`, `.agents/{rules,skills}.json` | Artifacts, domain boundaries, issue tracking, triage, and 5-role agent routing |
