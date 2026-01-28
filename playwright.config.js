
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },

  fullyParallel: true,
  retries: 1,

  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: 'https://www.directferries.co.uk/',
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 15_000,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
