import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './e2e/tests',
  timeout: 60_000,
  expect: {
    timeout: 15_000,
  },
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: 1,
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }], ['list']],
  use: {
    baseURL: 'http://localhost:8080',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1920, height: 1080 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command: 'pnpm run start',
      cwd: 'remote',
      url: 'http://localhost:8081/remoteEntry.js',
      reuseExistingServer: !isCI,
      timeout: 180_000,
    },
    {
      command: 'pnpm run start',
      cwd: 'host',
      env: { WATCHPACK_POLLING: '250' },
      url: 'http://localhost:8080/',
      reuseExistingServer: !isCI,
      timeout: 180_000,
    },
  ],
});
