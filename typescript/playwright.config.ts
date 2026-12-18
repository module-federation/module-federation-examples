import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './e2e/tests',
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 1 : undefined,
  reporter: [
    [isCI ? 'dot' : 'list'],
    [
      'allure-playwright',
      { outputFolder: path.resolve(__dirname, '../playwright-e2e/results/allure-results') },
    ],
  ],
  use: {
    navigationTimeout: 60_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1920, height: 1080 },
    baseURL: 'http://localhost',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command: 'pnpm --filter typescript_app2 build && pnpm --filter typescript_app2 serve',
      url: 'http://localhost:3002/@mf-types.zip',
      cwd: __dirname,
      reuseExistingServer: !isCI,
      timeout: 240_000,
    },
    {
      command:
        'pnpm run wait:types && pnpm --filter typescript_app1 typecheck && pnpm --filter typescript_app1 build && pnpm --filter typescript_app1 serve',
      cwd: __dirname,
      port: 3001,
      reuseExistingServer: !isCI,
      timeout: 240_000,
    },
  ],
});
