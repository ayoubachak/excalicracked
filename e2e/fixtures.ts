import { test as base } from "@playwright/test";

export const test = base.extend({
  context: async ({ context, baseURL }, use) => {
    if (!baseURL) {
      throw new Error("Set a base URL for the browser tests");
    }
    const appURL = new URL(baseURL);
    await context.route("**/*", async (route) => {
      if (new URL(route.request().url()).origin === appURL.origin) {
        await route.continue();
      } else {
        await route.abort();
      }
    });
    await context.routeWebSocket(
      (url) => url.host !== appURL.host,
      async (socket) => socket.close(),
    );
    await use(context);
  },
});

export { expect } from "@playwright/test";
