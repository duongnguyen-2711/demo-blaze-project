import { defineConfig, devices } from '@playwright/test';
import { getBaseUrl } from './src/config/env';

const environment = (process.env.ENVIRONMENT || process.env.ENV || 'staging').toLowerCase();
const workerCount = Number(process.env.WORKERS || '2');
const retryCount = Number(process.env.RETRIES || '0');
const browserFilter = (process.env.BROWSER || 'chromium').toLowerCase();
const browserList = browserFilter.split(',').map((browser) => browser.trim()).filter(Boolean);

const projects = [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
];

const selectedProjects = browserList.includes('all')
  ? projects
  : projects.filter((project) => browserList.some((browser) => {
      if (browser === 'chrome' || browser === 'chromium') {
        return project.name === 'chromium';
      }
      if (browser === 'firefox') {
        return project.name === 'firefox';
      }
      if (browser === 'safari' || browser === 'webkit') {
        return project.name === 'webkit';
      }
      return false;
    }));

process.env.ENVIRONMENT = environment;

export default defineConfig({
  testDir: './tests',
  testMatch: ['**/*.spec.ts'],
  timeout: 90 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? retryCount : 0,
  workers: process.env.CI ? workerCount : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    baseURL: getBaseUrl(),
    headless: !!process.env.CI,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: selectedProjects,
});