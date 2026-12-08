# Triage convention

No ad-hoc triage label taxonomy is used in `hivemind-portal-website`. State is expressed cleanly through issue open/closed status, `Blocked by` references, and explicit human-gate comments:

| Intent | Representation |
|---|---|
| `ready-for-agent` | Open issue/workstream with all dependencies resolved and grounded in `.planning/SPEC.md` |
| `ready-for-human` | Explicit comment naming the human gate (visual UAT, `git push`, `vercel --prod`) — never a custom label |
| `needs-info` | Comment identifying the missing source verification in `hmoc-steward-acp` or `hivemind-substrate` |
| `wontfix` | Built-in `wontfix` label for out-of-scope requests (e.g., premature CMS, unapproved roadmap features) |

Do not invent new workflow labels without coordinator approval.
