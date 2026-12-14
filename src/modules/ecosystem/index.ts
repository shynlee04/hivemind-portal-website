export const PRODUCTS = {
  steward: {
    name: "Steward",
    pkg: "hmoc-steward-acp",
    version: "0.8.0",
    channel: "latest",
    runtimeDeps: 3,
    protectedAnchors: 61,
    homeExactTails: 13,
    hostRange: ">=2.1.4 <3",
    hostBaseline: "2.5.1",
    holScanScore: "100/100",
    pluginId: "hivemind-steward-oc-devin",
    serverFactory: "createStewardAcpPlugin",
    npmUrl: "https://www.npmjs.com/package/hmoc-steward-acp",
    repoUrl: "https://github.com/shynlee04/hmoc-steward-acp",
    issuesUrl: "https://github.com/shynlee04/hmoc-steward-acp/issues",
  },
  substrate: {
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
  },
} as const;

export type ProductId = keyof typeof PRODUCTS;

export type HarnessId =
  | "devin"
  | "antigravity"
  | "claude-acp"
  | "cursor"
  | "github-copilot-acp";

export interface HarnessSpec {
  readonly id: HarnessId;
  readonly name: string;
  readonly providerId: HarnessId;
  readonly delegateAgent: string;
  readonly configAliases: ReadonlyArray<string>;
  readonly isolationLayout: string;
  readonly resolutionOrder: ReadonlyArray<string>;
  readonly baseline: string;
  readonly vendorSignIn: string;
  readonly sampleRef: string;
}

export const HARNESSES: ReadonlyArray<HarnessSpec> = [
  {
    id: "devin",
    name: "Devin",
    providerId: "devin",
    delegateAgent: "devin-delegate",
    configAliases: ["devin"],
    isolationLayout: "xdg-all",
    resolutionOrder: [
      "harnesses.devin.bin",
      "DEVIN_BIN",
      "devin acp (--process-model in-process)",
    ],
    baseline: "3000.16.16",
    vendorSignIn: "devin auth login",
    sampleRef: "devin/swe-2-high#max",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    providerId: "antigravity",
    delegateAgent: "antigravity-delegate",
    configAliases: ["antigravity"],
    isolationLayout: "agy-dual",
    resolutionOrder: [
      "AGY_ACP_BIN",
      "harnesses.antigravity.bin",
      "agy acp",
      "managed 1.4.3 (macOS/Win) / 1.5.2 archive (Linux)",
    ],
    baseline: "agy 1.5.30",
    vendorSignIn:
      "Google account (Personal or Enterprise) / /connect / GEMINI_API_KEY",
    sampleRef: "antigravity/gemini-4-neon#xhigh",
  },
  {
    id: "claude-acp",
    name: "Claude Agent ACP",
    providerId: "claude-acp",
    delegateAgent: "claude-acp-delegate",
    configAliases: ["claude-acp", "claude"],
    isolationLayout: "claude-config-dir",
    resolutionOrder: [
      "CLAUDE_ACP_BIN",
      "CLAUDE_CODE_ACP",
      'harnesses["claude-acp"].bin',
      "claude-agent-acp",
      "npx -y @agentclientprotocol/claude-agent-acp@0.117.1",
    ],
    baseline: "0.117.1",
    vendorSignIn: "claude auth login / ANTHROPIC_API_KEY",
    sampleRef: "claude-acp/* (live catalog)",
  },
  {
    id: "cursor",
    name: "Cursor / Grok Build",
    providerId: "cursor",
    delegateAgent: "cursor-delegate",
    configAliases: ["cursor", "grok-build", "grok"],
    isolationLayout: "cursor-grok-xdg",
    resolutionOrder: [
      "CURSOR_AGENT_BIN",
      "GROK_AGENT_BIN",
      "harnesses.cursor.bin",
      "cursor-agent",
      "agent",
      "grok",
      "~/.grok/bin/agent-host",
    ],
    baseline: "2026.12.10 / Grok Build",
    vendorSignIn:
      "grok login / cursor-agent login / XAI_API_KEY / CURSOR_API_KEY",
    sampleRef: "cursor/* (live catalog)",
  },
  {
    id: "github-copilot-acp",
    name: "GitHub Copilot",
    providerId: "github-copilot-acp",
    delegateAgent: "github-copilot-delegate",
    configAliases: ["github-copilot", "github-copilot-acp"],
    isolationLayout: "copilot-home-xdg",
    resolutionOrder: [
      "COPILOT_ACP_BIN",
      'harnesses["github-copilot"].bin',
      "copilot --acp",
      "copilot-language-server --acp",
      "npx 1.0.125 / 1.580.1",
    ],
    baseline: "1.0.125 / 1.580.1",
    vendorSignIn: "copilot login / COPILOT_GITHUB_TOKEN / GITHUB_TOKEN",
    sampleRef: "nd-delegate (Auto / Account default)",
  },
];

