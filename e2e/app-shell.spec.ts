import { expect, test } from "./fixtures";

test("opens a local drawing workspace without upstream promotions", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByText("Sketch ideas. Explain systems.")).toBeVisible();
  await expect(page.getByText(/free trial|excalidraw\+|sign up/i)).toHaveCount(
    0,
  );

  await page.getByTestId("main-menu-trigger").click();
  const menu = page.getByRole("menu");
  await expect(menu.getByRole("menuitem", { name: "Open" })).toBeVisible();
  await expect(menu.getByRole("link")).toHaveCount(0);
  await expect(
    menu.getByText(/free trial|excalidraw\+|sign up|live collaboration/i),
  ).toHaveCount(0);

  await menu.getByRole("menuitem", { name: "Help" }).click();
  const help = page.getByRole("dialog");
  await expect(help.getByText("Keyboard shortcuts")).toBeVisible();
  await expect(help.getByRole("link")).toHaveCount(0);
  await page.goto("/");

  await page.getByRole("button", { name: "Library", exact: true }).click();
  await expect(
    page.getByText("Select an item on canvas to add it here."),
  ).toBeVisible();
  await expect(page.getByText(/free trial|browse libraries/i)).toHaveCount(0);
});

test("offers local Mermaid import from the command palette", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByTestId("main-menu-trigger").click();
  await page.getByRole("menuitem", { name: "Command palette" }).click();
  const palette = page.getByRole("dialog");
  await palette.getByRole("textbox").fill("mermaid");
  await palette.getByText("Import Mermaid...").click();
  await expect(
    page.getByRole("dialog").getByText("Import Mermaid", { exact: true }),
  ).toBeVisible();
});

test("takes users from the missing-page screen back to their drawing", async ({
  page,
}) => {
  test.skip(
    process.env.TEST_BUILT_APP !== "1",
    "Requires the deployed static server",
  );
  await page.goto("/missing-page");
  await expect(page.getByRole("link")).toHaveCount(1);
  await page.getByRole("link", { name: "Open ExcaliCracked" }).click();
  await expect(page.locator("canvas.interactive")).toBeVisible();
});
