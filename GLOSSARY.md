# GLOSSARY: Hivemind Portal (`hivemind-portal-website`)

Root shared vocabulary for `hivemind-portal-website`. Module-specific implementation terms live in [`src/modules/GLOSSARY.md`](src/modules/GLOSSARY.md). Product terms come from verified source repositories (`hmoc-steward-acp@0.7.1` and `hivemind-substrate` `0.2.0-beta.1` / `Epic E4.6 Rev 2.1`); do not invent synonyms.

## Ecosystem Products

- **Hivemind:** Umbrella name for the two independent OpenCode V2 plugins below.
- **Steward (`hmoc-steward-acp@0.7.1`):** MIT-licensed OpenCode V2 plugin (`3` runtime dependencies) that integrates external coding agents over ACP as native OpenCode providers, models, efforts, and `subagent` delegates.
- **Substrate (`hivemind-substrate`):** Local-first, out-of-repo control plane and cross-harness memory plugin (`0.2.0-beta.1` published on npm; `Epic E4.6 Rev 2.1` live preview evidenced in Desktop screenshots).

## Steward Terms

- **Harness:** An external coding agent bridged by Steward over ACP v1: `devin`, `antigravity`, `claude-acp`, `cursor` (Cursor / Grok Build `2.x`), and `github-copilot-acp`.
- **Harness-as-Model:** Steward `0.7.x` model where OpenCode owns root/child sessions, transcripts, diffs, and permissions while each Harness executes as a native provider (`<provider>/<model>#<effort>`).
- **Zero-Setup Startup Discovery:** Bounded `session/new` probe with zero `session/prompt` frames and zero silent vendor auth handshakes (`HMOC_STEWARD_STARTUP_DISCOVERY=off` per-process bypass).
- **ForeignPermissionMediator:** Host-mediated permission bridge enforcing `48` `PROTECTED_PERMISSION_ANCHORS` (`.env`, `.ssh`, `.aws`, credentials) over `*:* allow`, exact-literal `shell` saves, `${origin}/*` `webfetch` saves, and Mode-B `ses_fsub*` child ask routing.
- **Loopback `opencode_subagent` MCP Bridge:** Scoped per-harness loopback bridge (`harnesses.<id>.bridge`) enabling a primary Harness session (e.g., `antigravity/gemini-4-neon#xhigh`) to dispatch OpenCode `.opencode/agents/*.md` roles and parallel subagents.

## Substrate Terms

- **Out-of-Repo Control Plane (`~/.hivemind/`):** External storage (`control-plane.sqlite` at `user_version = 4`, `vectors.sqlite` `384`-dim `int8` MemPalace across `8` Palace Halls) keeping zero clutter inside tracked Git repositories.
- **4-Tool Cross-Platform MCP:** Strict MCP surface exposed by the `127.0.0.1` loopback daemon (`DAEMON_API_VERSION = 2`): `hivemind_orient`, `hivemind_search`, `hivemind_traverse`, `hivemind_record`.
- **3-Tab Desktop Control Center (`Epic E4.6 Rev 2.1`):** Rebuilt Substrate tabs: `1:Trajectory` (active-session timeline + `Related Cross-Harness Activity`), `2:Map` (interactive visual canvas with `same branch` edges), and `3:Setup` (installed harnesses, local vector embedder, 4-skill pack).
- **Click-to-`@ Mention` (`ComposerNote`) & `ComposerPill`:** One-click chip attaching any session, turn, subagent, or map node into OpenCode's composer, paired with 6-signal context-fatigue recovery actions.

## Portal & Visual Terms

- **Precision Dark Control Plane:** Portal visual direction (`.taste-skill/direction.json` v2): obsidian `#07090D`, copper `#FF6B2B`, cyan `#38BDF8`, emerald `#10B981`, `Be Vietnam Pro` + `JetBrains Mono`.
- **HeroTopology:** Client-only Three.js `0.187.0` 3D ACP constellation with `IntersectionObserver` pause and deterministic 2D SVG fallback under `prefers-reduced-motion: reduce` or missing WebGL.
- **Infographic & Substrate Media (`MediaCatalogModule`):** Typed catalog (`public/media/{infographics,substrate,brand}/`) verified on disk against `test/media-catalog.test.ts`.
- **Planned Roadmap (`ROADMAP_ITEMS`):** Post-completion items (`docs`, `storybook`, `discord`, `blog`) shown on the portal without broken routes or premature claims.
