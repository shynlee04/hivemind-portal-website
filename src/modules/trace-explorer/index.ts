import { LocaleSchema, type Locale } from "@/modules/locale-dictionary";

export type McpToolId =
  | "hivemind_orient"
  | "hivemind_search"
  | "hivemind_traverse"
  | "hivemind_record";

export type TrajectoryHarness =
  | "opencode"
  | "antigravity"
  | "cursor"
  | "devin"
  | "claude";

export interface ComposerMentionChip {
  readonly chipLabel: string;
  readonly meta: string;
  readonly text: string;
}

export interface TaskDispatchItem {
  readonly id: string;
  readonly agent: string;
  readonly harness: TrajectoryHarness;
  readonly summary: string;
  readonly status: "completed" | "running" | "failed";
}

export interface TurnAnchorItem {
  readonly id: string;
  readonly turnIndex: number;
  readonly promptSummary: string;
  readonly harness: TrajectoryHarness;
  readonly model: string;
  readonly branchSha: string;
  readonly status: "completed" | "running" | "stale";
  readonly filesTouched: ReadonlyArray<string>;
  readonly dispatches: ReadonlyArray<TaskDispatchItem>;
  readonly mentionChip: ComposerMentionChip;
}

export interface CrossHarnessActivity {
  readonly id: string;
  readonly title: string;
  readonly harness: TrajectoryHarness;
  readonly relation: string;
  readonly age: string;
  readonly branchSha: string;
  readonly mentionChip: ComposerMentionChip;
}

export interface MapGraphNode {
  readonly id: string;
  readonly harness: TrajectoryHarness;
  readonly title: string;
  readonly status: "running" | "idle" | "failed";
  readonly branchSha: string;
  readonly column: 0 | 1;
  readonly row: number;
}

export interface MapGraphEdge {
  readonly from: string;
  readonly to: string;
  readonly label: string;
}

export interface McpToolSample {
  readonly tool: McpToolId;
  readonly call: string;
  readonly purpose: string;
  readonly responseLines: ReadonlyArray<string>;
}

export interface SessionTrajectoryPackage {
  readonly repo: string;
  readonly branchSha: string;
  readonly daemonStatus: string;
  readonly statusBadge: string;
  readonly turns: ReadonlyArray<TurnAnchorItem>;
  readonly relatedActivity: ReadonlyArray<CrossHarnessActivity>;
  readonly mapNodes: ReadonlyArray<MapGraphNode>;
  readonly mapEdges: ReadonlyArray<MapGraphEdge>;
  readonly mcpSamples: ReadonlyArray<McpToolSample>;
}

export type ComposerMentionResult =
  | ({ readonly found: true; readonly itemId: string } & ComposerMentionChip)
  | { readonly found: false; readonly itemId: string };

