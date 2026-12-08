import type { HarnessId } from "@/modules/ecosystem";
import type { Locale } from "@/modules/locale-dictionary";

export type CommandGroup = "cli" | "tui" | "subagent" | "config";

export interface ConsoleCopy {
  readonly groupLabels: Record<CommandGroup, string>;
  readonly commands: ReadonlyArray<{
    readonly group: CommandGroup;
    readonly key: string;
    readonly what: string;
  }>;
  readonly examples: ReadonlyArray<string>;
  readonly prefill: string;
  readonly cliCheck: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly cliDiagnostics: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly cliProject: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly tuiHarnesses: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly tuiConnect: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly tuiCompact: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly subagent: {
    readonly titlePrefix: string;
    readonly summary: string;
    readonly labels: {
      readonly agent: string;
      readonly child: string;
      readonly bridge: string;
      readonly result: string;
    };
    readonly bridgeText: string;
    readonly resultText: string;
    readonly defaultTask: string;
    readonly harnesses: Record<
      HarnessId,
      { readonly session: string; readonly model: string }
    >;
  };
  readonly configSnippet: {
    readonly title: string;
    readonly summary: string;
    readonly note: string;
  };
  readonly envBypass: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly safeDisable: {
    readonly title: string;
    readonly summary: string;
    readonly lines: ReadonlyArray<{
      readonly tone: "prompt" | "agent" | "tool" | "plan" | "muted" | "ok";
      readonly label: string;
      readonly text: string;
    }>;
  };
  readonly retiredMigration: {
    readonly titlePrefix: string;
    readonly hostedSummary: string;
    readonly quarantinedSummary: string;
    readonly delegateSummary: string;
    readonly setupSummary: string;
    readonly labels: {
      readonly retired: string;
      readonly replaceWith: string;
      readonly why: string;
    };
    readonly hostedReplace: string;
    readonly hostedWhy: string;
    readonly quarantinedReplace: string;
    readonly quarantinedWhy: string;
    readonly delegateReplace: string;
    readonly delegateWhy: string;
    readonly setupReplace: string;
    readonly setupWhy: string;
  };
  readonly unknown: { readonly title: string; readonly summary: string };
  readonly emptyTitle: string;
}

