# `src/modules/` Glossary

Bounded-context implementation types owned by `src/modules/`:

- **`PortalDictionary` (`locale-dictionary/schema.ts`):** Zod `4.6.7`-validated `en`/`vi` UI copy structure covering navigation, metadata, home hero topology labels, compliance comparison, orchestration explorer, infographics, Substrate preview, Steward page, Substrate page, and footer roadmap labels.
- **`HarnessSpec` (`ecosystem/index.ts`):** Typed descriptor for one of Steward `0.7.1`'s five active ACP Harnesses (`id`, `providerId`, `delegateAgent`, `configAliases`, `resolutionOrder`, `baseline`, `vendorSignIn`, `sampleRef`).
- **`InstallStep` (`ecosystem/index.ts`):** Ordered CLI (`shell`), `opencode.json` (`json`), or TUI (`tui`) step emitted deterministically by `buildInstallPlan(plugins, scope)`.
- **`RoadmapItemId` (`ecosystem/index.ts`):** Explicit post-completion scope-guard union (`"docs" | "storybook" | "discord" | "blog"`), always tagged `status: "planned"`.
- **`CommandAnswer` (`command-console/index.ts`):** Discriminated union of simulated `0.7.1` responses (`cli-check`, `cli-diagnostics`, `cli-project`, `tui-harnesses`, `tui-connect`, `tui-compact`, `subagent`, `config-snippet`, `env-bypass`, `safe-disable`, `retired-migration`, `unknown`).
- **`SessionTrajectoryPackage` (`trace-explorer/index.ts`):** Substrate `Epic E4.6` view model containing `TurnAnchorItem[]`, `TaskDispatchItem[]`, `CrossHarnessActivity[]`, `MapGraphNode[]`, `MapGraphEdge[]`, and `McpToolSample[]` for the 4 MCP tools.
- **`ComposerMentionResult` (`trace-explorer/index.ts`):** Formatted Click-to-`@ Mention` `ComposerNote` chip (`chipLabel`, `meta`, newline-preserved `text`) returned by `formatComposerMention(itemId, locale)`.
- **`MediaAsset` (`media-catalog/index.ts`):** Typed static asset entry (`id`, `path`, `width`, `height`, `aspectRatio`) backed by files on disk in `public/media/`.
