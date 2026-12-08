# Harness, Discovery & 5-Role Agent Alignment

Read this to see how `hivemind-portal-website` bridges workspace HQ rules, skills, and the 5-role agent workflow across Antigravity (App, IDE, CLI `agy`), OpenCode V2, and peer harnesses.

## 1. Instruction & Skill Precedence

1. **Global:** `/Users/MAC/.agents/AGENTS.md` + `/Users/MAC/.agents/skills/` + `/Users/MAC/.agents/rules/`.
2. **Workspace HQ:** `/Users/MAC/Documents/coding-projects/AGENTS.md` + `/Users/MAC/Documents/coding-projects/.agents/skills/`.
3. **Project-local (closest wins):** `AGENTS.md`, `CODING_STANDARDS.md`, `GLOSSARY.md`, `STRUCTURE.md`, `docs/agents/*.md`, `src/modules/AGENTS.md`, and `.agents/{rules,skills}.json`.

## 2. Antigravity `.git`-Boundary Bridge

Because Antigravity stops walking upward at `.git`:
- `.agents/rules.json` bridges `/Users/MAC/Documents/coding-projects/AGENTS.md`.
- `.agents/skills.json` inherits `/Users/MAC/Documents/coding-projects/.agents/skills.json` and attaches relevant OpenCode/ACP/Harness reference skills (`opencode-v2-build-and-plugin-sdk`, `opencode-v2-client-platform`, `acp-v1-protocol`, `acp-v2-protocol`, `antigravity-cli-and-acp-harness`, `devin-cli-and-acp-harness`).
- Global skills (`ultra-mode`, `ultra-principles`, `codebase-design`, `domain-modeling`, `threejs-*`, `frontend-design`, `hivemind-project-init`, `hivemind-workflow-init`) load from `/Users/MAC/.agents/skills/`.

## 3. 5-Role Agent Routing (`Model: "inherit"`)

Per `/Users/MAC/.agents/rules/subagent-model-policy.md`, every agent, `invoke_subagent`, `/run-workflow`, and `/swarm` worker defaults to **`inherit`** (never downgrade to `flash`, `flash_lite`, or `gemini-4-hydrogen*`).

| Role | Primary Ownership |
|---|---|
| `orchestrator` | Coordination, diff reconciliation, `SPEC.md`/`STATE.md` currency, and verification gating |
| `planner` | `.planning/` specs, `ADR-*`, module seam design, and slice scoping |
| `executor` | Observable TDD implementation across `src/modules/`, `src/components/`, `src/app/`, `test/`, and `playwright/` |
| `researcher` | Read-only verification against `hivemind-steward-oc-devin-dev`, `hivemind-substrate`, and primary-source docs |
| `reviewer` | Independent multi-axis audit (code, claims, media paths, and desktop/mobile visual-craft rubric) |

## 4. Hivemind MCP & Verification Gates

- Use the 4 cross-platform MCP tools (`hivemind_orient`, `hivemind_search`, `hivemind_traverse`, `hivemind_record`) for live index orientation and checkpointing.
- **Engineering & Browser Gate:** `bun install`, `bun run typecheck`, `bun run lint`, `bun test`, `bun run build`, and `bun run test:e2e`.
- **Hard Gates:** Never run `git push` or `vercel --prod` without explicit owner authorization.
