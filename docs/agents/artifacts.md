# Artifacts: paths and naming

Read this before creating or locating any planning artifact in `hivemind-portal-website`.

| Artifact | Path | Purpose |
|---|---|---|
| Product & launch overview | `.planning/PROJECT.md` | High-level bilingual site summary and authoritative anchors |
| Milestone roadmap | `.planning/ROADMAP.md` | Release history (R1/R2) and explicit post-completion roadmap scope guard |
| Canonical product spec | `.planning/SPEC.md` | Grounded capabilities, routes, requirements (`HP-*`, `ST-*`, `SU-*`, `I18N-01`, `CL-01`, `MED-01`), art direction, and verification gates |
| Current project state | `.planning/STATE.md` | Live position, scope guard, and deployment gate |
| Architecture decisions | `.planning/architecture/ADR-*.md` | Recorded design decisions (`ADR-001` Precision Dark Control Plane & `0.7.1`/`E4.6` alignment) |
| Visual direction | `.taste-skill/direction.json` | Palette, typography, media manifest anchors, and live-vs-planned scope guard |
| Root steering & structure | `AGENTS.md`, `CODING_STANDARDS.md`, `GLOSSARY.md`, `STRUCTURE.md` | Repo rules, engineering standards, shared domain vocabulary, and module/file inventory |
| Module guidance | `src/modules/AGENTS.md`, `src/modules/GLOSSARY.md` | Module-seam invariants, dependency boundaries, and implementation terms |
| Workflow conventions | `docs/agents/*.md`, `.agents/{rules,skills}.json` | Artifacts, domain boundaries, issue tracking, triage, and 5-role agent routing |
