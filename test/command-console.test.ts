import { describe, expect, test } from "bun:test";
import {
  commandExamples,
  commandPrefill,
  interpretCommand,
  listPluginCommands,
} from "@/modules/command-console";

describe("CommandConsoleModule seam (0.8.0)", () => {
  test("interpretCommand handles 0.8.0 CLI diagnostics, TUI slash commands, subagents, config, and safety flags", () => {
    const check = interpretCommand("npx hmoc-steward-acp --check", "en");
    expect(check.kind).toBe("cli-check");
    const checkText = check.lines.map((line) => line.text).join("\n");
    expect(checkText).toContain("OpenCode 2.5.1");
    expect(checkText).toContain("3000.16.16");
    expect(checkText).toContain("agy 1.5.30");
    expect(checkText).toContain("0.117.1");
    expect(checkText).toContain("2026.12.10");
    expect(checkText).toContain("1.0.125 / 1.580.1");

    const diag = interpretCommand(
      "npx hmoc-steward-acp --diagnostics --json",
      "en",
    );
    expect(diag.kind).toBe("cli-diagnostics");
    const diagStatus = diag.lines.find((line) => line.label === "status")?.text ?? "";
    expect(diagStatus).toContain('"steward":"0.8.0"');
    expect(diagStatus).toContain('"anchors":61');
    expect(diagStatus).toContain('"holScore":"100/100"');
    expect(JSON.parse(diagStatus)).toEqual({
      steward: "0.8.0",
      host: "2.5.1",
      runtimeDeps: 3,
      anchors: 61,
      homeExactTails: 13,
      holScore: "100/100",
      harnesses: 5,
    });

    const project = interpretCommand(
      "npx hmoc-steward-acp --project .",
      "en",
    );
    expect(project.kind).toBe("cli-project");
    expect(
      project.lines.some((line) => line.text.includes("hmoc-steward-acp@0.8.0")),
    ).toBe(true);

    for (const cmd of ["/acp-harnesses", "/harnesses", "/acp"]) {
      const harnessesRes = interpretCommand(cmd, "en");
      expect(harnessesRes.kind).toBe("tui-harnesses");
      expect(
        harnessesRes.lines.some((line) =>
          line.text.includes("@opencode/plugin/rpc"),
        ),
      ).toBe(true);
    }
    expect(interpretCommand("/connect", "en").kind).toBe("tui-connect");
    expect(interpretCommand("/compact", "en").kind).toBe("tui-compact");

    const agySub = interpretCommand(
      "subagent antigravity-delegate audit security",
      "en",
    );
    expect(agySub.kind).toBe("subagent");
    if (agySub.kind === "subagent") {
      expect(agySub.harness).toBe("antigravity");
      expect(agySub.task).toBe("audit security");
    }

    const cursorSub = interpretCommand("subagent cursor-delegate", "vi");
    expect(cursorSub.kind).toBe("subagent");
    if (cursorSub.kind === "subagent") {
      expect(cursorSub.harness).toBe("cursor");
    }

    const cursorCfg = interpretCommand("harnesses.cursor", "en");
    expect(cursorCfg.kind).toBe("config-snippet");
    if (cursorCfg.kind === "config-snippet") {
      expect(cursorCfg.harness).toBe("cursor");
      expect(
        cursorCfg.lines.some((line) =>
          line.text.includes("same-provider-auto"),
        ),
      ).toBe(true);
    }

    expect(
      interpretCommand("HMOC_STEWARD_STARTUP_DISCOVERY=off", "en").kind,
    ).toBe("env-bypass");
    expect(interpretCommand("-hivemind-steward-oc-devin", "en").kind).toBe(
      "safe-disable",
    );
  });

  test("retired 0.6.x and 0.7.x commands return explicit migration guidance in both locales", () => {
    const retiredLegacy06 = [
      "/devin",
      "/antigravity",
      "/freebuff",
      "hivemind-delegate",
      "/hivemind-setup",
      "hivemind-doctor",
    ];
    for (const cmd of retiredLegacy06) {
      for (const locale of ["en", "vi"] as const) {
        const res = interpretCommand(cmd, locale);
        expect(res.kind).toBe("retired-migration");
        expect(res.lines).toHaveLength(3);
      }
    }

    const retiredLegacy07: ReadonlyArray<{
      readonly cmd: string;
      readonly expectedReplacement: string;
    }> = [
      { cmd: "createDevinPlugin", expectedReplacement: "createStewardAcpPlugin" },
      {
        cmd: "oauth-enterprise",
        expectedReplacement: "Google account (Personal or Enterprise)",
      },
      { cmd: "preview", expectedReplacement: "--check" },
      { cmd: "npx hmoc-steward-acp preview", expectedReplacement: "--check" },
      { cmd: "apply", expectedReplacement: "--project ." },
      { cmd: "npx hmoc-steward-acp apply", expectedReplacement: "--project ." },
      { cmd: "copilot auth login", expectedReplacement: "copilot login" },
    ];

    for (const { cmd, expectedReplacement } of retiredLegacy07) {
      for (const locale of ["en", "vi"] as const) {
        const res = interpretCommand(cmd, locale);
        expect(res.kind).toBe("retired-migration");
        expect(res.lines).toHaveLength(3);
        expect(res.lines[1]?.text).toContain(expectedReplacement);
      }
    }
  });

  test("empty and unknown commands preserve truthful handling", () => {
    const empty = interpretCommand("", "en");
    expect(empty.kind).toBe("unknown");
    expect(empty.lines).toHaveLength(0);

    const bogus = interpretCommand("rm -rf", "vi");
    expect(bogus.kind).toBe("unknown");
    expect(bogus.lines[0]?.text).toBe("rm -rf");
  });

  test("listPluginCommands exposes only active 0.8.0 commands with locale parity", () => {
    const enCommands = listPluginCommands("en");
    const viCommands = listPluginCommands("vi");

    expect(enCommands.map((c) => c.key)).toEqual(
      viCommands.map((c) => c.key),
    );
    expect(enCommands.map((c) => c.group)).toEqual(
      viCommands.map((c) => c.group),
    );

    const keys = enCommands.map((c) => c.key);
    expect(keys).toContain("npx hmoc-steward-acp --check");
    expect(keys).toContain("/acp-harnesses");
    expect(keys).toContain("subagent devin-delegate");
    expect(keys).toContain("subagent github-copilot-delegate");

    for (const retiredFragment of [
      "/freebuff",
      "/devin",
      "/antigravity",
      "/hivemind-setup",
      "hivemind-delegate",
      "hivemind-doctor",
      "createDevinPlugin",
    ]) {
      expect(keys.some((k) => k === retiredFragment)).toBe(false);
    }
  });

  test("commandExamples and commandPrefill use 0.8.0 commands", () => {
    expect(commandExamples("en")).toEqual(commandExamples("vi"));
    expect(commandExamples("en")).toContain("/acp-harnesses");
    expect(commandPrefill("en")).toBe(
      "subagent devin-delegate fix the flaky retry test",
    );
    expect(commandPrefill("vi")).toBe(
      "subagent devin-delegate sửa test retry chập chờn",
    );
  });
});
