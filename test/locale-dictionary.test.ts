import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { buildInstallPlan } from "@/modules/ecosystem";
import {
  getPortalDictionary,
  InfographicIdSchema,
  PortalDictionarySchema,
  StewardShotIdSchema,
  SubstrateShotIdSchema,
  SUPPORTED_LOCALES,
  verifyDictionaryParity,
  type Locale,
} from "@/modules/locale-dictionary";

const ROOT = process.cwd();

describe("LocaleDictionaryModule seam", () => {
  test("both dictionaries parse with the strict Zod 4 schema", () => {
    for (const locale of SUPPORTED_LOCALES) {
      const raw = JSON.parse(
        readFileSync(
          join(ROOT, "src/modules/locale-dictionary", `${locale}.json`),
          "utf8",
        ),
      );
      expect(() => PortalDictionarySchema.parse(raw)).not.toThrow();
    }
  });

  test("en and vi have full recursive key and array-length parity", () => {
    const parity = verifyDictionaryParity();
    expect(parity.valid).toBe(true);
    expect(parity.keyCount).toBeGreaterThan(100);
  });

  test("getPortalDictionary rejects unsupported locales", () => {
    expect(() => getPortalDictionary("fr" as unknown as Locale)).toThrow();
  });

  test("every infographic, substrate shot, and steward shot id is captioned and referenced cleanly", () => {
    const validInfographics = new Set(InfographicIdSchema.options);
    const validSubstrateShots = new Set(SubstrateShotIdSchema.options);
    const validStewardShots = new Set(StewardShotIdSchema.options);

    for (const locale of SUPPORTED_LOCALES) {
      const dict = getPortalDictionary(locale);
      expect(Object.keys(dict.common.infographics).sort()).toEqual(
        [...validInfographics].sort(),
      );
      expect(Object.keys(dict.common.substrateShots).sort()).toEqual(
        [...validSubstrateShots].sort(),
      );
      expect(Object.keys(dict.common.stewardShots).sort()).toEqual(
        [...validStewardShots].sort(),
      );
      expect(new Set(dict.home.infographics.items)).toEqual(validInfographics);
      expect(new Set(dict.substrate.gallery.items)).toEqual(
        validSubstrateShots,
      );
    }
  });

  test("steward.showcase exposes all 3 architectural tabs (rpc, isolation, bridge) in both locales", () => {
    for (const locale of SUPPORTED_LOCALES) {
      const dict = getPortalDictionary(locale);
      expect(dict.steward.showcase.tabs.map((tab) => tab.id)).toEqual([
        "rpc",
        "isolation",
        "bridge",
      ]);
      for (const tab of dict.steward.showcase.tabs) {
        expect(tab.label.length).toBeGreaterThan(0);
        expect(tab.bullets.length).toBeGreaterThanOrEqual(3);
        expect(tab.codeSample.length).toBeGreaterThan(0);
      }
    }
  });

  test("no uninterpolated template placeholders exist in either dictionary", () => {
    for (const locale of SUPPORTED_LOCALES) {
      const raw = readFileSync(
        join(ROOT, "src/modules/locale-dictionary", `${locale}.json`),
        "utf8",
      );
      expect(raw).not.toMatch(/\{\{[^}]+\}\}/);
    }
  });

  test("hero install commands equal the strings built by buildInstallPlan", () => {
    const stewardGlobal = buildInstallPlan("steward", "global")[0]!.text;
    const substrateGlobal = buildInstallPlan("substrate", "global")[0]!.text;
    for (const locale of SUPPORTED_LOCALES) {
      const dict = getPortalDictionary(locale);
      expect(dict.steward.hero.installCommand).toBe(stewardGlobal);
      expect(dict.substrate.hero.installCommand).toBe(substrateGlobal);
    }
  });
});
