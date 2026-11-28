import { defineConfig, devices } from "@playwright/test";

const builtApp = process.env.TEST_BUILT_APP === "1";
const port = builtApp ? 4177 : 4178;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  globalTimeout: 5 * 60_000,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    colorScheme: "light",
    locale: "en-US",
    serviceWorkers: "block",
    trace: "retain-on-failure",
    launchOptions: {
      // Use the browser download path instead of a native save dialog.
      args: ["--disable-blink-features=FileSystemAccessLocal"],
    },
  },
  webServer: builtApp
    ? undefined
    : {
        command: `yarn --cwd ./excalidraw-app vite --host 127.0.0.1 --port ${port} --strictPort --no-open`,
        env: {
          VITE_APP_ENABLE_ESLINT: "false",
          VITE_APP_ENABLE_TRACKING: "false",
        },
        url: baseURL,
        reuseExistingServer: false,
        timeout: 120_000,
      },
});
