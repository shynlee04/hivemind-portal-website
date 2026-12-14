import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";

const SCREENSHOT_DIR =
  process.env.PLAYWRIGHT_SHOT_DIR ??
  join(process.cwd(), "test-results/portal-0.8.0-shots");

const RENDERED_ROUTES = [
  { name: "en-home", path: "/en" },
  { name: "vi-home", path: "/vi" },
  { name: "en-steward", path: "/en/steward" },
  { name: "vi-steward", path: "/vi/steward" },
  { name: "en-substrate", path: "/en/substrate" },
  { name: "vi-substrate", path: "/vi/substrate" },
] as const;

const VIEWPORTS = [
  { label: "1440", width: 1440, height: 900 },
  { label: "390", width: 390, height: 844 },
] as const;

interface ErrorCollectors {
  readonly consoleErrors: Array<string>;
  readonly pageErrors: Array<string>;
  readonly badResponses: Array<string>;
}

function attachErrorCollectors(page: Page): ErrorCollectors {
  const consoleErrors: Array<string> = [];
  const pageErrors: Array<string> = [];
  const badResponses: Array<string> = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  page.on("response", (response) => {
    const url = response.url();
    if (url.startsWith("http://127.0.0.1") && response.status() >= 400) {
      badResponses.push(`${response.status()} ${url}`);
    }
  });

  return { consoleErrors, pageErrors, badResponses };
}

async function assertNoErrors(collectors: ErrorCollectors): Promise<void> {
  expect(collectors.consoleErrors, "console.error messages").toEqual([]);
  expect(collectors.pageErrors, "uncaught pageerror messages").toEqual([]);
  expect(collectors.badResponses, "HTTP >= 400 responses").toEqual([]);
}

async function assertLoadedImagesAndNoOverflow(
  page: Page,
  expectedWidth: number,
): Promise<void> {
  await page.evaluate(async () => {
    if ("fonts" in document) {
      await document.fonts.ready;
    }
  });

  const imgStates = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll("img"));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        });
      }),
    );
    return imgs.map((img) => ({
      src: img.getAttribute("src") ?? "",
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    }));
  });

  for (const img of imgStates) {
    expect(
      img.complete && img.naturalWidth > 0,
      `Image failed to load: ${img.src} (complete=${img.complete}, naturalWidth=${img.naturalWidth})`,
    ).toBe(true);
  }

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));

  expect(overflow.innerWidth).toBe(expectedWidth);
  expect(
    overflow.scrollWidth,
    `Horizontal overflow detected: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`,
  ).toBeLessThanOrEqual(overflow.innerWidth);
}

test.describe("Portal routes, viewports, assets, and screenshots", () => {
  test.beforeAll(() => {
    mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  for (const viewport of VIEWPORTS) {
    test(`root "/" redirects cleanly to /en at ${viewport.width}x${viewport.height}`, async ({
      page,
    }) => {
      const collectors = attachErrorCollectors(page);
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      await page.goto("/", { waitUntil: "networkidle" });
      await expect(page).toHaveURL(/\/en$/);
      await expect(page.getByTestId("home-hero")).toBeVisible();

      await assertLoadedImagesAndNoOverflow(page, viewport.width);
      await assertNoErrors(collectors);
    });

    for (const route of RENDERED_ROUTES) {
      test(`${route.path} renders cleanly with zero overflow/errors and captures ${viewport.label} screenshots`, async ({
        page,
      }) => {
        const collectors = attachErrorCollectors(page);
        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });

        await page.goto(route.path, { waitUntil: "networkidle" });
        await page.waitForTimeout(300);

        await assertLoadedImagesAndNoOverflow(page, viewport.width);

        await page.screenshot({
          path: `${SCREENSHOT_DIR}/${route.name}-${viewport.label}-top.png`,
          fullPage: false,
        });
        await page.screenshot({
          path: `${SCREENSHOT_DIR}/${route.name}-${viewport.label}-full.png`,
          fullPage: true,
        });

        await assertNoErrors(collectors);
      });
    }
  }
});

