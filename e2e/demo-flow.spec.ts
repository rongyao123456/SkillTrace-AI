import { expect, test } from "@playwright/test";

test("teacher can run the complete source-to-publish workflow", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() => localStorage.clear());
  await page.goto("/materials");
  await page.getByRole("button", { name: "Analyze Materials" }).click();
  await expect(page.getByRole("button", { name: "Analysis Complete" })).toBeVisible();
  await page.goto("/knowledge");
  await page.getByRole("button", { name: /Slicing method/ }).click();
  await expect(page.getByText("KU-07 detail")).toBeVisible();
  await page.getByRole("link", { name: /Generate 10 questions/ }).click();
  await page.getByRole("button", { name: "Generate Question Set" }).click();
  await expect(page.getByText("Question blueprint complete")).toBeVisible();
  await page.getByRole("link", { name: /Run AI Quality Review/ }).click();
  await page.getByRole("button", { name: "Run All Checks" }).click();
  await expect(page.getByText("Question blocked · Q-21")).toBeVisible();
  await page.getByRole("link", { name: /Teacher review/ }).click();
  await page.getByRole("button", { name: "Approve All Passed" }).click();
  await expect(page.getByText("10 approved · 0 remaining")).toBeVisible();
  await page.getByRole("button", { name: "Publish Question Set" }).click();
  await expect(page.getByText("Question set published")).toBeVisible();
});

test("student can answer ten questions and receive source-grounded feedback", async ({ page }) => {
  await page.goto("/practice");
  for (let index = 0; index < 10; index++) {
    const options = page.locator(".practice-options button");
    await options.nth(index === 1 ? 1 : 0).click();
    if (index < 9) await page.getByRole("button", { name: "Next", exact: true }).click();
  }
  await page.getByRole("button", { name: /Submit answers/ }).click();
  await expect(page.getByText("Practice complete")).toBeVisible();
  await expect(page.getByText("Why this answer is correct").first()).toBeVisible();
  await expect(page.getByText(/Return to the source/).first()).toBeVisible();
});
