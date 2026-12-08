import { test, expect } from "@playwright/test"
const row = (page, label) => page.locator("tr", { has: page.getByRole("cell", { name: label, exact: true }) }).locator("td").nth(1)
test.beforeEach(async ({ page }) => page.goto("/"))
test("renders feedback controls", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Unicafe" })).toBeVisible()
  for (const name of ["good", "neutral", "bad"]) await expect(page.getByRole("button", { name })).toBeVisible()
})
test("updates feedback statistics", async ({ page }) => {
  await page.getByRole("button", { name: "good" }).click()
  await page.getByRole("button", { name: "good" }).click()
  await page.getByRole("button", { name: "neutral" }).click()
  await page.getByRole("button", { name: "bad" }).click()
  await expect(row(page, "good")).toHaveText("2")
  await expect(row(page, "neutral")).toHaveText("1")
  await expect(row(page, "bad")).toHaveText("1")
  await expect(row(page, "all")).toHaveText("4")
  await expect(row(page, "average")).toHaveText("0.25")
  await expect(row(page, "positive")).toHaveText("50 %")
})
test("renders zero statistics before feedback", async ({ page }) => {
  for (const label of ["good", "neutral", "bad", "all", "average", "positive"]) await expect(row(page, label)).toHaveText(label === "positive" ? "0 %" : "0")
})
