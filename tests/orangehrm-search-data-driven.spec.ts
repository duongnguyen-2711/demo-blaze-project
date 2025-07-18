import { test } from '@playwright/test';
import { OrangeHRMSearchPage } from '../src/pages/orangeHRMSearchPage';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';
import searchTestData from '../test-data/search-test-data.json';

test.describe('OrangeHRM Data-Driven Search Tests', () => {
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

  test.describe('Valid Search Terms Data-Driven Tests', () => {
    for (const testCase of searchTestData.validSearchTerms) {
      test(`should search for ${testCase.description} successfully`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
      });
    }
  });

  test.describe('Invalid Search Terms Data-Driven Tests', () => {
    for (const testCase of searchTestData.invalidSearchTerms) {
      test(`should handle ${testCase.description}`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertNoResultsMessageVisible();
      });
    }
  });
}); 