export const CONSOLE_COPY: Record<Locale, ConsoleCopy> = {
  en: {
    groupLabels: {
      cli: "CLI & Diagnostics",
      tui: "TUI & Continuity",
      subagent: "Builtin Subagent",
      config: "Config & Safety",
    },
    commands: [
      {
        group: "cli",
        key: "npx hmoc-steward-acp --check",
        what: "Read-only host & 5-harness binary scan",
      },
      {
        group: "cli",
        key: "npx hmoc-steward-acp --diagnostics --json",
        what: "Redacted compatibility & auth-store report",
      },
      {
        group: "cli",
        key: "npx hmoc-steward-acp --project .",
        what: "Wire Steward into ./opencode.json safely",
      },
      {
        group: "tui",
        key: "/acp-harnesses",
        what: "Open native harness & account dialog (aliases: /harnesses, /acp)",
      },
      {
        group: "tui",
        key: "/connect",
        what: "Sync multi-account vendor logins (GROK_HOME, CLAUDE_CONFIG_DIR, COPILOT_HOME)",
      },
      {
        group: "tui",
        key: "/compact",
        what: "Barrier-aware in-place compaction or clean rotate-fresh session",
      },
      {
        group: "subagent",
        key: "subagent devin-delegate",
        what: "Run Devin in a native OpenCode child session (resumable via session/load)",
      },
      {
        group: "subagent",
        key: "subagent antigravity-delegate",
        what: "Run Antigravity child turns (internal foreign children map to ses_fsub*)",
      },
      {
        group: "subagent",
        key: "subagent claude-acp-delegate",
        what: "Dispatch Claude Agent ACP (0.115.0) as a builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent cursor-delegate",
        what: "Dispatch Cursor / Grok Build 2.x as a builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent github-copilot-delegate",
        what: "Dispatch GitHub Copilot ACP (leaves built-in github-copilot untouched)",
      },
      {
        group: "config",
        key: "harnesses.cursor",
        what: "Configure bin, bridge mode (true | same-provider | false), or aliases",
      },
      {
        group: "config",
        key: "HMOC_STEWARD_STARTUP_DISCOVERY=off",
        what: "Per-process startup probe bypass (0 session/new frames)",
      },
      {
        group: "config",
        key: "-hivemind-steward-oc-devin",
        what: "Disable plugin cleanly in opencode.json without uninstalling",
      },
    ],
    examples: [
      "npx hmoc-steward-acp --check",
      "npx hmoc-steward-acp --diagnostics --json",
      "/acp-harnesses",
      "subagent antigravity-delegate",
      "harnesses.cursor",
    ],
    prefill: "subagent devin-delegate fix the flaky retry test",
    cliCheck: {
      title: "npx hmoc-steward-acp --check",
      summary:
        "Read-only prerequisite scan across OpenCode V2 (>=2.1.4 <3) and all 5 Harness CLIs. Writes zero files and runs zero prompt frames.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --check" },
        { tone: "ok", label: "host", text: "OpenCode V2 2.4.5 · plugin API ok" },
        { tone: "agent", label: "devin", text: "devin acp (3000.16.16) · signed in" },
        { tone: "agent", label: "antigravity", text: "agy acp (1.5.25) · fallback 1.4.3 ready" },
        { tone: "agent", label: "cursor", text: "grok / cursor-agent (2026.12.04) · GROK_HOME ok" },
        { tone: "muted", label: "copilot", text: "copilot --acp (1.0.121) · Auto / Account default" },
      ],
    },
    cliDiagnostics: {
      title: "npx hmoc-steward-acp --diagnostics --json",
      summary:
        "Outputs a redacted JSON compatibility report: scrubs tokens, JWTs, PEM keys, emails, and user home paths before pasting into issues.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --diagnostics --json" },
        { tone: "tool", label: "redact", text: "scrubbed: tokens, JWTs, PEM keys, emails, $HOME" },
        { tone: "ok", label: "status", text: '{"steward":"0.7.1","runtimeDeps":3,"anchors":48,"harnesses":5}' },
      ],
    },
    cliProject: {
      title: "npx hmoc-steward-acp --project .",
      summary:
        "Wires hmoc-steward-acp@0.7.1 into ./opencode.json while preserving comments and keeping zero vendor secrets in project config.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --project ." },
        { tone: "tool", label: "patch", text: './opencode.json -> plugins: ["hmoc-steward-acp@0.7.1"]' },
        { tone: "ok", label: "next", text: "Restart OpenCode V2 or inspect with --check" },
      ],
    },
    tuiHarnesses: {
      title: "/acp-harnesses",
      summary:
        "Opens Steward's RPC-isolated TUI dialog (mirrors Settings > ACP Harnesses in Desktop) to inspect active baselines, aliases, and isolated account stores.",
      lines: [
        { tone: "prompt", label: "tui", text: "/acp-harnesses" },
        { tone: "agent", label: "rpc", text: "STEWARD_PROVIDER_RPC · 5 harnesses registered" },
        { tone: "ok", label: "accounts", text: "devin | antigravity | claude-acp | cursor | github-copilot-acp" },
      ],
    },
    tuiConnect: {
      title: "/connect",
      summary:
        "Uses OpenCode's native /connect flow synced with /acp-harnesses so each account stays isolated in vendor directories (GROK_HOME, CLAUDE_CONFIG_DIR, COPILOT_HOME).",
      lines: [
        { tone: "prompt", label: "tui", text: "/connect" },
        { tone: "tool", label: "auth", text: "Isolated vendor home · zero credentials in opencode.json" },
        { tone: "ok", label: "synced", text: "Catalog refreshed via bounded session/new (0 prompt frames)" },
      ],
    },
    tuiCompact: {
      title: "/compact",
      summary:
        "Barrier-aware compaction: warm ACP peers compact in place preserving role scope; cold or native barriers cleanly rotate-fresh and replay post-barrier turns.",
      lines: [
        { tone: "prompt", label: "tui", text: "/compact" },
        { tone: "plan", label: "barrier", text: "Warm peer: in-place · Cold barrier: rotate-fresh + replay" },
        { tone: "ok", label: "state", text: "SessionBindingDocument updated · zero duplicate prompts" },
      ],
    },
    subagent: {
      titlePrefix: "Builtin subagent · ",
      summary:
        "OpenCode's native subagent tool dispatches the task into a real OpenCode child session bound to the target ACP Harness, with background async and session/load resume.",
      labels: {
        agent: "delegate",
        child: "child",
        bridge: "bridge",
        result: "result",
      },
      bridgeText: "opencode_subagent MCP bridge active (ses_fsub* projection)",
      resultText: "Delivered cleanly to OpenCode root transcript",
      defaultTask: "inspect failing checks and propose minimal patch",
      harnesses: {
        devin: { session: "ses_4f9c…", model: "devin/swe-2-high#max" },
        antigravity: { session: "ses_7Kq2…", model: "antigravity/gemini-4-neon#xhigh" },
        "claude-acp": { session: "ses_9Ac1…", model: "claude-acp (0.115.0)" },
        cursor: { session: "ses_2Cr8…", model: "cursor (Grok Build 2.x)" },
        "github-copilot-acp": { session: "ses_5Cp4…", model: "nd-delegate (Auto / Account default)" },
      },
    },
    configSnippet: {
      title: "opencode.json · harnesses.*",
      summary:
        "Per-project harness tuning: override explicit bin (fails closed if missing), configure opencode_subagent bridge mode, or select Copilot runtimeVariant.",
      note: 'Aliases accepted: claude -> claude-acp; grok-build / grok -> cursor. Retired 0.6.x keys refuse load.',
    },
    envBypass: {
      title: "HMOC_STEWARD_STARTUP_DISCOVERY=off",
      summary:
        "Per-process environment bypass that skips startup session/new catalog discovery when you want instant offline OpenCode boot.",
      lines: [
        { tone: "prompt", label: "env", text: "HMOC_STEWARD_STARTUP_DISCOVERY=off opencode" },
        { tone: "muted", label: "probe", text: "0 session/new frames · 0 prompt frames" },
        { tone: "ok", label: "ready", text: "Providers remain selectable via static defaults" },
      ],
    },
    safeDisable: {
      title: "Safe plugin disable",
      summary:
        "Disable Steward cleanly in your global or project opencode.json without uninstalling packages or losing vendor auth.",
      lines: [
        { tone: "tool", label: "json", text: '{ "plugins": ["-hivemind-steward-oc-devin"] }' },
        { tone: "ok", label: "effect", text: "Server & TUI hooks bypassed on next OpenCode launch" },
      ],
    },
    retiredMigration: {
      titlePrefix: "Retired 0.6.x command · ",
      hostedSummary:
        "0.7.1 replaced custom 0.6.x hosted-session slash commands with native Harness-as-Model: pick the provider/model directly in OpenCode's model picker.",
      quarantinedSummary:
        "Freebuff was quarantined under legacy/ before 0.7.0 and is NOT one of Steward's 5 active ACP Harnesses.",
      delegateSummary:
        "0.7.1 retired the custom delegate facade in favor of OpenCode's native builtin subagent tool.",
      setupSummary:
        "0.7.1 removed setup wizards and doctor tools: startup discovery is zero-setup, and diagnostics moved to CLI --check / --diagnostics and /acp-harnesses.",
      labels: {
        retired: "retired",
        replaceWith: "0.7.1",
        why: "change",
      },
      hostedReplace: "Select devin/* or antigravity/* in OpenCode's model picker (or /acp-harnesses)",
      hostedWhy: "OpenCode V2 natively owns root transcripts, diffs, and permissions",
      quarantinedReplace: "Use devin, antigravity, claude-acp, cursor, or github-copilot-acp",
      quarantinedWhy: "Quarantined to legacy/ · Freebuff remains external-only via referral",
      delegateReplace: "subagent devin-delegate | subagent antigravity-delegate | subagent cursor-delegate",
      delegateWhy: "Native OpenCode child sessions with session/load and ses_fsub* projection",
      setupReplace: "npx hmoc-steward-acp --check  |  --diagnostics --json  |  /acp-harnesses",
      setupWhy: "Zero-setup startup discovery (0 prompt frames) + native /connect auth",
    },
    unknown: {
      title: "Not a 0.7.1 Steward command",
      summary:
        "Try npx hmoc-steward-acp --check, /acp-harnesses, /compact, subagent antigravity-delegate, or harnesses.cursor.",
    },
    emptyTitle: "Type a 0.7.1 command",
  },
  vi: {
    groupLabels: {
      cli: "CLI & Chẩn đoán",
      tui: "TUI & Liên tục",
      subagent: "Builtin Subagent",
      config: "Cấu hình & An toàn",
    },
    commands: [
      {
        group: "cli",
        key: "npx hmoc-steward-acp --check",
        what: "Quét read-only host OpenCode và cả 5 CLI harness",
      },
      {
        group: "cli",
        key: "npx hmoc-steward-acp --diagnostics --json",
        what: "Xuất báo cáo tương thích đã lọc bí mật (tokens, JWT, $HOME)",
      },
      {
        group: "cli",
        key: "npx hmoc-steward-acp --project .",
        what: "Gắn Steward vào ./opencode.json an toàn",
      },
      {
        group: "tui",
        key: "/acp-harnesses",
        what: "Mở hộp thoại harness & tài khoản (alias: /harnesses, /acp)",
      },
      {
        group: "tui",
        key: "/connect",
        what: "Đồng bộ đa tài khoản vendor (GROK_HOME, CLAUDE_CONFIG_DIR, COPILOT_HOME)",
      },
      {
        group: "tui",
        key: "/compact",
        what: "Nén tại chỗ có nhận thức barrier hoặc xoay phiên mới sạch sẽ",
      },
      {
        group: "subagent",
        key: "subagent devin-delegate",
        what: "Chạy Devin trong phiên con OpenCode thật (khôi phục qua session/load)",
      },
      {
        group: "subagent",
        key: "subagent antigravity-delegate",
        what: "Chạy lượt con Antigravity (subagent nội bộ ánh xạ lên ses_fsub*)",
      },
      {
        group: "subagent",
        key: "subagent claude-acp-delegate",
        what: "Giao việc cho Claude Agent ACP (0.115.0) qua builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent cursor-delegate",
        what: "Giao việc cho Cursor / Grok Build 2.x qua builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent github-copilot-delegate",
        what: "Giao việc cho GitHub Copilot ACP (giữ nguyên github-copilot mặc định)",
      },
      {
        group: "config",
        key: "harnesses.cursor",
        what: "Cấu hình bin, chế độ bridge (true | same-provider | false), hoặc alias",
      },
      {
        group: "config",
        key: "HMOC_STEWARD_STARTUP_DISCOVERY=off",
        what: "Bỏ qua probe lúc khởi động cho tiến trình hiện tại (0 frame session/new)",
      },
      {
        group: "config",
        key: "-hivemind-steward-oc-devin",
        what: "Tắt plugin sạch sẽ trong opencode.json mà không cần gỡ cài đặt",
      },
    ],
    examples: [
      "npx hmoc-steward-acp --check",
      "npx hmoc-steward-acp --diagnostics --json",
      "/acp-harnesses",
      "subagent antigravity-delegate",
      "harnesses.cursor",
    ],
    prefill: "subagent devin-delegate sửa test retry chập chờn",
    cliCheck: {
      title: "npx hmoc-steward-acp --check",
      summary:
        "Quét điều kiện đọc-chỉ trên OpenCode V2 (>=2.1.4 <3) và cả 5 CLI harness. Không ghi file và không gửi frame prompt nào.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --check" },
        { tone: "ok", label: "host", text: "OpenCode V2 2.4.5 · plugin API đạt" },
        { tone: "agent", label: "devin", text: "devin acp (3000.16.16) · đã đăng nhập" },
        { tone: "agent", label: "antigravity", text: "agy acp (1.5.25) · dự phòng 1.4.3 sẵn sàng" },
        { tone: "agent", label: "cursor", text: "grok / cursor-agent (2026.12.04) · GROK_HOME đạt" },
        { tone: "muted", label: "copilot", text: "copilot --acp (1.0.121) · Auto / Account default" },
      ],
    },
    cliDiagnostics: {
      title: "npx hmoc-steward-acp --diagnostics --json",
      summary:
        "Xuất báo cáo JSON đã che bí mật: tự động lọc token, JWT, khóa PEM, email và đường dẫn home trước khi gửi issue.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --diagnostics --json" },
        { tone: "tool", label: "redact", text: "đã che: token, JWT, PEM key, email, $HOME" },
        { tone: "ok", label: "status", text: '{"steward":"0.7.1","runtimeDeps":3,"anchors":48,"harnesses":5}' },
      ],
    },
    cliProject: {
      title: "npx hmoc-steward-acp --project .",
      summary:
        "Gắn hmoc-steward-acp@0.7.1 vào ./opencode.json, giữ nguyên comment và không lưu bất kỳ bí mật vendor nào trong config dự án.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --project ." },
        { tone: "tool", label: "patch", text: './opencode.json -> plugins: ["hmoc-steward-acp@0.7.1"]' },
        { tone: "ok", label: "tiếp", text: "Khởi động lại OpenCode V2 hoặc kiểm tra bằng --check" },
      ],
    },
    tuiHarnesses: {
      title: "/acp-harnesses",
      summary:
        "Mở hộp thoại TUI tách qua RPC (đồng bộ với Settings > ACP Harnesses trên Desktop) để xem baseline, alias và thư mục tài khoản cô lập.",
      lines: [
        { tone: "prompt", label: "tui", text: "/acp-harnesses" },
        { tone: "agent", label: "rpc", text: "STEWARD_PROVIDER_RPC · đã đăng ký 5 harness" },
        { tone: "ok", label: "accounts", text: "devin | antigravity | claude-acp | cursor | github-copilot-acp" },
      ],
    },
    tuiConnect: {
      title: "/connect",
      summary:
        "Dùng luồng /connect gốc của OpenCode đồng bộ với /acp-harnesses, cô lập từng tài khoản theo thư mục vendor (GROK_HOME, CLAUDE_CONFIG_DIR, COPILOT_HOME).",
      lines: [
        { tone: "prompt", label: "tui", text: "/connect" },
        { tone: "tool", label: "auth", text: "Vendor home cô lập · 0 credential trong opencode.json" },
        { tone: "ok", label: "synced", text: "Làm mới catalog qua session/new giới hạn (0 prompt frame)" },
      ],
    },
    tuiCompact: {
      title: "/compact",
      summary:
        "Nén có nhận thức barrier: peer ACP ấm nén tại chỗ giữ nguyên quyền role; barrier lạnh hoặc native xoay phiên mới sạch sẽ và phát lại các lượt sau barrier.",
      lines: [
        { tone: "prompt", label: "tui", text: "/compact" },
        { tone: "plan", label: "barrier", text: "Peer ấm: tại chỗ · Barrier lạnh: xoay phiên + replay" },
        { tone: "ok", label: "state", text: "Đã cập nhật SessionBindingDocument · không lặp prompt" },
      ],
    },
    subagent: {
      titlePrefix: "Builtin subagent · ",
      summary:
        "Công cụ subagent gốc của OpenCode giao việc vào phiên con OpenCode thật gắn với Harness ACP đích, hỗ trợ chạy nền và khôi phục qua session/load.",
      labels: {
        agent: "giao việc",
        child: "phiên con",
        bridge: "cầu nối",
        result: "kết quả",
      },
      bridgeText: "Cầu nối MCP opencode_subagent đang bật (ánh xạ ses_fsub*)",
      resultText: "Đã trả kết quả sạch sẽ về transcript gốc của OpenCode",
      defaultTask: "rà soát check lỗi và đề xuất bản vá tối giản",
      harnesses: {
        devin: { session: "ses_4f9c…", model: "devin/swe-2-high#max" },
        antigravity: { session: "ses_7Kq2…", model: "antigravity/gemini-4-neon#xhigh" },
        "claude-acp": { session: "ses_9Ac1…", model: "claude-acp (0.115.0)" },
        cursor: { session: "ses_2Cr8…", model: "cursor (Grok Build 2.x)" },
        "github-copilot-acp": { session: "ses_5Cp4…", model: "nd-delegate (Auto / Account default)" },
      },
    },
    configSnippet: {
      title: "opencode.json · harnesses.*",
      summary:
        "Tinh chỉnh từng dự án: chỉ định bin tường minh (fail-closed nếu thiếu), chỉnh chế độ bridge opencode_subagent, hoặc chọn runtimeVariant cho Copilot.",
      note: 'Hỗ trợ alias: claude -> claude-acp; grok-build / grok -> cursor. Khóa 0.6.x cũ bị từ chối nạp.',
    },
    envBypass: {
      title: "HMOC_STEWARD_STARTUP_DISCOVERY=off",
      summary:
        "Biến môi trường theo tiến trình giúp bỏ qua bước dò catalog session/new khi bạn muốn mở OpenCode tức thì ở chế độ offline.",
      lines: [
        { tone: "prompt", label: "env", text: "HMOC_STEWARD_STARTUP_DISCOVERY=off opencode" },
        { tone: "muted", label: "probe", text: "0 frame session/new · 0 frame prompt" },
        { tone: "ok", label: "ready", text: "Provider vẫn chọn được qua cấu hình mặc định tĩnh" },
      ],
    },
    safeDisable: {
      title: "Tắt plugin an toàn",
      summary:
        "Tắt Steward sạch sẽ trong opencode.json toàn cục hoặc dự án mà không cần gỡ gói hay mất phiên đăng nhập vendor.",
      lines: [
        { tone: "tool", label: "json", text: '{ "plugins": ["-hivemind-steward-oc-devin"] }' },
        { tone: "ok", label: "effect", text: "Bỏ qua cả Server & TUI hook ở lần mở OpenCode kế tiếp" },
      ],
    },
    retiredMigration: {
      titlePrefix: "Lệnh 0.6.x đã nghỉ hưu · ",
      hostedSummary:
        "0.7.1 đã thay các slash command phiên hosted 0.6.x bằng Harness-as-Model: chọn thẳng provider/model trong bộ chọn model gốc của OpenCode.",
      quarantinedSummary:
        "Freebuff đã được cách ly vào legacy/ trước 0.7.0 và KHÔNG nằm trong 5 ACP Harness đang hoạt động của Steward.",
      delegateSummary:
        "0.7.1 đã bỏ lớp delegate tùy biến cũ để dùng công cụ builtin subagent gốc của OpenCode.",
      setupSummary:
        "0.7.1 đã bỏ wizard cài đặt và tool doctor: discovery khi khởi động không cần setup, còn chẩn đoán chuyển sang CLI --check / --diagnostics và /acp-harnesses.",
      labels: {
        retired: "đã bỏ",
        replaceWith: "0.7.1",
        why: "lý do",
      },
      hostedReplace: "Chọn devin/* hoặc antigravity/* trong model picker của OpenCode (hoặc /acp-harnesses)",
      hostedWhy: "OpenCode V2 quản lý trực tiếp transcript gốc, diff và bảng quyền",
      quarantinedReplace: "Dùng devin, antigravity, claude-acp, cursor, hoặc github-copilot-acp",
      quarantinedWhy: "Đã cách ly vào legacy/ · Freebuff chỉ là liên kết giới thiệu bên ngoài",
      delegateReplace: "subagent devin-delegate | subagent antigravity-delegate | subagent cursor-delegate",
      delegateWhy: "Phiên con OpenCode gốc hỗ trợ session/load và ánh xạ ses_fsub*",
      setupReplace: "npx hmoc-steward-acp --check  |  --diagnostics --json  |  /acp-harnesses",
      setupWhy: "Discovery không cần wizard (0 prompt frame) + đồng bộ /connect gốc",
    },
    unknown: {
      title: "Không phải lệnh Steward 0.7.1",
      summary:
        "Thử npx hmoc-steward-acp --check, /acp-harnesses, /compact, subagent antigravity-delegate, hoặc harnesses.cursor.",
    },
    emptyTitle: "Gõ một lệnh 0.7.1",
  },
};