test.describe("Navigation, locale parity, and mobile drawer", () => {
  test("locale switcher preserves route across /en, /steward, and /substrate", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.goto("/en", { waitUntil: "networkidle" });
    await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");
    await page.getByTestId("locale-switcher").click();
    await expect(page).toHaveURL(/\/vi$/);
    await expect(page.locator("#top")).toHaveAttribute("lang", "vi");
    await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");

    await page.goto("/vi/steward", { waitUntil: "networkidle" });
    await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");
    await page.getByTestId("locale-switcher").click();
    await expect(page).toHaveURL(/\/en\/steward$/);
    await expect(page.locator("#top")).toHaveAttribute("lang", "en");
    await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");

    await page.goto("/en/substrate", { waitUntil: "networkidle" });
    await page.getByTestId("locale-switcher").click();
    await expect(page).toHaveURL(/\/vi\/substrate$/);
    await expect(page.locator("#top")).toHaveAttribute("lang", "vi");

    await assertNoErrors(collectors);
  });

  test("mobile nav drawer opens, navigates, and closes at 390x844", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 390, height: 844 });

    await page.goto("/en", { waitUntil: "networkidle" });
    const toggle = page.getByTestId("mobile-menu-toggle");
    await expect(toggle).toBeVisible();
    const toggleBox = await toggle.boundingBox();
    expect(toggleBox).not.toBeNull();
    expect((toggleBox?.x ?? 0) + (toggleBox?.width ?? 0)).toBeLessThanOrEqual(390);
    const installBox = await page.getByTestId("hero-quick-install").boundingBox();
    expect(installBox).not.toBeNull();
    expect((installBox?.x ?? 0) + (installBox?.width ?? 0)).toBeLessThanOrEqual(390);
    await expect(page.getByTestId("header-install-cta")).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByTestId("mobile-nav")).toHaveCount(0);

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByTestId("mobile-nav")).toBeVisible();

    await page
      .getByTestId("mobile-nav")
      .locator('a[href="/en/steward"]')
      .click();
    await expect(page).toHaveURL(/\/en\/steward$/);
    await expect(page.getByTestId("mobile-nav")).toHaveCount(0);

    await toggle.click();
    await expect(page.getByTestId("mobile-nav")).toBeVisible();
    await toggle.click();
    await expect(page.getByTestId("mobile-nav")).toHaveCount(0);

    await assertNoErrors(collectors);
  });
});

test.describe("Home interactive experiences", () => {
  test("HeroTopology node selection updates topology detail cleanly", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en", { waitUntil: "networkidle" });

    const topology = page.getByTestId("hero-topology");
    await expect(topology).toBeVisible();
    const detail = page.getByTestId("topology-detail");

    await page.getByTestId("topology-node-antigravity").click();
    await expect(detail).toContainText("Antigravity");
    await expect(detail).toContainText("gemini-4-neon#xhigh");
    await expect(detail).toContainText("agy-dual");

    await page.getByTestId("topology-node-substrate").click();
    await expect(detail).toContainText("Substrate");
    await expect(detail).toContainText("~/.hivemind/");

    await page.getByTestId("topology-node-devin").click();
    await expect(detail).toContainText("Devin");

    await expect(page.getByTestId("tos-compliance-banner")).toContainText(
      "ToS Section 6",
    );
    await expect(page.getByTestId("hol-trust-sheet")).toContainText("100/100");

    await page.goto("/vi", { waitUntil: "networkidle" });
    await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");
    await expect(page.getByTestId("hol-trust-sheet")).toContainText("100/100");

    await assertNoErrors(collectors);
  });

  test("Orchestration Explorer switches harnesses and Team Mode", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en", { waitUntil: "networkidle" });

    const detail = page.getByTestId("harness-detail-card");
    await page.getByTestId("harness-tab-antigravity").click();
    await expect(detail).toContainText("antigravity-delegate");

    await page.getByTestId("harness-tab-cursor").click();
    await expect(detail).toContainText("cursor-delegate");
    await expect(detail).toContainText("2026.12.10");
    await expect(detail).toContainText("Grok Build");
    await expect(detail).toContainText("cursor-grok-xdg");

    await page.getByTestId("harness-tab-github-copilot-acp").click();
    await expect(detail).toContainText("github-copilot-acp");
    await expect(detail).toContainText("github-copilot-delegate");
    await expect(detail).toContainText("copilot-home-xdg");

    await page.getByTestId("orchestration-tab-team").click();
    const teamPanel = page.getByTestId("team-mode-panel");
    await expect(teamPanel).toBeVisible();
    await expect(teamPanel).toContainText("antigravity/gemini-4-neon#xhigh");
    await expect(teamPanel).toContainText("executor.md");
    await expect(teamPanel).toContainText("judge.md");
    await expect(teamPanel).toContainText("image-generator");

    await assertNoErrors(collectors);
  });

  test("Infographic Showcase switches plates, opens lightbox, and closes on Escape", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en", { waitUntil: "networkidle" });

    const img = page.getByTestId("infographic-active-image");
    await page.getByTestId("infographic-tab-security").click();
    await expect(img).toHaveAttribute(
      "src",
      /05-security-and-permission-defense\.png$/,
    );

    await page.getByTestId("infographic-tab-architecture").click();
    await expect(img).toHaveAttribute(
      "src",
      /02-canonical-architecture-layers\.png$/,
    );

    await page.getByTestId("infographic-expand-btn").click();
    const lightbox = page.getByTestId("media-lightbox");
    await expect(lightbox).toBeVisible();
    const lightboxLoaded = await lightbox
      .locator("img")
      .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(lightboxLoaded).toBe(true);

    await page.keyboard.press("Escape");
    await expect(lightbox).toHaveCount(0);

    await assertNoErrors(collectors);
  });

  test("Substrate Preview tabs switch live E4.6 screenshots", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en", { waitUntil: "networkidle" });

    const previewImg = page.getByTestId("substrate-preview-image");
    await page.getByTestId("substrate-preview-tab-map").click();
    await expect(previewImg).toHaveAttribute(
      "src",
      /04-map-canvas-and-fatigue-popover\.png$/,
    );

    await page.getByTestId("substrate-preview-tab-setup").click();
    await expect(previewImg).toHaveAttribute(
      "src",
      /05-setup-harnesses-embedder-skills\.png$/,
    );

    await page.getByTestId("substrate-preview-tab-hub").click();
    await expect(previewImg).toHaveAttribute(
      "src",
      /06-multi-project-control-center\.png$/,
    );

    await assertNoErrors(collectors);
  });

  test("Install Configurator updates steps across plugin and scope toggles", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en", { waitUntil: "networkidle" });

    const steps = page.getByTestId("install-steps-list");
    await expect(steps).toContainText("opencode plugin add hmoc-steward-acp@0.8.0");
    await expect(steps).toContainText("npx hivemind-substrate");

    await page.getByTestId("install-plugin-steward").click();
    await page.getByTestId("install-scope-project").click();
    await expect(steps).toContainText("npx hmoc-steward-acp --project .");
    await expect(steps).toContainText("npx hmoc-steward-acp --check");
    await expect(steps).toContainText("/acp-harnesses");
    await expect(steps).not.toContainText("hivemind-substrate");

    await page.getByTestId("install-plugin-substrate").click();
    await page.getByTestId("install-scope-global").click();
    await expect(steps).toContainText("opencode plugin add hivemind-substrate");
    await expect(steps).toContainText("npx hivemind-substrate");
    await expect(steps).not.toContainText("hmoc-steward-acp@0.8.0");

    await assertNoErrors(collectors);
  });
});

