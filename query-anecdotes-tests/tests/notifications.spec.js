import { test, expect } from '@playwright/test'

const initialAnecdotes = [
  { content: 'Make it work, then make it fast', votes: 0 },
  { content: 'There are two hard things in computer science', votes: 3 },
  { content: 'Untested code is broken code', votes: 3 },
  { content: 'Simplicity is the ultimate sophistication', votes: 5 },
  { content: 'Real artists ship code', votes: 7 },
]
const resetDb = async ({ request }) => {
  const response = await request.get('http://localhost:3001/anecdotes')
  for (const anecdote of await response.json()) {
    await request.delete(`http://localhost:3001/anecdotes/${anecdote.id}`)
  }
  for (const anecdote of initialAnecdotes) {
    const created = await request.post('http://localhost:3001/anecdotes', { data: { content: anecdote.content } })
    const { id } = await created.json()
    await request.put(`http://localhost:3001/anecdotes/${id}`, {
      data: { id, content: anecdote.content, votes: anecdote.votes },
    })
  }
}
const item = (page, content) => page.getByText(content, { exact: true }).locator('..')
const vote = (page, content) => item(page, content).getByRole('button', { name: 'vote' })
const notification = (page) => page.getByTestId('notification')

test.describe('Anecdote notifications', () => {
  test.beforeEach(async ({ request, page }) => {
    await resetDb({ request })
    await page.goto('/')
    await expect(page.getByText(initialAnecdotes[0].content)).toBeVisible()
  })

  test('no notification is shown initially', async ({ page }) => {
    await expect(notification(page)).toBeHidden()
  })

  test('creating an anecdote shows a notification for five seconds', async ({ page }) => {
    await page.locator('input[name="anecdote"]').fill('Freshly baked wisdom')
    await page.getByRole('button', { name: 'create' }).click()
    await expect(notification(page)).toContainText(/created/i)
    await page.waitForTimeout(4000)
    await expect(notification(page)).toBeVisible()
    await expect(notification(page)).toBeHidden({ timeout: 3000 })
  })

  test('voting shows a notification for five seconds', async ({ page }) => {
    await vote(page, 'Make it work, then make it fast').click()
    await expect(notification(page)).toContainText(/voted/i)
    await page.waitForTimeout(4000)
    await expect(notification(page)).toBeVisible()
    await expect(notification(page)).toBeHidden({ timeout: 3000 })
  })

  test('a rejected short anecdote shows an error notification', async ({ page }) => {
    await page.locator('input[name="anecdote"]').fill('hey')
    await page.getByRole('button', { name: 'create' }).click()
    await expect(notification(page)).toContainText(/too short/i)
    await expect(page.getByText('hey', { exact: true })).toHaveCount(0)
  })

  test('the error notification disappears after five seconds', async ({ page }) => {
    await page.locator('input[name="anecdote"]').fill('hey')
    await page.getByRole('button', { name: 'create' }).click()
    await expect(notification(page)).toBeVisible()
    await page.waitForTimeout(4000)
    await expect(notification(page)).toBeVisible()
    await expect(notification(page)).toBeHidden({ timeout: 3000 })
  })
})
