import { defineConfig } from '@playwright/test';

// Two projects run every test in the browser's light and dark colour schemes.
// PW_CHANNEL=chrome uses an installed Google Chrome instead of Playwright's Chromium.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:8799',
    viewport: { width: 1280, height: 900 },
    channel: process.env.PW_CHANNEL,
  },
  projects: [
    { name: 'light', use: { colorScheme: 'light' } },
    { name: 'dark', use: { colorScheme: 'dark' } },
  ],
  webServer: {
    command: 'python3 -m http.server 8799 --bind 127.0.0.1',
    url: 'http://127.0.0.1:8799/demo.html',
    reuseExistingServer: !process.env.CI,
  },
});
