import { defineConfig, devices } from '@playwright/test';

const url = 'http://127.0.0.1:3210';

export default defineConfig({
  testDir: './tests/browser',
  timeout: 90_000,
  expect: { timeout: 10_000 },
  workers: 2,
  use: { baseURL: url },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone-webkit', use: { ...devices['iPhone 11'] } },
  ],
  webServer: {
    command: 'npm start -- --hostname 127.0.0.1 --port 3210',
    url,
    reuseExistingServer: false,
  },
});
