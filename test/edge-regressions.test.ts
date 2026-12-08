import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { chromium } from "@playwright/test";

const PORTAL_ROOT = process.cwd();
const SYSTEM_CHROME =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

function resolveChromePath(): string | undefined {
  const bundled = chromium.executablePath();
  if (bundled && existsSync(bundled)) return undefined;
  if (existsSync(SYSTEM_CHROME)) return SYSTEM_CHROME;
  return undefined;
}

async function getFreePort(): Promise<number> {
  return await new Promise((resolve, reject) => {
    const server = createServer();
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (addr && typeof addr === "object") {
        const port = addr.port;
        server.close(() => resolve(port));
      } else {
        server.close(() => reject(new Error("Could not allocate free port")));
      }
    });
    server.on("error", reject);
  });
}

async function waitForServer(url: string, timeoutMs = 20_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { redirect: "manual" });
      if (res.status > 0) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

describe("Portal runtime edge regressions", () => {
  test("HeroTopology falls back to SVG with zero console.error when WebGL context is unavailable", async () => {
    const port = await getFreePort();
    const baseUrl = `http://127.0.0.1:${port}`;
    const server = spawn("bun", ["run", "start", "--", "-p", String(port)], {
      cwd: PORTAL_ROOT,
      stdio: "ignore",
      env: { ...process.env, PORT: String(port) },
    });
    const browser = await chromium.launch({
      executablePath: resolveChromePath(),
      args: ["--disable-webgl", "--disable-webgl2", "--disable-3d-apis"],
    });

    try {
      await waitForServer(`${baseUrl}/en`);
      for (const locale of ["en", "vi"] as const) {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
        });
        await context.addInitScript(() => {
          const origGetContext = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function (
            this: HTMLCanvasElement,
            type: string,
            ...args: Array<unknown>
          ) {
            if (typeof type === "string" && type.toLowerCase().includes("webgl")) {
              return null;
            }
            return origGetContext.apply(this, [type, ...args] as never);
          } as typeof HTMLCanvasElement.prototype.getContext;
        });

        const page = await context.newPage();
        const consoleErrors: Array<string> = [];
        const pageErrors: Array<string> = [];
        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        page.on("pageerror", (err) => pageErrors.push(err.message));

        await page.goto(`${baseUrl}/${locale}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(300);

        const mode = await page
          .locator('[data-testid="hero-topology"]')
          .getAttribute("data-mode");
        const svgVisible = await page
          .locator('[data-testid="topology-svg-fallback"]')
          .isVisible();

        await context.close();

        expect(mode).toBe("svg");
        expect(svgVisible).toBe(true);
        expect(pageErrors).toEqual([]);
        expect(consoleErrors).toEqual([]);
      }
    } finally {
      await browser.close();
      server.kill("SIGTERM");
    }
  }, 30_000);

  test("/vi SSR HTML and client-side /en -> /vi navigation keep <html lang='vi'> in sync", async () => {
    const port = await getFreePort();
    const baseUrl = `http://127.0.0.1:${port}`;
    const server = spawn("bun", ["run", "start", "--", "-p", String(port)], {
      cwd: PORTAL_ROOT,
      stdio: "ignore",
      env: { ...process.env, PORT: String(port) },
    });
    const browser = await chromium.launch({
      executablePath: resolveChromePath(),
    });

    try {
      await waitForServer(`${baseUrl}/en`);

      const viRes = await fetch(`${baseUrl}/vi`);
      expect(viRes.status).toBe(200);
      const viHtml = await viRes.text();
      const ssrLangMatch = viHtml.match(/<html[^>]*\slang="([^"]+)"/i);
      expect(ssrLangMatch?.[1]).toBe("vi");

      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await context.newPage();
      await page.goto(`${baseUrl}/en`, { waitUntil: "networkidle" });
      await page.locator('header a[href="/vi"]').first().click();
      await page.waitForURL("**/vi");
      await page.waitForTimeout(200);
      const clientNavLang = await page.evaluate(
        () => document.documentElement.lang,
      );
      await context.close();

      expect(clientNavLang).toBe("vi");
    } finally {
      await browser.close();
      server.kill("SIGTERM");
    }
  }, 30_000);
});
