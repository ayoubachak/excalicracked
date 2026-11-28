import { expect, test } from "./fixtures";

test("starts in dark mode and remembers a light theme choice", async ({
  page,
}) => {
  await page.goto("/");
  const editor = page.locator(".excalidraw");
  await expect(editor).toHaveClass(/\btheme--dark\b/);

  await page.getByTestId("main-menu-trigger").click();
  await page.getByRole("radio", { name: /^Light mode/ }).click();
  await expect(editor).not.toHaveClass(/\btheme--dark\b/);

  await page.reload();
  await expect(page.locator("canvas.interactive")).toBeVisible();
  await expect(editor).not.toHaveClass(/\btheme--dark\b/);
});

test("opens the editor even with a legacy cloud redirect cookie", async ({
  page,
  context,
  baseURL,
}) => {
  if (!baseURL) {
    throw new Error("Set a base URL for the browser tests");
  }
  await context.addCookies([
    { name: "excplus-autoredirect", value: "true", url: baseURL },
  ]);
  await page.goto("/");
  await expect(page.locator("canvas.interactive")).toBeVisible();
  await expect(page).toHaveURL(new URL("/", baseURL).href);
});
