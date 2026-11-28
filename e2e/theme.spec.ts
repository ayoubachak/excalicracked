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
