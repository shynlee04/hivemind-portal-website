import { mkdirSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const SCREENSHOT_DIR =
  "/Users/MAC/.gemini/antigravity/brain/c414a7f9-2f1f-47d5-99b6-89ad41d8f2eb/scratch/portal-redesign-shots";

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
    await page.getByTestId("locale-switcher").click();
    await expect(page).toHaveURL(/\/vi$/);
    await expect(page.locator("#top")).toHaveAttribute("lang", "vi");

    await page.goto("/vi/steward", { waitUntil: "networkidle" });
    await page.getByTestId("locale-switcher").click();
    await expect(page).toHaveURL(/\/en\/steward$/);
    await expect(page.locator("#top")).toHaveAttribute("lang", "en");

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
    await expect(detail).toContainText("ToS Section 6");

    await page.getByTestId("topology-node-substrate").click();
    await expect(detail).toContainText("Substrate");
    await expect(detail).toContainText("~/.hivemind/");

    await page.getByTestId("topology-node-devin").click();
    await expect(detail).toContainText("Devin");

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
    await expect(detail).toContainText("Grok Build 2.x");

    await page.getByTestId("harness-tab-github-copilot-acp").click();
    await expect(detail).toContainText("github-copilot-acp");
    await expect(detail).toContainText("github-copilot-delegate");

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
    await expect(steps).toContainText("opencode plugin add hmoc-steward-acp@0.7.1");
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
    await expect(steps).not.toContainText("hmoc-steward-acp@0.7.1");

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
  test("harness matrix, permission mediator, and 0.7.1 + retired command console work", async ({
    page,
  }) => {
    const collectors = attachErrorCollectors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en/steward", { waitUntil: "networkidle" });

    for (const id of [
      "devin",
      "antigravity",
      "claude-acp",
      "cursor",
      "github-copilot-acp",
    ]) {
      await expect(page.getByTestId(`matrix-row-${id}`)).toBeVisible();
    }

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

    await input.fill("npx hmoc-steward-acp --diagnostics");
    await runBtn.click();
    await expect(output).toHaveAttribute("data-kind", "cli-diagnostics");
    await expect(output).toContainText("0.7.1");

    await input.fill("/devin");
    await runBtn.click();
    await expect(output).toHaveAttribute("data-kind", "retired-migration");
    await expect(output).toContainText("/acp-harnesses");

    await page.goto("/vi/steward", { waitUntil: "networkidle" });
    await page.getByTestId("command-console-input").fill("/devin");
    await page.getByTestId("command-console-run").click();
    await expect(page.getByTestId("command-console-output")).toHaveAttribute(
      "data-kind",
      "retired-migration",
    );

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
