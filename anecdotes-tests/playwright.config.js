import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  // Both suites mutate the same JSON Server database; avoid reset/seed races.
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://127.0.0.1:5174',
    headless: true,
    trace: 'on-first-retry',
  },
  webServer: [
    {
      command: 'npm run server -- --host 127.0.0.1',
      cwd: '../anecdotes',
      url: 'http://127.0.0.1:3001/anecdotes',
      reuseExistingServer: !process.env.CI,
      timeout: 30000,
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5174',
      cwd: '../anecdotes',
      url: 'http://127.0.0.1:5174',
      reuseExistingServer: !process.env.CI,
      timeout: 30000,
    },
  ],
})