test.describe("Reduced-motion HeroTopology SVG fallback", () => {
  test.use({ reducedMotion: "reduce" });

  test("renders interactive 2D SVG topology fallback cleanly under prefers-reduced-motion: reduce", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en", { waitUntil: "networkidle" });

    const topology = page.getByTestId("hero-topology");
    await expect(topology).toHaveAttribute("data-mode", "svg");

    const svgFallback = page.getByTestId("topology-svg-fallback");
    await expect(svgFallback).toBeVisible();

    const detail = page.getByTestId("topology-detail");
    await svgFallback.getByRole("button", { name: "Antigravity" }).click();
    await expect(detail).toContainText("Antigravity");

    await page.getByTestId("topology-node-substrate").click();
    await expect(detail).toContainText("Substrate");

    await assertNoErrors(collectors);
  });
});

test.describe("Steward page interactions (/en/steward & /vi/steward)", () => {
  test("0.8.0 hero metrics, showcase workbench + lightbox, matrix isolation badges, mediator, config, and console work", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en/steward", { waitUntil: "networkidle" });

    await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");
    await expect(page.getByTestId("steward-hero")).toContainText(
      "opencode plugin add hmoc-steward-acp@0.8.0",
    );

    const heroMetrics = page.getByTestId("steward-hero-metrics");
    await expect(heroMetrics.locator("dt")).toHaveText([
      "Active Harnesses",
      "Runtime Deps",
      "Protected Anchors",
      "HOL Security Scan",
    ]);
    await expect(heroMetrics.locator("dd")).toHaveText([
      "5",
      "3",
      "61",
      "100/100",
    ]);

    const showcase = page.getByTestId("steward-v080-showcase");
    await expect(showcase).toBeVisible();
    const showcasePanel = page.getByTestId("steward-showcase-panel");
    await expect(showcasePanel).toContainText("@opencode/plugin/rpc");
    await expect(showcasePanel).toContainText("STEWARD_PROVIDER_RPC");

    await page.getByTestId("steward-showcase-tab-isolation").click();
    await expect(showcasePanel).toContainText("0o700");
    await expect(showcasePanel).toContainText("WorkspaceEnginePool");

    await page.getByTestId("steward-showcase-tab-bridge").click();
    await expect(showcasePanel).toContainText("same-provider-auto");
    await expect(showcasePanel).toContainText("127.0.0.1");

    await page.getByTestId("steward-showcase-tab-rpc").click();
    await expect(showcasePanel).toContainText("createStewardAcpPlugin");

    const showcasePlate = page.getByTestId("steward-showcase-plate");
    await expect(showcasePlate).toHaveAttribute(
      "src",
      /080-rpc-and-multi-account-vault\.png$/,
    );
    const plateLoaded = await showcasePlate.evaluate(
      (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
    );
    expect(plateLoaded).toBe(true);

    await page.getByTestId("steward-showcase-expand-btn").click();
    const lightbox = page.getByTestId("media-lightbox");
    await expect(lightbox).toBeVisible();
    const lightboxLoaded = await lightbox
      .locator("img")
      .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(lightboxLoaded).toBe(true);
    const lightboxHeadDisplay = await page
      .getByTestId("media-lightbox-head")
      .evaluate((el) => getComputedStyle(el).display);
    expect(lightboxHeadDisplay).toBe("flex");
    const lightboxDialogBox = await page
      .getByTestId("media-lightbox-dialog")
      .boundingBox();
    const lightboxImgBox = await lightbox.locator("img").boundingBox();
    expect(lightboxDialogBox).not.toBeNull();
    expect(lightboxImgBox).not.toBeNull();
    expect(
      (lightboxImgBox?.y ?? 0) + (lightboxImgBox?.height ?? 0),
    ).toBeLessThanOrEqual(
      (lightboxDialogBox?.y ?? 0) + (lightboxDialogBox?.height ?? 0),
    );
    await page.keyboard.press("Tab");
    await expect(page.getByTestId("media-lightbox-close")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(lightbox).toHaveCount(0);

    const expectedIsolations = [
      { id: "devin", layout: "xdg-all" },
      { id: "antigravity", layout: "agy-dual" },
      { id: "claude-acp", layout: "claude-config-dir" },
      { id: "cursor", layout: "cursor-grok-xdg" },
      { id: "github-copilot-acp", layout: "copilot-home-xdg" },
    ] as const;

    for (const { id, layout } of expectedIsolations) {
      await expect(page.getByTestId(`matrix-row-${id}`)).toBeVisible();
      await expect(page.getByTestId(`matrix-isolation-${id}`)).toHaveText(
        layout,
      );
    }

    const mediator = page.getByTestId("foreign-permission-mediator");
    await expect(mediator).toContainText("61");
    await expect(mediator).toContainText("13");
    await expect(page.getByTestId("security-hol-badge")).toContainText(
      "100/100",
    );

    await page.getByTestId("anchor-chip-.aws/credentials").click();
    await expect(page.getByTestId("anchor-probe-readout")).toContainText(
      ".aws/credentials",
    );

    await page.getByTestId("security-rule-tab-2").click();
    await expect(page.getByTestId("security-rule-detail")).toContainText(
      "realpath",
    );

    const input = page.getByTestId("command-console-input");
    const runBtn = page.getByTestId("command-console-run");
    const output = page.getByTestId("command-console-output");

    await input.fill("npx hmoc-steward-acp --diagnostics --json");
    await runBtn.click();
    await expect(output).toHaveAttribute("data-kind", "cli-diagnostics");
    await expect(output).toContainText("0.8.0");
    await expect(output).toContainText("100/100");

    await input.fill("/devin");
    await runBtn.click();
    await expect(output).toHaveAttribute("data-kind", "retired-migration");
    await expect(output).toContainText("/acp-harnesses");

    await input.fill("createDevinPlugin");
    await runBtn.click();
    await expect(output).toHaveAttribute("data-kind", "retired-migration");
    await expect(output).toContainText("createStewardAcpPlugin");

    await expect(page.getByTestId("credential-guard-callout")).toBeVisible();
    await expect(page.getByTestId("credential-guard-callout")).toContainText(
      "opencode.json",
    );

    await page.goto("/vi/steward", { waitUntil: "networkidle" });
    await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");
    await expect(
      page.getByTestId("steward-hero-metrics").locator("dt"),
    ).toHaveText([
      "Harness hoạt động",
      "Runtime Deps",
      "Neo quyền bảo vệ",
      "Điểm quét HOL",
    ]);
    await expect(
      page.getByTestId("steward-hero-metrics").locator("dd"),
    ).toHaveText(["5", "3", "61", "100/100"]);

    await expect(page.getByTestId("foreign-permission-mediator")).toContainText(
      "61",
    );
    await expect(page.getByTestId("foreign-permission-mediator")).toContainText(
      "13",
    );
    await expect(page.getByTestId("security-hol-badge")).toContainText(
      "100/100",
    );
    const viProbe = page.getByTestId("anchor-probe-readout");
    await expect(viProbe).toContainText("VÀO");
    await expect(viProbe).toContainText("LUẬT HOST");
    await expect(viProbe).toContainText("Từ chối luôn thắng *:* allow");

    await expect(page.getByTestId("credential-guard-callout")).toBeVisible();

    await page.getByTestId("command-console-input").fill("createDevinPlugin");
    await page.getByTestId("command-console-run").click();
    await expect(page.getByTestId("command-console-output")).toHaveAttribute(
      "data-kind",
      "retired-migration",
    );
    await expect(page.getByTestId("command-console-output")).toContainText(
      "createStewardAcpPlugin",
    );

    await assertNoErrors(collectors);
  });

  test("StewardHero 4 localized metrics fit with zero overflow at 390x844 in en and vi", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 390, height: 844 });

    for (const path of ["/en/steward", "/vi/steward"] as const) {
      await page.goto(path, { waitUntil: "networkidle" });
      await expect(page.getByTestId("header-version-tag")).toHaveText("0.8.0");
      const metrics = page.getByTestId("steward-hero-metrics");
      await expect(metrics.locator("dd")).toHaveText([
        "5",
        "3",
        "61",
        "100/100",
      ]);
      const metricsBox = await metrics.boundingBox();
      expect(metricsBox).not.toBeNull();
      expect(
        (metricsBox?.x ?? 0) + (metricsBox?.width ?? 0),
      ).toBeLessThanOrEqual(390);
      const holBadgeBox = await page
        .getByTestId("security-hol-badge")
        .boundingBox();
      expect(holBadgeBox).not.toBeNull();
      expect(
        (holBadgeBox?.x ?? 0) + (holBadgeBox?.width ?? 0),
      ).toBeLessThanOrEqual(390);
      const mediatorBoxes = await page
        .getByTestId("foreign-permission-mediator")
        .locator('[data-testid="anchor-probe-readout"], [data-testid="security-rule-detail"]')
        .evaluateAll((els) =>
          els.map((el) => {
            const rect = el.getBoundingClientRect();
            return rect.right;
          }),
        );
      for (const right of mediatorBoxes) {
        expect(right).toBeLessThanOrEqual(390);
      }
      await assertLoadedImagesAndNoOverflow(page, 390);
    }

    await assertNoErrors(collectors);
  });
});

