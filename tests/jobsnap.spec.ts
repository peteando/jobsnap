import { test, expect } from "@playwright/test";

const baseUrl = "http://localhost:3000";

test("Homepage loads successfully", async ({ page }) => {
  await page.goto(baseUrl);

  await expect(
    page.locator('a[href="/jobs/6"]').first(),
  ).toBeVisible();
});

test("Job card displays match score", async ({ page }) => {
  await page.goto(baseUrl);

  const jobCard = page.locator('a[href="/jobs/6"]').first();

  await expect(jobCard).toContainText("25%");
});

test("Job card opens correct job", async ({ page }) => {
  await page.goto(baseUrl);

  await page.locator('a[href="/jobs/6"]').first().click();

  await expect(page).toHaveURL(`${baseUrl}/jobs/6`);
});

test("Match analysis persists after refresh", async ({ page }) => {
  await page.goto(`${baseUrl}/jobs/6`);

  await expect(
    page.getByText("25%", { exact: true }),
  ).toBeVisible({ timeout: 15000 });

  await page.reload();

  await expect(
    page.getByText("25%", { exact: true }),
  ).toBeVisible({ timeout: 15000 });
});