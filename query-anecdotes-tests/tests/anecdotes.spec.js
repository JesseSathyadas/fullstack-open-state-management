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
  const current = await response.json()
  for (const anecdote of current) {
    await request.delete(`http://localhost:3001/anecdotes/${anecdote.id}`)
  }
  for (const anecdote of initialAnecdotes) {
    const created = await request.post('http://localhost:3001/anecdotes', {
      data: { content: anecdote.content },
    })
    const { id } = await created.json()
    await request.put(`http://localhost:3001/anecdotes/${id}`, {
      data: { id, content: anecdote.content, votes: anecdote.votes },
    })
  }
}

const anecdoteItem = (page, content) => page.getByText(content, { exact: true }).locator('..')
const voteButtonFor = (page, content) => anecdoteItem(page, content).getByRole('button', { name: 'vote' })
const blockBackend = (page) => page.route('**/anecdotes', (route) =>
  route.request().method() === 'GET' ? route.abort('failed') : route.continue(),
)

test.describe('Anecdotes with TanStack Query', () => {
  test.beforeEach(async ({ request }) => resetDb({ request }))

  test('renders all anecdotes fetched from the backend', async ({ page }) => {
    await page.goto('/')
    for (const anecdote of initialAnecdotes) {
      await expect(anecdoteItem(page, anecdote.content)).toContainText(`has ${anecdote.votes}`)
    }
  })

  test('shows only an error message when the backend is unavailable', async ({ page }) => {
    await blockBackend(page)
    await page.goto('/')
    await expect(page.getByText('anecdote service not available due to problems in server')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Anecdote app' })).toHaveCount(0)
    await expect(page.locator('input[name="anecdote"]')).toHaveCount(0)
  })

  test('creates and immediately renders an anecdote, then persists it', async ({ page }) => {
    await page.goto('/')
    await page.locator('input[name="anecdote"]').fill('Freshly baked wisdom')
    await page.getByRole('button', { name: 'create' }).click()
    await expect(anecdoteItem(page, 'Freshly baked wisdom')).toContainText('has 0')
    await expect(page.locator('input[name="anecdote"]')).toHaveValue('')
    await page.reload()
    await expect(anecdoteItem(page, 'Freshly baked wisdom')).toContainText('has 0')
  })

  test('votes immediately update and persist after reload', async ({ page }) => {
    await page.goto('/')
    const content = 'Make it work, then make it fast'
    await voteButtonFor(page, content).click()
    await expect(anecdoteItem(page, content)).toContainText('has 1')
    await page.reload()
    await expect(anecdoteItem(page, content)).toContainText('has 1')
  })

  test('repeated votes accumulate without changing other anecdotes', async ({ page }) => {
    await page.goto('/')
    const content = 'There are two hard things in computer science'
    await voteButtonFor(page, content).click()
    await voteButtonFor(page, content).click()
    await expect(anecdoteItem(page, content)).toContainText('has 5')
    await expect(anecdoteItem(page, 'Simplicity is the ultimate sophistication')).toContainText('has 5')
  })
})
