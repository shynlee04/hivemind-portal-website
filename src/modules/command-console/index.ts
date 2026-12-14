import type { HarnessId } from "@/modules/ecosystem";
import { LocaleSchema, type Locale } from "@/modules/locale-dictionary";
import { CONSOLE_COPY, type CommandGroup, type ConsoleCopy } from "./answers";

export type { CommandGroup };
export type TuiTone = "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";

export interface TuiLine {
  readonly tone: TuiTone;
  readonly label: string;
  readonly text: string;
}

interface AnswerBase {
  readonly title: string;
  readonly summary: string;
  readonly lines: ReadonlyArray<TuiLine>;
}

export type CommandAnswer =
  | (AnswerBase & { readonly kind: "cli-check" })
  | (AnswerBase & { readonly kind: "cli-diagnostics" })
  | (AnswerBase & { readonly kind: "cli-project" })
  | (AnswerBase & { readonly kind: "tui-harnesses" })
  | (AnswerBase & { readonly kind: "tui-connect" })
  | (AnswerBase & { readonly kind: "tui-compact" })
  | (AnswerBase & {
      readonly kind: "subagent";
      readonly harness: HarnessId;
      readonly task: string;
    })
  | (AnswerBase & {
      readonly kind: "config-snippet";
      readonly harness: HarnessId;
    })
  | (AnswerBase & { readonly kind: "env-bypass" })
  | (AnswerBase & { readonly kind: "safe-disable" })
  | (AnswerBase & {
      readonly kind: "retired-migration";
      readonly retiredCommand: string;
    })
  | (AnswerBase & { readonly kind: "unknown" });

export interface PluginCommand {
  readonly group: CommandGroup;
  readonly groupLabel: string;
  readonly key: string;
  readonly what: string;
}

function copyFor(locale: Locale): ConsoleCopy {
  return CONSOLE_COPY[LocaleSchema.parse(locale)];
}

function resolveHarnessFromText(text: string): HarnessId {
  const lower = text.toLowerCase();
  if (lower.includes("antigravity") || lower.includes("agy")) {
    return "antigravity";
  }
  if (lower.includes("claude")) {
    return "claude-acp";
  }
  if (lower.includes("cursor") || lower.includes("grok")) {
    return "cursor";
  }
  if (lower.includes("copilot")) {
    return "github-copilot-acp";
  }
  return "devin";
}

function subagentAnswer(
  copy: ConsoleCopy,
  harness: HarnessId,
  task: string,
): CommandAnswer {
  const detail = copy.subagent.harnesses[harness];
  const resolvedTask = task || copy.subagent.defaultTask;
  return {
    kind: "subagent",
    harness,
    task: resolvedTask,
    title: `${copy.subagent.titlePrefix}${harness}-delegate`,
    summary: copy.subagent.summary,
    lines: [
      {
        tone: "tool",
        label: copy.subagent.labels.agent,
        text: `subagent ${harness}-delegate "${resolvedTask}"`,
      },
      {
        tone: "muted",
        label: copy.subagent.labels.child,
        text: `${detail.session} · ${detail.model}`,
      },
      {
        tone: "plan",
        label: copy.subagent.labels.bridge,
        text: copy.subagent.bridgeText,
      },
      {
        tone: "ok",
        label: copy.subagent.labels.result,
        text: copy.subagent.resultText,
      },
    ],
  };
}

function configSnippetAnswer(
  copy: ConsoleCopy,
  harness: HarnessId,
): CommandAnswer {
  const snippetByHarness: Record<HarnessId, ReadonlyArray<string>> = {
    devin: ['"harnesses": { "devin": { "bin": "devin", "bridge": true } }'],
    antigravity: [
      '"harnesses": { "antigravity": { "bin": "agy", "bridge": true } }',
    ],
    "claude-acp": [
      '"harnesses": { "claude-acp": { "bridge": "same-provider" } }',
    ],
    cursor: [
      '"harnesses": { "cursor": { "bin": "grok", "bridge": "same-provider-auto" } }',
    ],
    "github-copilot-acp": [
      '"harnesses": { "github-copilot": { "runtimeVariant": "cli" } }',
    ],
  };
  return {
    kind: "config-snippet",
    harness,
    title: copy.configSnippet.title,
    summary: copy.configSnippet.summary,
    lines: [
      {
        tone: "tool",
        label: "json",
        text: snippetByHarness[harness][0] ?? "",
      },
      {
        tone: "muted",
        label: "note",
        text: copy.configSnippet.note,
      },
    ],
  };
}

function retiredMigrationAnswer(
  copy: ConsoleCopy,
  retiredCommand: string,
  ...[category, cli]:
    | ["hosted" | "quarantined" | "delegate" | "setup" | "factory" | "oauthLegacy"]
    | ["cliArgs", "steward" | "copilot"]
): CommandAnswer {
  const m = copy.retiredMigration;
  const { summary, replace, why } =
    category === "cliArgs" ? m[category][cli] : m[category];

  return {
    kind: "retired-migration",
    retiredCommand,
    title: `${m.titlePrefix}${retiredCommand}`,
    summary,
    lines: [
      { tone: "muted", label: m.labels.retired, text: retiredCommand },
      { tone: "ok", label: m.labels.replaceWith, text: replace },
      { tone: "plan", label: m.labels.why, text: why },
    ],
  };
}