const LOCALES = {
  en: {
    daemonStatus: "Daemon Running",
    statusBadge: "Superseded · Running",
    sameBranch: "same branch",
    turns: [
      {
        id: "turn-1",
        turnIndex: 1,
        promptSummary:
          "Audit Steward 0.7.1 release lineage and trace Substrate E4.6 contract delta",
        harness: "opencode" as const,
        model: "openai/gpt-6.2-sol#xhigh",
        branchSha: "main@4f291a3",
        status: "completed" as const,
        filesTouched: [
          "src/core/harness-permission-config.ts",
          "src/opencode/provider-adapter.ts",
        ],
        dispatches: [
          {
            id: "disp-1",
            agent: "Researcher Agent",
            harness: "antigravity" as const,
            summary: "Trace shipped runtime changes against v0.7.1",
            status: "completed" as const,
          },
          {
            id: "disp-2",
            agent: "Researcher-2 Agent",
            harness: "opencode" as const,
            summary: "Reconcile release gates and 48 protected anchors",
            status: "completed" as const,
          },
        ],
        mentionChip: {
          chipLabel: "Turn #1 · Audit 0.7.1 lineage",
          meta: "main@4f291a3 · opencode",
          text: "@OpenCode · Turn #1 (main@4f291a3)\nFiles: src/core/harness-permission-config.ts, src/opencode/provider-adapter.ts\nDispatches: Researcher (antigravity), Researcher-2 (opencode) -> completed",
        },
      },
      {
        id: "turn-2",
        turnIndex: 2,
        promptSummary:
          "Generate 6 architecture infographics via parallel image-generator subagents",
        harness: "antigravity" as const,
        model: "antigravity/gemini-4-neon#xhigh",
        branchSha: "main@b05b7ca",
        status: "running" as const,
        filesTouched: [
          "01-harness-as-model-overview.png",
          "05-security-and-permission-defense.png",
        ],
        dispatches: [
          {
            id: "disp-3",
            agent: "image-generator",
            harness: "antigravity" as const,
            summary: "Render 6 x 1376x768 0.7.1 infographics",
            status: "completed" as const,
          },
        ],
        mentionChip: {
          chipLabel: "Turn #2 · Antigravity infographics",
          meta: "main@b05b7ca · antigravity",
          text: "@Antigravity · Turn #2 (main@b05b7ca)\nModel: antigravity/gemini-4-neon#xhigh\nSubagent: image-generator -> 6 infographics rendered cleanly",
        },
      },
    ],
    relatedActivity: [
      {
        id: "act-handoff",
        title: "Handoff -> opencode: Continue active work on hivemind-steward-oc-devin-dev",
        harness: "opencode" as const,
        relation: "same branch",
        age: "<1s",
        branchSha: "main@4f291a3",
        mentionChip: {
          chipLabel: "Handoff -> opencode",
          meta: "main@4f291a3 · opencode",
          text: "@OpenCode · Handoff Bundle (main@4f291a3)\nScope: Continue active work on hivemind-steward-oc-devin-dev\nVerification: Stage B enriched",
        },
      },
      {
        id: "act-agy",
        title: "Opencode 0.7.1 End-To-End Orchestration",
        harness: "antigravity" as const,
        relation: "same branch",
        age: "<1s",
        branchSha: "main@b05b7ca",
        mentionChip: {
          chipLabel: "Opencode 0.7.1 Orchestration",
          meta: "main@b05b7ca · antigravity",
          text: "@Antigravity · Opencode 0.7.1 End-To-End Orchestration (main@b05b7ca)\nBridge: opencode_subagent MCP -> executor.md & judge.md",
        },
      },
      {
        id: "act-cursor",
        title: "kind-falcon",
        harness: "cursor" as const,
        relation: "same branch",
        age: "1h 0m",
        branchSha: "main@4f291a3",
        mentionChip: {
          chipLabel: "kind-falcon (cursor)",
          meta: "main@4f291a3 · cursor",
          text: "@Cursor · kind-falcon (main@4f291a3)\nStatus: failed · same branch diagnostic attached",
        },
      },
    ],
    mcpPurpose: {
      orient:
        "Fast single-call workspace briefing: active branch@sha, recent commits, living artifacts, and verification receipt state.",
      search:
        "Hybrid FTS5 + 384-dim int8 MemPalace vector search across commits, transcripts, decisions, and code atlas chunks.",
      traverse:
        "Walk exact parent/child edges between TurnAnchors, TaskDispatches, CommitBatches, and LivingArtifacts.",
      record:
        "Write verified checkpoints, VerificationReceipts, LearnedPatterns, or HandoffBundles into ~/.hivemind/control-plane.sqlite.",
    },
  },
  vi: {
    daemonStatus: "Daemon đang chạy",
    statusBadge: "Đã có commit mới · Đang chạy",
    sameBranch: "cùng nhánh",
    turns: [
      {
        id: "turn-1",
        turnIndex: 1,
        promptSummary:
          "Đối chiếu lịch sử phát hành Steward 0.7.1 và delta hợp đồng Substrate E4.6",
        harness: "opencode" as const,
        model: "openai/gpt-6.2-sol#xhigh",
        branchSha: "main@4f291a3",
        status: "completed" as const,
        filesTouched: [
          "src/core/harness-permission-config.ts",
          "src/opencode/provider-adapter.ts",
        ],
        dispatches: [
          {
            id: "disp-1",
            agent: "Researcher Agent",
            harness: "antigravity" as const,
            summary: "Truy vết thay đổi runtime đã phát hành so với v0.7.1",
            status: "completed" as const,
          },
          {
            id: "disp-2",
            agent: "Researcher-2 Agent",
            harness: "opencode" as const,
            summary: "Kiểm tra gate phát hành và 48 neo quyền được bảo vệ",
            status: "completed" as const,
          },
        ],
        mentionChip: {
          chipLabel: "Turn #1 · Đối chiếu 0.7.1",
          meta: "main@4f291a3 · opencode",
          text: "@OpenCode · Turn #1 (main@4f291a3)\nFile: src/core/harness-permission-config.ts, src/opencode/provider-adapter.ts\nPhiên con: Researcher (antigravity), Researcher-2 (opencode) -> hoàn tất",
        },
      },
      {
        id: "turn-2",
        turnIndex: 2,
        promptSummary:
          "Tạo 6 infographic kiến trúc qua các subagent image-generator chạy song song",
        harness: "antigravity" as const,
        model: "antigravity/gemini-4-neon#xhigh",
        branchSha: "main@b05b7ca",
        status: "running" as const,
        filesTouched: [
          "01-harness-as-model-overview.png",
          "05-security-and-permission-defense.png",
        ],
        dispatches: [
          {
            id: "disp-3",
            agent: "image-generator",
            harness: "antigravity" as const,
            summary: "Xuất 6 infographic 1376x768 cho bản 0.7.1",
            status: "completed" as const,
          },
        ],
        mentionChip: {
          chipLabel: "Turn #2 · Infographic Antigravity",
          meta: "main@b05b7ca · antigravity",
          text: "@Antigravity · Turn #2 (main@b05b7ca)\nModel: antigravity/gemini-4-neon#xhigh\nSubagent: image-generator -> đã render 6 infographic sắc nét",
        },
      },
    ],
    relatedActivity: [
      {
        id: "act-handoff",
        title: "Handoff -> opencode: Tiếp tục phiên làm việc trên hivemind-steward-oc-devin-dev",
        harness: "opencode" as const,
        relation: "cùng nhánh",
        age: "<1s",
        branchSha: "main@4f291a3",
        mentionChip: {
          chipLabel: "Handoff -> opencode",
          meta: "main@4f291a3 · opencode",
          text: "@OpenCode · Gói Handoff (main@4f291a3)\nPhạm vi: Tiếp tục việc trên hivemind-steward-oc-devin-dev\nXác minh: Stage B đã làm giàu",
        },
      },
      {
        id: "act-agy",
        title: "Opencode 0.7.1 Điều phối đa harness End-To-End",
        harness: "antigravity" as const,
        relation: "cùng nhánh",
        age: "<1s",
        branchSha: "main@b05b7ca",
        mentionChip: {
          chipLabel: "Opencode 0.7.1 Điều phối",
          meta: "main@b05b7ca · antigravity",
          text: "@Antigravity · Opencode 0.7.1 Điều phối End-To-End (main@b05b7ca)\nCầu nối: opencode_subagent MCP -> executor.md & judge.md",
        },
      },
      {
        id: "act-cursor",
        title: "kind-falcon",
        harness: "cursor" as const,
        relation: "cùng nhánh",
        age: "1g 0p",
        branchSha: "main@4f291a3",
        mentionChip: {
          chipLabel: "kind-falcon (cursor)",
          meta: "main@4f291a3 · cursor",
          text: "@Cursor · kind-falcon (main@4f291a3)\nTrạng thái: failed · đã đính kèm bối cảnh cùng nhánh",
        },
      },
    ],
    mcpPurpose: {
      orient:
        "Tóm tắt nhanh workspace trong 1 call: branch@sha hiện tại, commit gần đây, living artifacts và trạng thái verification receipt.",
      search:
        "Tìm kiếm kết hợp FTS5 + vector MemPalace 384-dim int8 qua commit, transcript, quyết định kiến trúc và Code Atlas.",
      traverse:
        "Đi theo cạnh cha/con chính xác giữa TurnAnchor, TaskDispatch, CommitBatch và LivingArtifact.",
      record:
        "Ghi checkpoint, VerificationReceipt, LearnedPattern hoặc HandoffBundle đã kiểm chứng vào ~/.hivemind/control-plane.sqlite.",
    },
  },
} as const;

