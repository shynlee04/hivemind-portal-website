import { describe, expect, test } from "bun:test";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  ALL_MEDIA_ASSETS,
  BRAND_MEDIA,
  getInfographicById,
  getStewardShotById,
  getSubstrateShotById,
  INFOGRAPHICS,
  STEWARD_SCREENSHOTS,
  SUBSTRATE_SCREENSHOTS,
} from "@/modules/media-catalog";

const PUBLIC_ROOT = join(process.cwd(), "public");

describe("MediaCatalogModule seam", () => {
  test("exports 6 infographics, 7 Substrate screenshots, 3 Steward screenshots, and brand OG preview", () => {
    expect(INFOGRAPHICS).toHaveLength(6);
    expect(SUBSTRATE_SCREENSHOTS).toHaveLength(7);
    expect(STEWARD_SCREENSHOTS).toHaveLength(3);
    expect(ALL_MEDIA_ASSETS).toHaveLength(17);

    expect(BRAND_MEDIA["og-portal"].path).toBe("/media/brand/og-portal.png");
    expect(getInfographicById("overview").width).toBe(1376);
    expect(getSubstrateShotById("trajectory").width).toBe(3248);
    expect(getStewardShotById("v080-rpc-vault")).toEqual({
      id: "v080-rpc-vault",
      path: "/media/steward/080-rpc-and-multi-account-vault.png",
      width: 1376,
      height: 768,
      aspectRatio: "1376 / 768",
    });
  });

  test("every cataloged public/media asset exists on disk and is non-empty", () => {
    for (const asset of ALL_MEDIA_ASSETS) {
      expect(asset.path.startsWith("/media/")).toBe(true);
      const diskPath = join(PUBLIC_ROOT, asset.path.replace(/^\/+/, ""));
      expect(existsSync(diskPath), `Missing media file: ${diskPath}`).toBe(
        true,
      );
      expect(statSync(diskPath).size, `Empty media file: ${diskPath}`).toBeGreaterThan(
        1024,
      );
    }
  });
});
