import { describe, expect, test } from "bun:test";
import {
  buildInstallPlan,
  getHarnessById,
  HARNESSES,
  LINKS,
  PRODUCTS,
  ROADMAP_ITEMS,
  type InstallNoteId,
  type InstallScope,
  type PluginChoice,
} from "@/modules/ecosystem";
import {
  getPortalDictionary,
  SUPPORTED_LOCALES,
} from "@/modules/locale-dictionary";

const STEWARD_REF = "hmoc-steward-acp@0.7.1";
const STEWARD_PKG = "hmoc-steward-acp";
const SUBSTRATE_PKG = "hivemind-substrate";
const SUBSTRATE_PROJECT_JSON = `{
  "plugins": [
    {
      "package": "${SUBSTRATE_PKG}"
    }
  ]
}`;

describe("EcosystemModule products, harnesses, and links", () => {
  test("PRODUCTS carries exact 0.7.1 and Substrate metadata", () => {
    expect(PRODUCTS.steward).toEqual({
      name: "Steward",
      pkg: "hmoc-steward-acp",
      version: "0.7.1",
      channel: "latest",
      runtimeDeps: 3,
      protectedAnchors: 48,
      hostRange: ">=2.1.4 <3",
      hostBaseline: "2.4.5",
      npmUrl: "https://www.npmjs.com/package/hmoc-steward-acp",
      repoUrl: "https://github.com/shynlee04/hmoc-steward-acp",
      issuesUrl: "https://github.com/shynlee04/hmoc-steward-acp/issues",
    });

    expect(PRODUCTS.substrate).toEqual({
      name: "Substrate",
      pkg: "hivemind-substrate",
      version: "0.2.0-beta.1",
      previewEpoch: "Epic E4.6",
      previewRevision: "Rev 2.1",
      channel: "beta",
      mcpToolCount: 4,
      npmUrl: "https://www.npmjs.com/package/hivemind-substrate",
      repoUrl: "https://github.com/shynlee04/opencode-session-archive",
      issuesUrl:
        "https://github.com/shynlee04/opencode-session-archive/issues",
    });
  });

  test("HARNESSES exposes all 5 active 0.7.1 harnesses and excludes Freebuff", () => {
    expect(HARNESSES.map((h) => h.id)).toEqual([
      "devin",
      "antigravity",
      "claude-acp",
      "cursor",
      "github-copilot-acp",
    ]);
    expect(getHarnessById("cursor").configAliases).toEqual([
      "cursor",
      "grok-build",
      "grok",
    ]);
    expect(getHarnessById("github-copilot-acp").baseline).toBe(
      "1.0.121 / 1.577.0",
    );
  });

  test("LINKS carries verified URLs including updated YouTube video", () => {
    expect(LINKS).toEqual({
      kofi: "https://ko-fi.com/shynlee04",
      buyMeACoffee: "https://buymeacoffee.com/shynlee04l",
      freebuffReferral:
        "https://freebuff.com/?ref=ref-6c980d54-a29a-4270-a160-35f13e62a2ff",
      zaiReferral: "https://z.ai/subscribe?ic=LTWUT4H2RS",
      video: "https://youtu.be/Vl18dpi6tLc",
      channel: "https://www.youtube.com/@Elecosys",
    });
  });

  test("ROADMAP_ITEMS scopes Docs, Storybook, Discord, and Blog as planned", () => {
    expect(ROADMAP_ITEMS.map((item) => item.id)).toEqual([
      "docs",
      "storybook",
      "discord",
      "blog",
    ]);
    for (const item of ROADMAP_ITEMS) {
      expect(item.status).toBe("planned");
    }
  });
});

