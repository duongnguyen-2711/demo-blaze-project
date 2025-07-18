import { defineConfig, devices } from '@playwright/test';

const getBrowserStackAuth = () => {
  const username = process.env.BROWSERSTACK_USERNAME;
  const accessKey = process.env.BROWSERSTACK_ACCESS_KEY;
  if (username && accessKey) {
    return `${username}:${accessKey}`;
  }
  return null;
};

const getProjects = () => {
  const runMode = process.env.RUN_MODE || 'local';
  const browserFilter = process.env.BROWSER || 'all';
  
  const localProjects = [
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

  const browserStackProjects = getBrowserStackAuth() ? [
    {
      name: 'browserstack-chrome',
      use: {
        connectOptions: {
          wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(JSON.stringify({
            'browser': 'chrome',
            'browser_version': 'latest',
            'os': 'Windows',
            'os_version': '10',
            'name': 'Playwright Test',
            'build': 'playwright-build-1',
            'browserstack.username': process.env.BROWSERSTACK_USERNAME,
            'browserstack.accessKey': process.env.BROWSERSTACK_ACCESS_KEY
          }))}`
        }
      }
    },
    {
      name: 'browserstack-safari',
      use: {
        connectOptions: {
          wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(JSON.stringify({
            'browser': 'safari',
            'browser_version': 'latest',
            'os': 'OS X',
            'os_version': 'Big Sur',
            'name': 'Playwright Test',
            'build': 'playwright-build-1',
            'browserstack.username': process.env.BROWSERSTACK_USERNAME,
            'browserstack.accessKey': process.env.BROWSERSTACK_ACCESS_KEY
          }))}`
        }
      }
    }
  ] : [];

  const filterProjects = (projects: Array<{ name: string; use: Record<string, unknown> }>) => {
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

  if (runMode === 'remote') {
    return filterProjects(browserStackProjects);
  } else {
    return filterProjects(localProjects);
  }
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
    ['allure-playwright']
  ],
  use: {
    actionTimeout: 0,
    trace: 'on-first-retry',
    baseURL: 'http://localhost:3000',
  },
  projects: getProjects(),
}); 