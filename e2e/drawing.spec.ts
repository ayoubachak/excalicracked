import { readFile } from "node:fs/promises";

import type { ExportedDataState } from "@excalidraw/excalidraw/data/types";

import { expect, test } from "./fixtures";

import type { Page } from "@playwright/test";

async function saveDrawing(page: Page): Promise<ExportedDataState> {
  await page.getByTestId("main-menu-trigger").click();
  await page.getByRole("menuitem", { name: "Save to...", exact: true }).click();
  await expect(
    page.getByRole("dialog").getByText(/excalidraw\+|shareable link/i),
  ).toHaveCount(0);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Save to file", exact: true }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/\.excalidraw$/);
  return JSON.parse(await readFile(await download.path(), "utf8"));
}

test("draws, restores, and saves a diagram", async ({ page }) => {
  await page.goto("/");
  const canvas = page.locator("canvas.interactive");
  await expect(canvas).toBeVisible();
  const bounds = await canvas.boundingBox();
  if (!bounds) {
    throw new Error("Drawing canvas has no bounds");
  }

  await page.keyboard.press("r");
  await page.mouse.move(bounds.x + 400, bounds.y + 260);
  await page.mouse.down();
  await page.mouse.move(bounds.x + 530, bounds.y + 340, { steps: 10 });
  await page.mouse.up();

  const drawing = await saveDrawing(page);
  expect(drawing.type).toBe("excalidraw");
  expect(drawing.elements).toEqual([
    expect.objectContaining({ type: "rectangle", width: 130, height: 80 }),
  ]);

  const { id, x, y } = drawing.elements[0];
  await expect
    .poll(() =>
      canvas.evaluate((node) =>
        node.ownerDocument.defaultView?.localStorage.getItem("excalidraw"),
      ),
    )
    .toContain(id);

  await page.reload();
  const restored = await saveDrawing(page);
  expect(restored.elements).toEqual([
    expect.objectContaining({
      id,
      type: "rectangle",
      x,
      y,
      width: 130,
      height: 80,
    }),
  ]);
});
