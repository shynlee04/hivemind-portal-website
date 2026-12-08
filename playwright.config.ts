import { existsSync } from "node:fs";
import { chromium, defineConfig } from "@playwright/test";

const PORT = Number(process.env.PLAYWRIGHT_PORT ?? process.env.PORT ?? 3100);
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SYSTEM_CHROME =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

function resolveExecutablePath(): string | undefined {
  const bundled = chromium.executablePath();
  if (bundled && existsSync(bundled)) {
    return undefined;
  }
  if (existsSync(SYSTEM_CHROME)) {
    return SYSTEM_CHROME;
  }
  return undefined;
}

export default defineConfig({
  testDir: "./playwright",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    launchOptions: {
      executablePath: resolveExecutablePath(),
    },
  },
  webServer: {
    command: `bun run start -- -p ${PORT}`,
    url: `${BASE_URL}/en`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