describe("EcosystemModule install plans", () => {
  const expected: Record<
    PluginChoice,
    Record<
      InstallScope,
      ReadonlyArray<{
        kind: "shell" | "json" | "tui";
        text: string;
        note: InstallNoteId;
      }>
    >
  > = {
    steward: {
      global: [
        {
          kind: "shell",
          text: `opencode plugin add ${STEWARD_REF}`,
          note: "stewardGlobal",
        },
        {
          kind: "shell",
          text: `npx ${STEWARD_PKG} --check`,
          note: "stewardCheck",
        },
        { kind: "shell", text: "opencode", note: "reload" },
        { kind: "tui", text: "/acp-harnesses", note: "harnesses" },
      ],
      project: [
        {
          kind: "shell",
          text: `npx ${STEWARD_PKG} --project .`,
          note: "stewardProject",
        },
        {
          kind: "shell",
          text: `npx ${STEWARD_PKG} --check`,
          note: "stewardCheck",
        },
        { kind: "shell", text: "opencode", note: "reload" },
        { kind: "tui", text: "/acp-harnesses", note: "harnesses" },
      ],
    },
    substrate: {
      global: [
        {
          kind: "shell",
          text: `opencode plugin add ${SUBSTRATE_PKG}`,
          note: "substrateGlobal",
        },
        {
          kind: "shell",
          text: `npx ${SUBSTRATE_PKG}`,
          note: "substrateDaemon",
        },
        { kind: "shell", text: "opencode", note: "reload" },
      ],
      project: [
        {
          kind: "json",
          text: SUBSTRATE_PROJECT_JSON,
          note: "substrateProject",
        },
        {
          kind: "shell",
          text: `npx ${SUBSTRATE_PKG}`,
          note: "substrateDaemon",
        },
        { kind: "shell", text: "opencode", note: "reload" },
      ],
    },
    both: {
      global: [
        {
          kind: "shell",
          text: `opencode plugin add ${STEWARD_REF}`,
          note: "stewardGlobal",
        },
        {
          kind: "shell",
          text: `npx ${STEWARD_PKG} --check`,
          note: "stewardCheck",
        },
        {
          kind: "shell",
          text: `opencode plugin add ${SUBSTRATE_PKG}`,
          note: "substrateGlobal",
        },
        {
          kind: "shell",
          text: `npx ${SUBSTRATE_PKG}`,
          note: "substrateDaemon",
        },
        { kind: "shell", text: "opencode", note: "reload" },
        { kind: "tui", text: "/acp-harnesses", note: "harnesses" },
      ],
      project: [
        {
          kind: "shell",
          text: `npx ${STEWARD_PKG} --project .`,
          note: "stewardProject",
        },
        {
          kind: "shell",
          text: `npx ${STEWARD_PKG} --check`,
          note: "stewardCheck",
        },
        {
          kind: "json",
          text: SUBSTRATE_PROJECT_JSON,
          note: "substrateProject",
        },
        {
          kind: "shell",
          text: `npx ${SUBSTRATE_PKG}`,
          note: "substrateDaemon",
        },
        { kind: "shell", text: "opencode", note: "reload" },
        { kind: "tui", text: "/acp-harnesses", note: "harnesses" },
      ],
    },
  };

  for (const plugin of ["steward", "substrate", "both"] as const) {
    for (const scope of ["global", "project"] as const) {
      test(`${plugin} × ${scope} produces the exact 0.7.1 step sequence`, () => {
        expect(buildInstallPlan(plugin, scope)).toEqual(
          expected[plugin][scope],
        );
      });
    }
  }

  test("every note id exists in both locale dictionaries", () => {
    for (const locale of SUPPORTED_LOCALES) {
      const notes = getPortalDictionary(locale).home.install.notes;
      for (const plugin of ["steward", "substrate", "both"] as const) {
        for (const scope of ["global", "project"] as const) {
          for (const step of buildInstallPlan(plugin, scope)) {
            expect(typeof notes[step.note]).toBe("string");
            expect(notes[step.note].length).toBeGreaterThan(0);
          }
        }
      }
    }
  });
});
