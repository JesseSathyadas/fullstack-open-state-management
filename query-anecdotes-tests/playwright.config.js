import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5174',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'npm run dev -- --host 0.0.0.0 --port 5174',
      cwd: '../query-anecdotes',
      url: 'http://localhost:5174',
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'node ../query-anecdotes/server.js',
      cwd: '.',
      env: { DB_FILE: 'db-test.json' },
      url: 'http://localhost:3001/anecdotes',
      reuseExistingServer: !process.env.CI,
    },
  ],
})
