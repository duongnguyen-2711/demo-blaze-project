import { test } from '@playwright/test';
import { OrangeHRMSearchPage } from '../src/pages/orangeHRMSearchPage';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';

test.describe('OrangeHRM Search Tests', () => {
  let searchPage: OrangeHRMSearchPage;
  let loginPage: OrangeHRMLoginPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new OrangeHRMSearchPage(page);
    loginPage = new OrangeHRMLoginPage(page);
    
    // Login first to access search functionality
    await loginPage.goto();
    await loginPage.waitForLoginForm();
    await loginPage.login('Admin', 'admin123');
    await loginPage.assertLoginSuccessful();
    
    // Navigate to search page
    await searchPage.goto();
    await searchPage.waitForSearchField();
  });

  test.describe('UI Elements Validation', () => {
    test('should display search field', async () => {
      await searchPage.assertSearchFieldVisible();
    });

    test('should have empty search field on page load', async () => {
      await searchPage.assertSearchFieldEmpty();
    });
  });

  test.describe('Search Functionality', () => {
    test('should clear search field', async () => {
      await searchPage.search('Admin');
      await searchPage.clearSearchField();
      await searchPage.assertSearchFieldEmpty();
    });

    test('should update search results as user types', async () => {
      await searchPage.fillSearchField('Ad');
      await searchPage.assertSearchResultsVisible();
    });
  });
}); 