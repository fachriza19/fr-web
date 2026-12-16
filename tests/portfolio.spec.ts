import { test, expect } from "@playwright/test";

const url = process.env.TEST_URL ?? "http://localhost:3100";

test("detects Indonesian, remembers English and fits a small phone", async ({ browser }) => {
  const page = await browser.newPage({
    locale: "id-ID", viewport: { width: 375, height: 812 }, colorScheme: "dark",
    reducedMotion: "reduce", hasTouch: true,
  });
  await page.goto(url);
  await expect(page.getByRole("heading", { name: "Proyek pilihan" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(17, 17, 16)");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  await page.getByRole("button", { name: "English" }).tap();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Selected projects" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.close();
});

test("navigate projects, dismiss details and copy the contact address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(url);
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(250, 250, 249)");
  const project = page.getByRole("button", { name: /^View project:/ });
  const first = await project.getAttribute("aria-label");
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(project).not.toHaveAttribute("aria-label", first!);
  await project.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(project).toBeFocused();
  await page.getByRole("button", { name: "Open envelope" }).click();
  await page.getByRole("button", { name: "Copy email" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("fachrizaa19@gmail.com");
});
