import { test, expect } from "@playwright/test"
const item = (page, content) => page.getByText(content, { exact: true }).locator("..")
const vote = (page, content) => item(page, content).getByRole("button", { name: "vote" })
test.beforeEach(async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { name: "Anecdotes" })).toBeVisible()
})
test("Exercise 3: voting increments the selected anecdote's vote count", async ({ page }) => {
  const content = "If it hurts, do it more often"
  await expect(item(page, content)).toContainText("has 0")
  await vote(page, content).click()
  await expect(item(page, content)).toContainText("has 1")
})
test("Exercise 4: a new anecdote can be added with an uncontrolled form", async ({ page }) => {
  await page.locator('input[name="anecdote"]').fill("State belongs in a store")
  await page.getByRole("button", { name: "create" }).click()
  await expect(page.getByText("State belongs in a store", { exact: true })).toBeVisible()
  await expect(item(page, "State belongs in a store")).toContainText("has 0")
  await expect(page.locator('input[name="anecdote"]')).toHaveValue("")
})
test("Exercise 5: form and list are separate components", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Anecdotes" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "create new" })).toBeVisible()
  await expect(page.getByRole("button", { name: "vote" }).first()).toBeVisible()
  await expect(page.locator('input[name="anecdote"]')).toBeVisible()
})
test("Exercise 6: anecdotes are sorted by descending vote count", async ({ page }) => {
  const content = "If it hurts, do it more often"
  for (let i = 0; i < 8; i++) await vote(page, content).click()
  await expect(item(page, content)).toContainText("has 8")
  const y = (await item(page, content).boundingBox()).y
  const nextY = (await item(page, "Adding manpower to a late software project makes it later!").boundingBox()).y
  expect(y).toBeLessThan(nextY)
})