export function interpretCommand(input: string, locale: Locale): CommandAnswer {
  const copy = copyFor(locale);
  const trimmed = input.trim();

  if (trimmed === "") {
    return {
      kind: "unknown",
      title: copy.emptyTitle,
      summary: copy.unknown.summary,
      lines: [],
    };
  }

  const lower = trimmed.toLowerCase();

  if (/^create[D]evinPlugin$/i.test(trimmed)) {
    return retiredMigrationAnswer(copy, trimmed, "factory");
  }
  if (/^(?:npx\s+hmoc-steward-acp\s+)?(preview|apply)$/i.test(trimmed)) {
    return retiredMigrationAnswer(copy, trimmed, "cliArgs", "steward");
  }
  if (/copilot\s+a[u]th\s+login/i.test(trimmed)) {
    return retiredMigrationAnswer(copy, trimmed, "cliArgs", "copilot");
  }
  if (/oauth-[e]nterprise/i.test(trimmed)) {
    return retiredMigrationAnswer(copy, trimmed, "oauthLegacy");
  }

  // CLI commands
  if (lower.includes("hmoc-steward-acp") && lower.includes("--diagnostics")) {
    return { kind: "cli-diagnostics", ...copy.cliDiagnostics };
  }
  if (lower.includes("hmoc-steward-acp") && lower.includes("--project")) {
    return { kind: "cli-project", ...copy.cliProject };
  }
  if (
    lower === "--check" ||
    (lower.includes("hmoc-steward-acp") && lower.includes("--check"))
  ) {
    return { kind: "cli-check", ...copy.cliCheck };
  }

  // TUI slash commands
  const firstToken = (lower.split(/\s+/)[0] ?? "").trim();
  if (
    firstToken === "/acp-harnesses" ||
    firstToken === "/harnesses" ||
    firstToken === "/acp"
  ) {
    return { kind: "tui-harnesses", ...copy.tuiHarnesses };
  }
  if (firstToken === "/connect") {
    return { kind: "tui-connect", ...copy.tuiConnect };
  }
  if (firstToken === "/compact") {
    return { kind: "tui-compact", ...copy.tuiCompact };
  }

  // Env & safe disable
  if (lower.includes("hmoc_steward_startup_discovery")) {
    return { kind: "env-bypass", ...copy.envBypass };
  }
  if (lower.includes("-hivemind-steward-oc-devin") || lower === "disable") {
    return { kind: "safe-disable", ...copy.safeDisable };
  }

  // Config snippets (harnesses.*)
  if (firstToken.startsWith("harnesses.") || firstToken === "opencode.json") {
    return configSnippetAnswer(copy, resolveHarnessFromText(lower));
  }

  // Builtin subagent calls
  if (
    firstToken === "subagent" ||
    /^(devin|antigravity|claude-acp|cursor|github-copilot)-delegate$/.test(
      firstToken,
    )
  ) {
    const rest =
      firstToken === "subagent"
        ? trimmed.slice(firstToken.length).trim()
        : trimmed;
    const harness = resolveHarnessFromText(rest);
    const task = rest
      .replace(
        /^(devin|antigravity|claude-acp|cursor|github-copilot)-delegate\s*/i,
        "",
      )
      .trim();
    return subagentAnswer(copy, harness, task);
  }

  // Helpful migration responses for retired 0.6.x commands
  if (/^\/free[b]uff$/i.test(firstToken)) {
    return retiredMigrationAnswer(copy, firstToken, "quarantined");
  }
  if (/^\/(devin|antigravity)$/i.test(firstToken)) {
    return retiredMigrationAnswer(copy, firstToken, "hosted");
  }
  if (
    /^hive[m]ind-delegate$/i.test(firstToken) ||
    /^delegate-devin$/i.test(firstToken) ||
    /^\/devin_delegate$/i.test(firstToken)
  ) {
    return retiredMigrationAnswer(copy, firstToken, "delegate");
  }
  if (
    /^\/hive[m]ind-setup$/i.test(firstToken) ||
    /^hive[m]ind-doctor$/i.test(firstToken)
  ) {
    return retiredMigrationAnswer(copy, firstToken, "setup");
  }

  return {
    kind: "unknown",
    title: copy.unknown.title,
    summary: copy.unknown.summary,
    lines: [{ tone: "muted", label: "", text: trimmed }],
  };
}

export function listPluginCommands(
  locale: Locale,
): ReadonlyArray<PluginCommand> {
  const copy = copyFor(locale);
  return copy.commands.map((command) => ({
    group: command.group,
    groupLabel: copy.groupLabels[command.group],
    key: command.key,
    what: command.what,
  }));
}

export function commandExamples(locale: Locale): ReadonlyArray<string> {
  return copyFor(locale).examples;
}

export function commandPrefill(locale: Locale): string {
  return copyFor(locale).prefill;
}
