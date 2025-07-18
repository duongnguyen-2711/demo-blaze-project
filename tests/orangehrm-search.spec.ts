import { test, expect } from '@playwright/test';
import { OrangeHRMSearchPage } from '../src/pages/orangeHRMSearchPage';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';
import searchData from '../test-data/orangehrm-search-data.json';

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
      await searchPage.assertSearchIconVisible();
    });

    test('should have empty search field on page load', async () => {
      await searchPage.assertSearchFieldEmpty();
    });

    test('should display all menu items when search is empty', async () => {
      await searchPage.assertMenuVisible('Admin');
      await searchPage.assertMenuVisible('PIM');
      await searchPage.assertMenuVisible('Leave');
      await searchPage.assertMenuVisible('Time');
      await searchPage.assertMenuVisible('Recruitment');
      await searchPage.assertMenuVisible('My Info');
      await searchPage.assertMenuVisible('Performance');
      await searchPage.assertMenuVisible('Dashboard');
      await searchPage.assertMenuVisible('Directory');
      await searchPage.assertMenuVisible('Maintenance');
      await searchPage.assertMenuVisible('Buzz');
    });
  });

  test.describe('Valid Search Scenarios', () => {
    for (const testCase of searchData.validSearchTerms) {
      test(`should find "${testCase.searchTerm}" in search results`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        const resultsText = await searchPage.getSearchResultsText();
        expect(resultsText.some(text => text.includes(testCase.searchTerm))).toBeTruthy();
      });
    }
  });

  test.describe('Partial Search Scenarios', () => {
    for (const testCase of searchData.partialSearchTerms) {
      test(`should find menu items with partial search "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        const resultsText = await searchPage.getSearchResultsText();
        expect(resultsText.some(text => text.toLowerCase().includes(testCase.searchTerm.toLowerCase()))).toBeTruthy();
      });
    }
  });

  test.describe('Invalid Search Scenarios', () => {
    for (const testCase of searchData.invalidSearchTerms) {
      test(`should show no results for invalid search "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertNoResultsMessageVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
      });
    }
  });

  test.describe('Edge Cases', () => {
    test('should show all menu items when search is empty', async () => {
      const edgeCase = searchData.edgeCases[0];
      await searchPage.search(edgeCase.searchTerm);
      
      const resultsCount = await searchPage.getSearchResultsCount();
      expect(resultsCount).toBe(edgeCase.expectedCount);
      
      // Verify all menu items are visible
      await searchPage.assertMenuVisible('Admin');
      await searchPage.assertMenuVisible('PIM');
      await searchPage.assertMenuVisible('Leave');
      await searchPage.assertMenuVisible('Time');
      await searchPage.assertMenuVisible('Recruitment');
      await searchPage.assertMenuVisible('My Info');
      await searchPage.assertMenuVisible('Performance');
      await searchPage.assertMenuVisible('Dashboard');
      await searchPage.assertMenuVisible('Directory');
      await searchPage.assertMenuVisible('Maintenance');
      await searchPage.assertMenuVisible('Buzz');
    });

    test('should show no results for whitespace-only search', async () => {
      const edgeCase = searchData.edgeCases[1];
      await searchPage.search(edgeCase.searchTerm);
      await searchPage.assertNoResultsMessageVisible();
      
      const resultsCount = await searchPage.getSearchResultsCount();
      expect(resultsCount).toBe(edgeCase.expectedCount);
    });

    test('should find menu items with single character search', async () => {
      const edgeCase = searchData.edgeCases[2];
      await searchPage.search(edgeCase.searchTerm);
      await searchPage.assertSearchResultsVisible();
      
      const resultsCount = await searchPage.getSearchResultsCount();
      expect(resultsCount).toBe(edgeCase.expectedCount);
    });

    test('should find menu items with uppercase single character search', async () => {
      const edgeCase = searchData.edgeCases[3];
      await searchPage.search(edgeCase.searchTerm);
      await searchPage.assertSearchResultsVisible();
      
      const resultsCount = await searchPage.getSearchResultsCount();
      expect(resultsCount).toBe(edgeCase.expectedCount);
    });
  });

  test.describe('Security Tests', () => {
    for (const testCase of searchData.specialCharacters) {
      test(`should handle special characters in search "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertNoResultsMessageVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
      });
    }
  });

  test.describe('Case Sensitivity Tests', () => {
    for (const testCase of searchData.caseSensitivity) {
      test(`should handle case sensitivity for "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        const resultsText = await searchPage.getSearchResultsText();
        expect(resultsText.some(text => text.toLowerCase().includes(testCase.searchTerm.toLowerCase()))).toBeTruthy();
      });
    }
  });

  test.describe('Search Field Behavior', () => {
    test('should maintain search value during typing', async () => {
      const searchTerm = 'Admin';
      await searchPage.fillSearchField(searchTerm);
      await searchPage.assertSearchFieldHasValue(searchTerm);
    });

    test('should clear search field', async () => {
      await searchPage.fillSearchField('TestSearch');
      await searchPage.clearSearchField();
      await searchPage.assertSearchFieldEmpty();
    });

    test('should update results as user types', async () => {
      // Type 'A' - should show Admin
      await searchPage.fillSearchField('A');
      await searchPage.clickSearchIcon();
      await searchPage.assertSearchResultsVisible();
      
      // Clear and type 'P' - should show PIM
      await searchPage.clearSearchField();
      await searchPage.fillSearchField('P');
      await searchPage.clickSearchIcon();
      await searchPage.assertSearchResultsVisible();
      
      const resultsText = await searchPage.getSearchResultsText();
      expect(resultsText.some(text => text.includes('PIM'))).toBeTruthy();
    });
  });

  test.describe('Menu Navigation After Search', () => {
    test('should navigate to Admin menu after search', async () => {
      await searchPage.search('Admin');
      await searchPage.clickAdminMenu();
      await expect(searchPage.page).toHaveURL(/.*admin.*/);
    });

    test('should navigate to PIM menu after search', async () => {
      await searchPage.search('PIM');
      await searchPage.clickPIMMenu();
      await expect(searchPage.page).toHaveURL(/.*pim.*/);
    });

    test('should navigate to Leave menu after search', async () => {
      await searchPage.search('Leave');
      await searchPage.clickLeaveMenu();
      await expect(searchPage.page).toHaveURL(/.*leave.*/);
    });
  });

  test.describe('Performance Tests', () => {
    test('should load search functionality within acceptable time', async () => {
      const startTime = Date.now();
      await searchPage.waitForSearchField();
      const loadTime = Date.now() - startTime;
      
      expect(loadTime).toBeLessThan(3000); // Should load within 3 seconds
    });

    test('should handle rapid search operations', async () => {
      const searchTerms = ['Admin', 'PIM', 'Leave', 'Time'];
      
      for (const term of searchTerms) {
        await searchPage.search(term);
        await searchPage.assertSearchResultsVisible();
        await searchPage.clearSearchField();
      }
    });

    test('should handle search with large result set', async () => {
      // Search for empty string to get all menu items
      await searchPage.search('');
      const resultsCount = await searchPage.getSearchResultsCount();
      expect(resultsCount).toBeGreaterThan(0);
    });
  });

  test.describe('Accessibility Tests', () => {
    test('should have search field accessible via keyboard', async () => {
      await searchPage.page.keyboard.press('Tab');
      await searchPage.page.keyboard.type('Admin');
      await searchPage.assertSearchFieldHasValue('Admin');
    });

    test('should have search icon accessible via keyboard', async () => {
      await searchPage.fillSearchField('Admin');
      await searchPage.page.keyboard.press('Enter');
      await searchPage.assertSearchResultsVisible();
    });
  });

  test.describe('Cross-browser Compatibility', () => {
    test('should work consistently across different browsers', async () => {
      await searchPage.search('Admin');
      await searchPage.assertSearchResultsVisible();
      
      const resultsCount = await searchPage.getSearchResultsCount();
      expect(resultsCount).toBe(1);
    });
  });
}); 