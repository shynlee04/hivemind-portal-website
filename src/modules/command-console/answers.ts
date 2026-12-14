import type { HarnessId } from "@/modules/ecosystem";
import type { Locale } from "@/modules/locale-dictionary";

export type CommandGroup = "cli" | "tui" | "subagent" | "config";

export interface MigrationCopy {
  readonly summary: string;
  readonly replace: string;
  readonly why: string;
}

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
    readonly labels: {
      readonly retired: string;
      readonly replaceWith: string;
      readonly why: string;
    };
    readonly hosted: MigrationCopy;
    readonly quarantined: MigrationCopy;
    readonly delegate: MigrationCopy;
    readonly setup: MigrationCopy;
    readonly factory: MigrationCopy;
    readonly cliArgs: {
      readonly steward: MigrationCopy;
      readonly copilot: MigrationCopy;
    };
    readonly oauthLegacy: MigrationCopy;
  };
  readonly unknown: { readonly title: string; readonly summary: string };
  readonly emptyTitle: string;
}

const diagnosticsJson = '{"steward":"0.8.0","host":"2.5.1","runtimeDeps":3,"anchors":61,"homeExactTails":13,"holScore":"100/100","harnesses":5}';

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
        what: "Sync the multi-account vault in both directions with /acp-harnesses",
      },
      {
        group: "tui",
        key: "/compact",
        what: "Compact in place or seed a fresh session with protected history",
      },
      {
        group: "subagent",
        key: "subagent devin-delegate",
        what: "Run Devin in a native OpenCode child session (resumable via session/load)",
      },
      {
        group: "subagent",
        key: "subagent antigravity-delegate",
        what: "Run Antigravity child turns with automatic quota failover",
      },
      {
        group: "subagent",
        key: "subagent claude-acp-delegate",
        what: "Dispatch Claude Agent ACP (0.117.1) as a builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent cursor-delegate",
        what: "Dispatch Cursor (2026.12.10 / Grok Build) as a builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent github-copilot-delegate",
        what: "Dispatch GitHub Copilot ACP (1.0.125) without changing github-copilot",
      },
      {
        group: "config",
        key: "harnesses.cursor",
        what: "Configure the Cursor binary, same-provider-auto bridge, or aliases",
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
        { tone: "ok", label: "host", text: "OpenCode 2.5.1 · plugin API ok" },
        { tone: "agent", label: "devin", text: "devin 3000.16.16 · signed in" },
        { tone: "agent", label: "antigravity", text: "agy 1.5.30 · managed 1.4.3 (macOS/Win)" },
        { tone: "agent", label: "claude-acp", text: "claude-agent-acp 0.117.1" },
        { tone: "agent", label: "cursor", text: "cursor 2026.12.10 (Grok Build)" },
        { tone: "agent", label: "copilot", text: "copilot 1.0.125 / 1.580.1 · CLI / language server" },
      ],
    },
    cliDiagnostics: {
      title: "npx hmoc-steward-acp --diagnostics --json",
      summary:
        "Outputs a redacted JSON compatibility report: scrubs tokens, JWTs, PEM keys, emails, and user home paths before pasting into issues.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --diagnostics --json" },
        { tone: "tool", label: "redact", text: "scrubbed: tokens, JWTs, PEM keys, emails, $HOME" },
        { tone: "ok", label: "status", text: diagnosticsJson },
      ],
    },
    cliProject: {
      title: "npx hmoc-steward-acp --project .",
      summary:
        "Adds hmoc-steward-acp@0.8.0 to ./opencode.json without changing comments or storing vendor secrets.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --project ." },
        { tone: "tool", label: "patch", text: './opencode.json -> plugins: ["hmoc-steward-acp@0.8.0"]' },
        { tone: "ok", label: "next", text: "Restart OpenCode V2 or inspect with --check" },
      ],
    },
    tuiHarnesses: {
      title: "/acp-harnesses",
      summary:
        "Manage harnesses and accounts in the TUI or in Desktop under Settings > ACP Harnesses.",
      lines: [
        { tone: "prompt", label: "tui", text: "/acp-harnesses" },
        { tone: "agent", label: "rpc", text: "@opencode/plugin/rpc · STEWARD_PROVIDER_RPC · 19 methods" },
        { tone: "ok", label: "harnesses", text: "devin | antigravity | claude-acp | cursor | github-copilot-acp" },
        { tone: "tool", label: "menu", text: "[a] Multi-account vault · [d] Granular deny store" },
        { tone: "tool", label: "menu", text: "[i] Bridge policy · [v] Write-only secrets" },
        { tone: "muted", label: "ACP-V2-47", text: "Capability-gated actions [n], [U], [f] are disabled by default in production." },
      ],
    },
    tuiConnect: {
      title: "/connect",
      summary:
        "OpenCode's /connect and Steward's /acp-harnesses sync the multi-account vault in both directions.",
      lines: [
        { tone: "prompt", label: "tui", text: "/connect" },
        { tone: "tool", label: "vault", text: "Isolated 0o700 account directories · no credentials in opencode.json" },
        { tone: "ok", label: "auth", text: "verifyManualAuth · 0 prompt frames" },
      ],
    },
    tuiCompact: {
      title: "/compact",
      summary:
        "Steward saves supportsCompact when Turn 1 ends. Warm ACP peers can compact in place. Cold or native barriers require a fresh session.",
      lines: [
        { tone: "prompt", label: "tui", text: "/compact" },
        { tone: "plan", label: "seed", text: "Cold start · 120k-character protected-tail seeding · replay post-barrier turns" },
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
        antigravity: { session: "ses_7Kq2…", model: "antigravity/gemini-4-neon#xhigh · child quota failover to gemini-4-hydrogen#xhigh" },
        "claude-acp": { session: "ses_9Ac1…", model: "claude-acp (0.117.1)" },
        cursor: { session: "ses_2Cr8…", model: "cursor (2026.12.10 / Grok Build)" },
        "github-copilot-acp": { session: "ses_5Cp4…", model: "copilot (1.0.125) · nd-delegate (Auto / Account default)" },
      },
    },
    configSnippet: {
      title: "opencode.json · harnesses.*",
      summary:
        "Per-project harness tuning: override explicit bin (fails closed if missing), configure opencode_subagent bridge mode, or select Copilot runtimeVariant.",
      note: "Steward fails closed. The plugin refuses to load if opencode.json contains credential keys such as apiKey, token, or secret.",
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
      titlePrefix: "Retired in Steward 0.8.0 or earlier · ",
      labels: {
        retired: "retired",
        replaceWith: "0.8.0",
        why: "change",
      },
      hosted: {
        summary: "Steward 0.8.0 uses native models instead of the 0.6.x hosted-session commands.",
        replace: "Select devin/* or antigravity/* in OpenCode's model picker (or /acp-harnesses)",
        why: "OpenCode V2 owns root transcripts, diffs, and permissions.",
      },
      quarantined: {
        summary: "Freebuff is not one of Steward's 5 active ACP harnesses.",
        replace: "Use devin, antigravity, claude-acp, cursor, or github-copilot-acp",
        why: "The runtime stays in legacy/. The referral link is external.",
      },
      delegate: {
        summary: "Steward 0.8.0 uses OpenCode's built-in subagent tool instead of the custom delegate command.",
        replace: "subagent devin-delegate | subagent antigravity-delegate | subagent cursor-delegate",
        why: "Native OpenCode child sessions support session/load and ses_fsub* projection.",
      },
      setup: {
        summary: "Steward 0.8.0 discovers harnesses at startup without a setup wizard.",
        replace: "npx hmoc-steward-acp --check  |  --diagnostics --json  |  /acp-harnesses",
        why: "Discovery sends no prompt frames. Use /connect to sign in.",
      },
      factory: {
        summary: "Steward 0.8.0 replaces the legacy 0.7.x factory export.",
        replace: "createStewardAcpPlugin",
        why: "The new server factory uses @opencode/plugin/rpc.",
      },
      cliArgs: {
        steward: {
          summary: "Steward 0.8.0 replaces the preview and apply subcommands with flags.",
          replace: "npx hmoc-steward-acp --check  |  --diagnostics --json  |  --project .",
          why: "Check prerequisites, print redacted diagnostics, or patch ./opencode.json.",
        },
        copilot: {
          summary: "Use the current GitHub Copilot CLI sign-in command.",
          replace: "copilot login",
          why: "The login command no longer needs an auth subcommand.",
        },
      },
      oauthLegacy: {
        summary: "Antigravity now uses one Google sign-in option for both account types.",
        replace: 'Select "Google account (Personal or Enterprise)" in /connect.',
        why: "The separate enterprise OAuth option is no longer available.",
      },
    },
    unknown: {
      title: "Not a 0.8.0 Steward command",
      summary:
        "Try npx hmoc-steward-acp --check, /acp-harnesses, /compact, subagent antigravity-delegate, or harnesses.cursor.",
    },
    emptyTitle: "Type a 0.8.0 command",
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
        what: "Đồng bộ hai chiều kho đa tài khoản với /acp-harnesses",
      },
      {
        group: "tui",
        key: "/compact",
        what: "Nén tại chỗ hoặc tạo phiên mới từ phần lịch sử được bảo vệ",
      },
      {
        group: "subagent",
        key: "subagent devin-delegate",
        what: "Chạy Devin trong phiên con OpenCode thật (khôi phục qua session/load)",
      },
      {
        group: "subagent",
        key: "subagent antigravity-delegate",
        what: "Tự chuyển mô hình khi phiên con Antigravity hết hạn mức",
      },
      {
        group: "subagent",
        key: "subagent claude-acp-delegate",
        what: "Giao việc cho Claude Agent ACP (0.117.1) qua builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent cursor-delegate",
        what: "Giao việc cho Cursor (2026.12.10 / Grok Build) qua builtin subagent",
      },
      {
        group: "subagent",
        key: "subagent github-copilot-delegate",
        what: "Giao việc cho GitHub Copilot ACP (1.0.125), giữ nguyên github-copilot mặc định",
      },
      {
        group: "config",
        key: "harnesses.cursor",
        what: "Cấu hình tệp thực thi Cursor, bridge same-provider-auto hoặc bí danh",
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
        { tone: "ok", label: "host", text: "OpenCode 2.5.1 · API plugin đạt yêu cầu" },
        { tone: "agent", label: "devin", text: "devin 3000.16.16 · đã đăng nhập" },
        { tone: "agent", label: "antigravity", text: "agy 1.5.30 · bản do Steward quản lý 1.4.3 (macOS/Win)" },
        { tone: "agent", label: "claude-acp", text: "claude-agent-acp 0.117.1" },
        { tone: "agent", label: "cursor", text: "cursor 2026.12.10 (Grok Build)" },
        { tone: "agent", label: "copilot", text: "copilot 1.0.125 / 1.580.1 · CLI / máy chủ ngôn ngữ" },
      ],
    },
    cliDiagnostics: {
      title: "npx hmoc-steward-acp --diagnostics --json",
      summary:
        "Xuất báo cáo JSON đã che bí mật: tự động lọc token, JWT, khóa PEM, email và đường dẫn home trước khi gửi issue.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --diagnostics --json" },
        { tone: "tool", label: "redact", text: "đã che: token, JWT, PEM key, email, $HOME" },
        { tone: "ok", label: "status", text: diagnosticsJson },
      ],
    },
    cliProject: {
      title: "npx hmoc-steward-acp --project .",
      summary:
        "Thêm hmoc-steward-acp@0.8.0 vào ./opencode.json, giữ nguyên chú thích và không lưu thông tin bí mật của nhà cung cấp.",
      lines: [
        { tone: "prompt", label: "cli", text: "npx hmoc-steward-acp --project ." },
        { tone: "tool", label: "patch", text: './opencode.json -> plugins: ["hmoc-steward-acp@0.8.0"]' },
        { tone: "ok", label: "tiếp", text: "Khởi động lại OpenCode V2 hoặc kiểm tra bằng --check" },
      ],
    },
    tuiHarnesses: {
      title: "/acp-harnesses",
      summary:
        "Quản lý harness và tài khoản trong TUI hoặc tại Settings > ACP Harnesses trên Desktop.",
      lines: [
        { tone: "prompt", label: "tui", text: "/acp-harnesses" },
        { tone: "agent", label: "rpc", text: "@opencode/plugin/rpc · STEWARD_PROVIDER_RPC · 19 phương thức" },
        { tone: "ok", label: "harnesses", text: "devin | antigravity | claude-acp | cursor | github-copilot-acp" },
        { tone: "tool", label: "menu", text: "[a] Kho đa tài khoản · [d] Kho quy tắc từ chối chi tiết" },
        { tone: "tool", label: "menu", text: "[i] Chính sách bridge · [v] Thông tin bí mật chỉ cho phép ghi" },
        { tone: "muted", label: "ACP-V2-47", text: "Các thao tác [n], [U], [f] phụ thuộc vào tính năng được hỗ trợ và mặc định bị tắt trong môi trường sản xuất." },
      ],
    },
    tuiConnect: {
      title: "/connect",
      summary:
        "Lệnh /connect của OpenCode và /acp-harnesses của Steward đồng bộ hai chiều kho đa tài khoản.",
      lines: [
        { tone: "prompt", label: "tui", text: "/connect" },
        { tone: "tool", label: "vault", text: "Thư mục riêng cho từng tài khoản với quyền 0o700 · không lưu thông tin xác thực trong opencode.json" },
        { tone: "ok", label: "auth", text: "verifyManualAuth · không gửi khung prompt nào" },
      ],
    },
    tuiCompact: {
      title: "/compact",
      summary:
        "Steward lưu supportsCompact khi kết thúc lượt đầu tiên. Phiên ACP đang hoạt động có thể nén tại chỗ. Nếu gặp rào cản lạnh hoặc rào cản gốc của OpenCode, Steward tạo phiên mới.",
      lines: [
        { tone: "prompt", label: "tui", text: "/compact" },
        { tone: "plan", label: "seed", text: "Khởi tạo phiên mới từ phần cuối lịch sử được bảo vệ (120k ký tự) · phát lại các lượt sau rào cản" },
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
        antigravity: { session: "ses_7Kq2…", model: "antigravity/gemini-4-neon#xhigh · phiên con chuyển sang gemini-4-hydrogen#xhigh khi hết hạn mức" },
        "claude-acp": { session: "ses_9Ac1…", model: "claude-acp (0.117.1)" },
        cursor: { session: "ses_2Cr8…", model: "cursor (2026.12.10 / Grok Build)" },
        "github-copilot-acp": { session: "ses_5Cp4…", model: "copilot (1.0.125) · nd-delegate (Auto / Account default)" },
      },
    },
    configSnippet: {
      title: "opencode.json · harnesses.*",
      summary:
        "Tinh chỉnh từng dự án: chỉ định bin tường minh (fail-closed nếu thiếu), chỉnh chế độ bridge opencode_subagent, hoặc chọn runtimeVariant cho Copilot.",
      note: "Steward từ chối nạp plugin (fail-closed) nếu opencode.json chứa khóa thông tin xác thực như apiKey, token hoặc secret.",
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
      titlePrefix: "Đã bỏ từ Steward 0.8.0 hoặc trước đó · ",
      labels: {
        retired: "đã bỏ",
        replaceWith: "0.8.0",
        why: "lý do",
      },
      hosted: {
        summary: "Với Steward 0.8.0, bạn chọn mô hình trực tiếp trong OpenCode thay vì dùng lệnh mở phiên từ xa của bản 0.6.x.",
        replace: "Chọn devin/* hoặc antigravity/* trong bộ chọn mô hình của OpenCode hoặc qua /acp-harnesses.",
        why: "OpenCode V2 quản lý lịch sử hội thoại của phiên chính, các thay đổi trong mã và quyền truy cập.",
      },
      quarantined: {
        summary: "Freebuff không nằm trong 5 harness ACP đang hoạt động của Steward.",
        replace: "Dùng devin, antigravity, claude-acp, cursor hoặc github-copilot-acp.",
        why: "Mã chạy Freebuff chỉ còn trong legacy/. Liên kết giới thiệu dẫn đến trang bên ngoài.",
      },
      delegate: {
        summary: "Steward 0.8.0 dùng công cụ subagent có sẵn trong OpenCode thay cho lệnh giao việc tùy chỉnh.",
        replace: "subagent devin-delegate | subagent antigravity-delegate | subagent cursor-delegate",
        why: "Phiên con của OpenCode hỗ trợ session/load và ánh xạ ses_fsub*.",
      },
      setup: {
        summary: "Steward 0.8.0 tự phát hiện các harness khi khởi động, không cần trình hướng dẫn thiết lập.",
        replace: "npx hmoc-steward-acp --check  |  --diagnostics --json  |  /acp-harnesses",
        why: "Quá trình phát hiện không gửi yêu cầu nào đến mô hình. Dùng /connect để đăng nhập.",
      },
      factory: {
        summary: "Steward 0.8.0 đã thay hàm khởi tạo plugin của bản 0.7.x.",
        replace: "createStewardAcpPlugin",
        why: "Hàm khởi tạo mới ở phía máy chủ dùng @opencode/plugin/rpc.",
      },
      cliArgs: {
        steward: {
          summary: "Steward 0.8.0 dùng cờ thay cho hai lệnh con preview và apply.",
          replace: "npx hmoc-steward-acp --check  |  --diagnostics --json  |  --project .",
          why: "Các cờ này lần lượt kiểm tra điều kiện cần, xuất báo cáo chẩn đoán đã ẩn dữ liệu nhạy cảm hoặc cập nhật ./opencode.json.",
        },
        copilot: {
          summary: "Dùng lệnh đăng nhập mới của GitHub Copilot CLI.",
          replace: "copilot login",
          why: "Bạn không còn cần lệnh con auth khi đăng nhập.",
        },
      },
      oauthLegacy: {
        summary: "Antigravity hiện dùng chung một cách đăng nhập Google cho tài khoản cá nhân và doanh nghiệp.",
        replace: 'Chọn "Google account (Personal or Enterprise)" trong /connect.',
        why: "Antigravity đã bỏ tùy chọn OAuth riêng cho tài khoản doanh nghiệp.",
      },
    },
    unknown: {
      title: "Không phải lệnh Steward 0.8.0",
      summary:
        "Thử npx hmoc-steward-acp --check, /acp-harnesses, /compact, subagent antigravity-delegate, hoặc harnesses.cursor.",
    },
    emptyTitle: "Nhập một lệnh của Steward 0.8.0",
  },
};
