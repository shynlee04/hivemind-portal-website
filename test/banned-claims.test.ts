import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

const BANNED_ALL_SRC = [
  "swe-2-max",
  "argon-4-high",
  "glm-5.3-flash",
  "deepseek-4.1-flash",
  "Cyber-Wok",
  "fbm1",
  "keepSlotForResume",
  "ModelSlotChain",
  "Payload",
  "hmoc-steward-acp@0.2",
  "hmoc-steward-acp@0.3",
  "hmoc-steward-acp@0.4.0",
  "hmoc-steward-acp@0.7.0",
  "hmoc-steward-acp@0.7.1",
  "createDevinPlugin",
  "@opencode/schema/rpc",
  "oauth-enterprise",
  "copilot auth login",
  "48 protected anchors",
  "49 protected anchors",
  "48 PROTECTED_PERMISSION_ANCHORS",
  "49 PROTECTED_PERMISSION_ANCHORS",
  "48 neo quyền",
  "49 neo quyền",
  "baseline 2.4.5",
  "v2.4.5",
  "agy 1.5.25",
  "claude-agent-acp@0.115.0",
  "claude-agent-acp 0.115.0",
  "2026.12.04",
  "1.0.121 / 1.577.0",
  "copilot --acp (1.0.121)",
  "devin_run",
  "devin_doctor",
  "tools denied",
  "công cụ bị chặn",
  "1:Workstreams",
  "2:Setup & Harnesses",
  "2:Graph & DB",
];

const BANNED_MODULE_AND_DICTIONARY_PATTERNS: ReadonlyArray<{
  readonly label: string;
  readonly pattern: RegExp;
}> = [
  { label: "/freebuff slash command", pattern: /(^|[^/:])\/freebuff(?![.a-z0-9-])/ },
  { label: "hivemind-delegate", pattern: /hivemind-delegate/ },
  { label: "hivemind-doctor", pattern: /hivemind-doctor/ },
  { label: "/hivemind-setup", pattern: /\/hivemind-setup/ },
  { label: "The Spine", pattern: /\bThe Spine\b/ },
  { label: "The Honeycomb", pattern: /\bThe Honeycomb\b/ },
  { label: "substrate.valve", pattern: /substrate\.valve/ },
  { label: "substrate.viewport", pattern: /substrate\.viewport/ },
];

function collectFiles(dir: string): Array<string> {
  const files: Array<string> = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      files.push(...collectFiles(path));
    } else if (/\.(ts|tsx|js|jsx|mjs|json|css)$/.test(path)) {
      files.push(path);
    }
  }
  return files;
}

describe("banned stale claims", () => {
  test("no banned claim appears in src/ code, styles, or JSON dictionaries", () => {
    const files = collectFiles(join(ROOT, "src"));
    for (const file of files) {
      const content = readFileSync(file, "utf8");
      for (const claim of BANNED_ALL_SRC) {
        expect(
          content.includes(claim),
          `${file} contains banned claim "${claim}"`,
        ).toBe(false);
      }
      for (const rule of BANNED_MODULE_AND_DICTIONARY_PATTERNS) {
        expect(
          rule.pattern.test(content),
          `${file} contains retired capability claim "${rule.label}"`,
        ).toBe(false);
      }
    }
  });
});