export function getSessionTrajectory(locale: Locale): SessionTrajectoryPackage {
  const copy = LOCALES[LocaleSchema.parse(locale)];
  const mapNodes: ReadonlyArray<MapGraphNode> = [
    {
      id: "node-root",
      harness: "opencode",
      title: "Hivemind Substrate modernization plan",
      status: "running",
      branchSha: "main@4f291a3",
      column: 0,
      row: 0,
    },
    {
      id: "node-handoff",
      harness: "opencode",
      title: "Handoff -> opencode",
      status: "running",
      branchSha: "main@4f291a3",
      column: 1,
      row: 0,
    },
    {
      id: "node-agy",
      harness: "antigravity",
      title: "Opencode 0.7.1 End-To-End Orchestration",
      status: "idle",
      branchSha: "main@b05b7ca",
      column: 1,
      row: 1,
    },
    {
      id: "node-cursor",
      harness: "cursor",
      title: "kind-falcon",
      status: "failed",
      branchSha: "main@4f291a3",
      column: 1,
      row: 2,
    },
  ];
  const mapEdges: ReadonlyArray<MapGraphEdge> = [
    { from: "node-root", to: "node-handoff", label: copy.sameBranch },
    { from: "node-root", to: "node-agy", label: copy.sameBranch },
    { from: "node-root", to: "node-cursor", label: copy.sameBranch },
  ];

  const mcpSamples: ReadonlyArray<McpToolSample> = [
    {
      tool: "hivemind_orient",
      call: 'hivemind_orient({ repo: "hivemind-steward-oc-devin-dev" })',
      purpose: copy.mcpPurpose.orient,
      responseLines: [
        'repo: "hivemind-steward-oc-devin-dev" | branch: "main@4f291a3"',
        "daemon: running (DAEMON_API_VERSION = 2) | control_plane: user_version 4",
        "artifacts: 9 families | mempalace: 8 halls (384-dim int8)",
      ],
    },
    {
      tool: "hivemind_search",
      call: 'hivemind_search({ query: "ForeignPermissionMediator 48 anchors", limit: 3 })',
      purpose: copy.mcpPurpose.search,
      responseLines: [
        '1. [commit 68c9fcdd] "harden 48 PROTECTED_PERMISSION_ANCHORS"',
        '2. [code_atlas] src/core/harness-permission-config.ts (blob 91a3…c2)',
        '3. [decision ADR-002] "Host PermissionTable always wins over *:* allow"',
      ],
    },
    {
      tool: "hivemind_traverse",
      call: 'hivemind_traverse({ node: "turn-1", depth: 2 })',
      purpose: copy.mcpPurpose.traverse,
      responseLines: [
        "turn-1 (opencode) -> disp-1 (antigravity: Researcher Agent)",
        "turn-1 (opencode) -> disp-2 (opencode: Researcher-2 Agent)",
        "edge: same_branch -> Opencode 0.7.1 End-To-End Orchestration",
      ],
    },
    {
      tool: "hivemind_record",
      call: 'hivemind_record({ kind: "verification_receipt", status: "pass" })',
      purpose: copy.mcpPurpose.record,
      responseLines: [
        "receipt_id: rcpt_e46_88a1 | sha256_verified: true",
        "stored_in: ~/.hivemind/control-plane.sqlite (zero repo clutter)",
      ],
    },
  ];

  return {
    repo: "hivemind-steward-oc-devin-dev",
    branchSha: "main@4f291a3",
    daemonStatus: copy.daemonStatus,
    statusBadge: copy.statusBadge,
    turns: copy.turns,
    relatedActivity: copy.relatedActivity,
    mapNodes,
    mapEdges,
    mcpSamples,
  };
}

export function formatComposerMention(
  itemId: string,
  locale: Locale,
): ComposerMentionResult {
  const pkg = getSessionTrajectory(locale);
  for (const turn of pkg.turns) {
    if (turn.id === itemId) {
      return { found: true, itemId, ...turn.mentionChip };
    }
  }
  for (const activity of pkg.relatedActivity) {
    if (activity.id === itemId) {
      return { found: true, itemId, ...activity.mentionChip };
    }
  }
  return { found: false, itemId };
}

export function getMcpToolSample(
  tool: McpToolId,
  locale: Locale,
): McpToolSample {
  const pkg = getSessionTrajectory(locale);
  const found = pkg.mcpSamples.find((sample) => sample.tool === tool);
  if (!found) {
    throw new Error(`Unknown MCP tool sample: ${tool}`);
  }
  return found;
}
