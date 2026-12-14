import { describe, expect, test } from "bun:test";
import type { Locale } from "@/modules/locale-dictionary";
import {
  formatComposerMention,
  getMcpToolSample,
  getSessionTrajectory,
  type McpToolId,
} from "@/modules/trace-explorer";

const LOCALES: ReadonlyArray<Locale> = ["en", "vi"];
const MCP_TOOLS: Array<McpToolId> = [
  "hivemind_orient",
  "hivemind_search",
  "hivemind_traverse",
  "hivemind_record",
];

describe("TraceExplorerModule seam (Substrate E4.6)", () => {
  test("getSessionTrajectory returns E4.6 turns, related cross-harness activity, and 2:Map graph", () => {
    for (const locale of LOCALES) {
      const pkg = getSessionTrajectory(locale);
      expect(pkg.repo).toBe("hivemind-steward-oc-devin-dev");
      expect(pkg.branchSha).toBe("main@4f291a3");
      expect(pkg.turns.length).toBeGreaterThanOrEqual(2);
      expect(pkg.relatedActivity.length).toBeGreaterThanOrEqual(3);
      expect(pkg.mapNodes.length).toBeGreaterThanOrEqual(4);
      expect(pkg.mapEdges.length).toBeGreaterThanOrEqual(3);
      expect(pkg.mcpSamples.map((s) => s.tool)).toEqual(MCP_TOOLS);
    }
  });

  test("formatComposerMention produces newline-preserved ComposerNote chips for turns and related activity", () => {
    for (const locale of LOCALES) {
      const pkg = getSessionTrajectory(locale);
      for (const turn of pkg.turns) {
        const chip = formatComposerMention(turn.id, locale);
        expect(chip.found).toBe(true);
        if (chip.found) {
          expect(chip.text).toContain("\n");
          expect(chip.chipLabel.length).toBeGreaterThan(0);
        }
      }
      for (const activity of pkg.relatedActivity) {
        const chip = formatComposerMention(activity.id, locale);
        expect(chip.found).toBe(true);
        if (chip.found) {
          expect(chip.text).toContain("\n");
        }
      }
      const missing = formatComposerMention("missing-id", locale);
      expect(missing).toEqual({ found: false, itemId: "missing-id" });
    }
  });

  test("getMcpToolSample returns valid samples for all 4 strict MCP tools", () => {
    for (const locale of LOCALES) {
      for (const tool of MCP_TOOLS) {
        const sample = getMcpToolSample(tool, locale);
        expect(sample.tool).toBe(tool);
        expect(sample.call).toContain(tool);
        expect(sample.responseLines.length).toBeGreaterThan(0);
      }
    }
  });

  test("en and vi share identical turn ids, activity ids, and map node ids", () => {
    const en = getSessionTrajectory("en");
    const vi = getSessionTrajectory("vi");
    expect(en.turns.map((t) => t.id)).toEqual(vi.turns.map((t) => t.id));
    expect(en.relatedActivity.map((a) => a.id)).toEqual(
      vi.relatedActivity.map((a) => a.id),
    );
    expect(en.mapNodes.map((n) => n.id)).toEqual(vi.mapNodes.map((n) => n.id));
  });

  test("Steward 0.8.0 and 61 protected anchor narratives stay aligned across en and vi", () => {
    for (const locale of LOCALES) {
      const pkg = getSessionTrajectory(locale);
      const turn1 = pkg.turns[0]!;
      expect(turn1.promptSummary).toContain("0.8.0");
      expect(
        turn1.dispatches.some((d) => d.summary.includes("v0.8.0")),
      ).toBe(true);
      expect(turn1.dispatches.some((d) => d.summary.includes("61"))).toBe(true);

      const agyActivity = pkg.relatedActivity.find((a) => a.id === "act-agy");
      expect(agyActivity?.title).toContain("0.8.0");
      const agyNode = pkg.mapNodes.find((n) => n.id === "node-agy");
      expect(agyNode?.title).toContain("0.8.0");

      const searchSample = getMcpToolSample("hivemind_search", locale);
      expect(searchSample.call).toContain("61 anchors");
      expect(
        searchSample.responseLines.some((line) =>
          line.includes("61 PROTECTED_PERMISSION_ANCHORS"),
        ),
      ).toBe(true);
    }
  });
});
