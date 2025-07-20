import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/loginPage';
import { SearchPage } from '../../src/pages/searchPage';

// Define the types for our custom fixtures
type CustomFixtures = {
  loginPage: LoginPage;
  searchPage: SearchPage;
  authenticatedSearchPage: SearchPage;
};

// Extend the base test with our custom fixtures
export const test = base.extend<CustomFixtures>({
  // Login page fixture - basic initialization
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.waitForLoginForm();
    await use(loginPage);
  },

  // Search page fixture - basic initialization
  searchPage: async ({ page }, use) => {
    const searchPage = new SearchPage(page);
    await searchPage.goto();
    await searchPage.waitForSearchField();
    await use(searchPage);
  },

  // Authenticated search page fixture - includes login flow
  authenticatedSearchPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const searchPage = new SearchPage(page);
    
    // Login first to access search functionality
    await loginPage.goto();
    await loginPage.waitForLoginForm();
    await loginPage.login('Admin', 'admin123');
    
    // Assert login successful using direct expect
    await expect(loginPage.dashboardTitleLocator).toBeVisible();
    await expect(page).toHaveURL(/.*dashboard.*/);
    
    // Navigate to search page
    await searchPage.goto();
    await searchPage.waitForSearchField();
    
    await use(searchPage);
  }
});

export { expect }; 