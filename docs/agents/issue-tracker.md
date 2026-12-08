# Issue tracker convention

`hivemind-portal-website` is a static public showcase repository. Work is tracked primarily through `.planning/SPEC.md`, `.planning/ROADMAP.md`, `.planning/STATE.md`, and Hivemind Substrate local records (`~/.hivemind/`).

## Explicit-Only GitHub Policy

- Hivemind reads `github_issue`, `labels`, `Issue:`, and `Ticket:` metadata passively into its local index.
- Never create, edit, close, or label remote GitHub issues automatically; remote tracker writes require explicit owner authorization.
- When GitHub issues are opened explicitly, apply the repository's canonical labels (`ticket`, `phase:<slug>`) and link the owning spec requirement (`HP-*`, `ST-*`, `SU-*`, `I18N-01`, `CL-01`, `MED-01`) in the issue body.