export const LINKS = {
  kofi: "https://ko-fi.com/shynlee04",
  buyMeACoffee: "https://buymeacoffee.com/shynlee04l",
  freebuffReferral:
    "https://freebuff.com/?ref=ref-6c980d54-a29a-4270-a160-35f13e62a2ff",
  zaiReferral: "https://z.ai/subscribe?ic=LTWUT4H2RS",
  video: "https://youtu.be/Vl18dpi6tLc",
  channel: "https://www.youtube.com/@Elecosys",
} as const;

export type RoadmapItemId = "docs" | "storybook" | "discord" | "blog";

export const ROADMAP_ITEMS: ReadonlyArray<{
  readonly id: RoadmapItemId;
  readonly status: "planned";
}> = [
  { id: "docs", status: "planned" },
  { id: "storybook", status: "planned" },
  { id: "discord", status: "planned" },
  { id: "blog", status: "planned" },
];

export type PluginChoice = "steward" | "substrate" | "both";
export type InstallScope = "global" | "project";
export type InstallNoteId =
  | "stewardGlobal"
  | "stewardProject"
  | "stewardCheck"
  | "substrateGlobal"
  | "substrateProject"
  | "substrateDaemon"
  | "reload"
  | "harnesses";

export interface InstallStep {
  readonly kind: "shell" | "json" | "tui";
  readonly text: string;
  readonly note: InstallNoteId;
}

export function buildInstallPlan(
  plugins: PluginChoice,
  scope: InstallScope,
): ReadonlyArray<InstallStep> {
  const steps: Array<InstallStep> = [];
  const stewardPkg = `${PRODUCTS.steward.pkg}@${PRODUCTS.steward.version}`;
  const substratePkg = PRODUCTS.substrate.pkg;

  if (plugins !== "substrate") {
    steps.push(
      scope === "global"
        ? {
            kind: "shell",
            text: `opencode plugin add ${stewardPkg}`,
            note: "stewardGlobal",
          }
        : {
            kind: "shell",
            text: `npx ${PRODUCTS.steward.pkg} --project .`,
            note: "stewardProject",
          },
    );
    steps.push({
      kind: "shell",
      text: `npx ${PRODUCTS.steward.pkg} --check`,
      note: "stewardCheck",
    });
  }

  if (plugins !== "steward") {
    steps.push(
      scope === "global"
        ? {
            kind: "shell",
            text: `opencode plugin add ${substratePkg}`,
            note: "substrateGlobal",
          }
        : {
            kind: "json",
            text: JSON.stringify(
              { plugins: [{ package: substratePkg }] },
              null,
              2,
            ),
            note: "substrateProject",
          },
    );
    steps.push({
      kind: "shell",
      text: `npx ${substratePkg}`,
      note: "substrateDaemon",
    });
  }

  steps.push({ kind: "shell", text: "opencode", note: "reload" });

  if (plugins !== "substrate") {
    steps.push({ kind: "tui", text: "/acp-harnesses", note: "harnesses" });
  }

  return steps;
}

export function getHarnessById(id: HarnessId): HarnessSpec {
  const found = HARNESSES.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown harness id: ${id}`);
  }
  return found;
}
