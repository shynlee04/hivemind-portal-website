# GLOSSARY: Hivemind Portal (`hivemind-portal-website`)

Use these terms in both portal locales. See the [module glossary](src/modules/GLOSSARY.md) for implementation types and the [release plan](.planning/PLAN-0.8.0.md) for the source of the Steward claims.

## Ecosystem Products

- **Hivemind:** Umbrella name for the two independent OpenCode V2 plugins below.
- **Steward (`hmoc-steward-acp@0.8.0`):** MIT-licensed plugin with 3 runtime dependencies. It integrates external coding agents as native providers, models, efforts and `subagent` delegates. Its OpenCode V2 baseline is `2.5.1`.
- **Substrate (`hivemind-substrate`):** Local-first, out-of-repo control plane and cross-harness memory plugin (`0.2.0-beta.1` published on npm; `Epic E4.6 Rev 2.1` live preview evidenced in Desktop screenshots).

## Steward Terms

- **Harness:** An external coding agent that Steward connects over ACP v1. The five baselines are `devin 3000.16.16`, Antigravity (`agy 1.5.30`), `claude-acp 0.117.1`, `cursor 2026.12.10` / Grok Build and `github-copilot-acp 1.0.125 / 1.580.1`.
- **Harness-as-Model:** OpenCode owns root and child sessions, transcripts, diffs and permissions. Each harness runs as a native provider (`<provider>/<model>#<effort>`). The input boundary is text-only.
- **Provider RPC:** `createStewardAcpPlugin` is the server factory. The TUI's `/acp-harnesses` and the Desktop GUI's Settings > ACP Harnesses share 19 methods and the `providers.changed` event through `@opencode/plugin/rpc`. `ACP-V2-47` capability-gated TUI/GUI parity means both clients keep unsupported actions disabled.
- **Per-account vault:** Each harness account has its own credential store. Directories use `0o700` and files use `0o600`. The [harness layouts](src/modules/GLOSSARY.md#harness-baselines-and-vault-layouts) vary by provider.
- **Zero-Setup Startup Discovery:** Bounded `session/new` probe with zero `session/prompt` frames and zero silent vendor auth handshakes (`HMOC_STEWARD_STARTUP_DISCOVERY=off` per-process bypass).
- **ForeignPermissionMediator:** Enforces 61 `PROTECTED_PERMISSION_ANCHORS` and 13 `PROTECTED_HOME_EXACT_TAILS` even under `*:* allow`. It saves literal `shell` commands and `${origin}/*` for `webfetch`, and routes permission requests from `ses_fsub*` children to the host.
- **HOL scan:** HOL AI Plugin Scanner scored Steward `100/100` (0 findings).
- **Loopback `opencode_subagent` bridge:** A primary harness can dispatch OpenCode roles in `.opencode/agents/*.md` through an authenticated SSE MCP bridge. `"same-provider-auto"` is a `harnesses.<id>.bridge` option.

## Substrate Terms

- **Out-of-Repo Control Plane (`~/.hivemind/`):** External storage (`control-plane.sqlite` at `user_version = 4`, `vectors.sqlite` `384`-dim `int8` MemPalace across `8` Palace Halls) keeping zero clutter inside tracked Git repositories.
- **4-Tool Cross-Platform MCP:** Strict MCP surface exposed by the `127.0.0.1` loopback daemon (`DAEMON_API_VERSION = 2`): `hivemind_orient`, `hivemind_search`, `hivemind_traverse`, `hivemind_record`.
- **3-Tab Desktop Control Center (`Epic E4.6 Rev 2.1`):** Rebuilt Substrate tabs: `1:Trajectory` (active-session timeline + `Related Cross-Harness Activity`), `2:Map` (interactive visual canvas with `same branch` edges), and `3:Setup` (installed harnesses, local vector embedder, 4-skill pack).
- **Click-to-`@ Mention` (`ComposerNote`) & `ComposerPill`:** One-click chip attaching any session, turn, subagent, or map node into OpenCode's composer, paired with 6-signal context-fatigue recovery actions.

## Portal & Visual Terms

- **Architectural Daylight & Obsidian Instrument:** [ADR-002](.planning/architecture/ADR-002-architectural-daylight-and-obsidian-instrument.md) pairs daylight `#F5F6F8` and white `#FFFFFF` sheets with ink `#0A0D14` and cobalt `#2341E6`. Obsidian `#0B0E14` frames captures, consoles and the footer. `Bricolage Grotesque` sets headlines, `Plus Jakarta Sans` sets body copy and `IBM Plex Mono` sets code and terminal text.
- **HeroTopology:** Three.js `0.187.0` renders a three-tier isometric ACP stack. An interactive CAD SVG replaces WebGL for reduced motion or unavailable WebGL.
- **Portal media (`MediaCatalogModule`):** 17 assets under `public/media/` comprise 6 infographics, 3 Steward assets (2 TUI captures and the `v080-rpc-vault` plate), 7 Substrate Desktop screenshots and 1 Open Graph card.
- **Planned Roadmap (`ROADMAP_ITEMS`):** Post-completion items (`docs`, `storybook`, `discord`, `blog`) shown on the portal without broken routes or premature claims.
