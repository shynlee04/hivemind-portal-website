import { describe, expect, test } from "bun:test";
import {
  commandExamples,
  commandPrefill,
  interpretCommand,
  listPluginCommands,
} from "@/modules/command-console";

describe("CommandConsoleModule seam (0.7.1)", () => {
  test("interpretCommand handles CLI diagnostics, TUI slash commands, subagents, config, and safety flags", () => {
    const check = interpretCommand("npx hmoc-steward-acp --check", "en");
    expect(check.kind).toBe("cli-check");

    const diag = interpretCommand(
      "npx hmoc-steward-acp --diagnostics --json",
      "en",
    );
    expect(diag.kind).toBe("cli-diagnostics");
    expect(diag.lines.some((line) => line.text.includes("0.7.1"))).toBe(true);

    const project = interpretCommand(
      "npx hmoc-steward-acp --project .",
      "en",
    );
    expect(project.kind).toBe("cli-project");

    for (const cmd of ["/acp-harnesses", "/harnesses", "/acp"]) {
      expect(interpretCommand(cmd, "en").kind).toBe("tui-harnesses");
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
    }

    expect(
      interpretCommand("HMOC_STEWARD_STARTUP_DISCOVERY=off", "en").kind,
    ).toBe("env-bypass");
    expect(interpretCommand("-hivemind-steward-oc-devin", "en").kind).toBe(
      "safe-disable",
    );
  });

  test("retired 0.6.x commands return explicit migration guidance in both locales", () => {
    const retired = [
      "/devin",
      "/antigravity",
      "/freebuff",
      "hivemind-delegate",
      "/hivemind-setup",
      "hivemind-doctor",
    ];
    for (const cmd of retired) {
      const enRes = interpretCommand(cmd, "en");
      expect(enRes.kind).toBe("retired-migration");
      expect(enRes.lines).toHaveLength(3);

      const viRes = interpretCommand(cmd, "vi");
      expect(viRes.kind).toBe("retired-migration");
      expect(viRes.lines).toHaveLength(3);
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

  test("listPluginCommands exposes only active 0.7.1 commands with locale parity", () => {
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
    ]) {
      expect(keys.some((k) => k === retiredFragment)).toBe(false);
    }
  });

  test("commandExamples and commandPrefill use 0.7.1 commands", () => {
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
