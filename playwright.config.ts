import { defineConfig, devices } from '@playwright/test';
import { getBaseUrl } from './src/config/env';

const getProjects = () => {
  const browserFilter = process.env.BROWSER || 'all';
  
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
    }
  ];

  if (browserFilter === 'all') {
    return projects;
  }
  
  const browsers = browserFilter.toLowerCase().split(',').map(b => b.trim());
  return projects.filter(project => {
    const projectName = project.name.toLowerCase();
    return browsers.some(browser => {
      switch (browser) {
        case 'chrome':
        case 'chromium':
          return projectName.includes('chrome') || projectName.includes('chromium');
        case 'firefox':
          return projectName.includes('firefox');
        case 'safari':
        case 'webkit':
          return projectName.includes('safari') || projectName.includes('webkit');
        default:
          return false;
      }
    });
  });
};

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  use: {
    actionTimeout: 0,
    trace: 'on-first-retry',
    baseURL: getBaseUrl(),
  },
  projects: getProjects(),
}); 