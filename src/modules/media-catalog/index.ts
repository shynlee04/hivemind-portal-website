export type InfographicId =
  | "overview"
  | "architecture"
  | "quickstart"
  | "execution"
  | "security"
  | "cheatsheet";

export type SubstrateShotId =
  | "trajectory"
  | "single-mention"
  | "multi-mention"
  | "map-fatigue"
  | "setup"
  | "control-center"
  | "extensions";

export type StewardShotId = "tui-picker" | "tui-delegation" | "v080-rpc-vault";

export type BrandMediaId = "og-portal";

export interface MediaAsset<TId extends string = string> {
  readonly id: TId;
  readonly path: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
}

export const INFOGRAPHICS: ReadonlyArray<MediaAsset<InfographicId>> = [
  {
    id: "overview",
    path: "/media/infographics/01-harness-as-model-overview.png",
    width: 1376,
    height: 768,
    aspectRatio: "1376 / 768",
  },
  {
    id: "architecture",
    path: "/media/infographics/02-canonical-architecture-layers.png",
    width: 1376,
    height: 768,
    aspectRatio: "1376 / 768",
  },
  {
    id: "quickstart",
    path: "/media/infographics/03-zero-setup-quickstart-journey.png",
    width: 1376,
    height: 768,
    aspectRatio: "1376 / 768",
  },
  {
    id: "execution",
    path: "/media/infographics/04-root-and-subagent-execution-flow.png",
    width: 1376,
    height: 768,
    aspectRatio: "1376 / 768",
  },
  {
    id: "security",
    path: "/media/infographics/05-security-and-permission-defense.png",
    width: 1376,
    height: 768,
    aspectRatio: "1376 / 768",
  },
  {
    id: "cheatsheet",
    path: "/media/infographics/06-operator-cheat-sheet-and-surfaces.png",
    width: 1376,
    height: 768,
    aspectRatio: "1376 / 768",
  },
];

export const SUBSTRATE_SCREENSHOTS: ReadonlyArray<MediaAsset<SubstrateShotId>> = [
  {
    id: "trajectory",
    path: "/media/substrate/01-trajectory-cross-harness.png",
    width: 3248,
    height: 1992,
    aspectRatio: "3248 / 1992",
  },
  {
    id: "single-mention",
    path: "/media/substrate/02-composer-single-mention-chip.png",
    width: 3248,
    height: 1992,
    aspectRatio: "3248 / 1992",
  },
  {
    id: "multi-mention",
    path: "/media/substrate/03-composer-multi-mention-toast.png",
    width: 3248,
    height: 1992,
    aspectRatio: "3248 / 1992",
  },
  {
    id: "map-fatigue",
    path: "/media/substrate/04-map-canvas-and-fatigue-popover.png",
    width: 3248,
    height: 1992,
    aspectRatio: "3248 / 1992",
  },
  {
    id: "setup",
    path: "/media/substrate/05-setup-harnesses-embedder-skills.png",
    width: 3248,
    height: 1992,
    aspectRatio: "3248 / 1992",
  },
  {
    id: "control-center",
    path: "/media/substrate/06-multi-project-control-center.png",
    width: 3248,
    height: 1992,
    aspectRatio: "3248 / 1992",
  },
  {
    id: "extensions",
    path: "/media/substrate/07-extensions-dual-plugins.png",
    width: 3248,
    height: 1992,
    aspectRatio: "3248 / 1992",
  },
];

export const STEWARD_SCREENSHOTS: ReadonlyArray<MediaAsset<StewardShotId>> = [
  {
    id: "tui-picker",
    path: "/media/steward/tui-model-picker-5-harnesses.png",
    width: 2560,
    height: 1440,
    aspectRatio: "2560 / 1440",
  },
  {
    id: "tui-delegation",
    path: "/media/steward/tui-subagent-delegated-turn.png",
    width: 2560,
    height: 1440,
    aspectRatio: "2560 / 1440",
  },
  {
    id: "v080-rpc-vault",
    path: "/media/steward/080-rpc-and-multi-account-vault.png",
    width: 1376,
    height: 768,
    aspectRatio: "1376 / 768",
  },
];

export const BRAND_MEDIA: Record<BrandMediaId, MediaAsset<BrandMediaId>> = {
  "og-portal": {
    id: "og-portal",
    path: "/media/brand/og-portal.png",
    width: 1200,
    height: 630,
    aspectRatio: "1200 / 630",
  },
};

export const ALL_MEDIA_ASSETS: ReadonlyArray<MediaAsset> = [
  ...INFOGRAPHICS,
  ...SUBSTRATE_SCREENSHOTS,
  ...STEWARD_SCREENSHOTS,
  BRAND_MEDIA["og-portal"],
];

export function getInfographicById(
  id: InfographicId,
): MediaAsset<InfographicId> {
  const found = INFOGRAPHICS.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown infographic id: ${id}`);
  }
  return found;
}

export function getSubstrateShotById(
  id: SubstrateShotId,
): MediaAsset<SubstrateShotId> {
  const found = SUBSTRATE_SCREENSHOTS.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown substrate screenshot id: ${id}`);
  }
  return found;
}

export function getStewardShotById(
  id: StewardShotId,
): MediaAsset<StewardShotId> {
  const found = STEWARD_SCREENSHOTS.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown steward screenshot id: ${id}`);
  }
  return found;
}
