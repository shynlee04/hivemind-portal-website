# PROJECT: `hivemind-portal-website`

Bilingual (`en` / `vi`) public showcase for the **Hivemind** OpenCode V2 ecosystem (`https://hivemind-portal.vercel.app`, Next.js `16.5.1` App Router, static `en`/`vi` generation, zero CMS):

- **Steward (`hmoc-steward-acp@0.7.1`):** MIT-licensed OpenCode V2 plugin bringing five active ACP Harnesses (`devin`, `antigravity`, `claude-acp`, `cursor`, `github-copilot-acp`) into OpenCode as native providers, models, efforts, and `subagent` delegates with host-mediated permissions (`48` protected anchors) and `/connect` multi-account isolation.
- **Substrate (`hivemind-substrate@0.2.0-beta.1` + live `Epic E4.6 Rev 2.1` preview):** Out-of-repo control plane (`~/.hivemind/`) with `control-plane.sqlite` (`user_version = 4`), `vectors.sqlite` (`384`-dim `int8` MemPalace), strict 4-tool MCP (`hivemind_orient`, `hivemind_search`, `hivemind_traverse`, `hivemind_record`), and rebuilt 3-tab Desktop Control Center (`1:Trajectory`, `2:Map`, `3:Setup`) with universal Click-to-`@ Mention`.

Authoritative spec: [`.planning/SPEC.md`](SPEC.md). Architecture decision: [`.planning/architecture/ADR-001-precision-dark-control-plane-and-v071-alignment.md`](architecture/ADR-001-precision-dark-control-plane-and-v071-alignment.md).