test.describe("Substrate page interactions (/en/substrate & /vi/substrate)", () => {
  test("MCP explorer, Trajectory @ Mention composer chips, 2:Map inspector, and screenshot lightbox work", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en/substrate", { waitUntil: "networkidle" });

    const mcpDetail = page.getByTestId("mcp-tool-detail");
    await page.getByTestId("mcp-tool-tab-hivemind_search").click();
    await expect(mcpDetail).toContainText("MemPalace");

    await page.getByTestId("mcp-tool-tab-hivemind_record").click();
    await expect(mcpDetail).toContainText("verification_receipt");

    await expect(page.getByTestId("composer-empty-state")).toBeVisible();
    await page.getByTestId("mention-btn-turn-1").click();
    await expect(page.locator('[data-testid^="composer-chip-"]')).toHaveCount(
      1,
    );
    await expect(page.getByTestId("composer-chip-turn-1")).toContainText(
      "@OpenCode",
    );

    await page.getByTestId("mention-btn-act-agy").click();
    await expect(page.locator('[data-testid^="composer-chip-"]')).toHaveCount(
      2,
    );

    await page.getByTestId("trace-tab-map").click();
    await expect(page.getByTestId("trace-map-panel")).toBeVisible();
    await page.getByTestId("map-node-node-agy").click();
    await expect(page.getByTestId("map-node-inspector")).toContainText(
      "node-agy",
    );

    await page.getByTestId("gallery-card-map-fatigue").locator("button").click();
    const lightbox = page.getByTestId("media-lightbox");
    await expect(lightbox).toBeVisible();
    const lightboxLoaded = await lightbox
      .locator("img")
      .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(lightboxLoaded).toBe(true);
    await page.getByTestId("media-lightbox-close").click();
    await expect(lightbox).toHaveCount(0);

    await assertNoErrors(collectors);
  });
});
