import { test, expect } from '@playwright/test';
import { OrangeHRMSearchPage } from '../src/pages/orangeHRMSearchPage';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';
import searchData from '../test-data/orangehrm-search-data.json';

test.describe('OrangeHRM Search Data-Driven Tests', () => {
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
    for (let i = 0; i < searchData.validSearchTerms.length; i++) {
      const testCase = searchData.validSearchTerms[i];
      test(`should find valid search term ${i + 1}: "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        const resultsText = await searchPage.getSearchResultsText();
        expect(resultsText.some(text => text.includes(testCase.searchTerm))).toBeTruthy();
      });
    }
  });

  test.describe('Partial Search Terms Data-Driven Tests', () => {
    for (let i = 0; i < searchData.partialSearchTerms.length; i++) {
      const testCase = searchData.partialSearchTerms[i];
      test(`should find menu items with partial search ${i + 1}: "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        const resultsText = await searchPage.getSearchResultsText();
        expect(resultsText.some(text => text.toLowerCase().includes(testCase.searchTerm.toLowerCase()))).toBeTruthy();
      });
    }
  });

  test.describe('Invalid Search Terms Data-Driven Tests', () => {
    for (let i = 0; i < searchData.invalidSearchTerms.length; i++) {
      const testCase = searchData.invalidSearchTerms[i];
      test(`should show no results for invalid search ${i + 1}: "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertNoResultsMessageVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
      });
    }
  });

  test.describe('Edge Cases Data-Driven Tests', () => {
    for (let i = 0; i < searchData.edgeCases.length; i++) {
      const testCase = searchData.edgeCases[i];
      test(`should handle edge case ${i + 1}: "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        
        if (testCase.expectedResult === 'all_visible') {
          const resultsCount = await searchPage.getSearchResultsCount();
          expect(resultsCount).toBe(testCase.expectedCount);
          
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
        } else if (testCase.expectedResult === 'not_visible') {
          await searchPage.assertNoResultsMessageVisible();
          const resultsCount = await searchPage.getSearchResultsCount();
          expect(resultsCount).toBe(testCase.expectedCount);
        } else {
          await searchPage.assertSearchResultsVisible();
          const resultsCount = await searchPage.getSearchResultsCount();
          expect(resultsCount).toBe(testCase.expectedCount);
        }
      });
    }
  });

  test.describe('Security Tests Data-Driven Tests', () => {
    for (let i = 0; i < searchData.specialCharacters.length; i++) {
      const testCase = searchData.specialCharacters[i];
      test(`should handle security test ${i + 1}: "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertNoResultsMessageVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
      });
    }
  });

  test.describe('Case Sensitivity Data-Driven Tests', () => {
    for (let i = 0; i < searchData.caseSensitivity.length; i++) {
      const testCase = searchData.caseSensitivity[i];
      test(`should handle case sensitivity ${i + 1}: "${testCase.searchTerm}"`, async () => {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        const resultsText = await searchPage.getSearchResultsText();
        expect(resultsText.some(text => text.toLowerCase().includes(testCase.searchTerm.toLowerCase()))).toBeTruthy();
      });
    }
  });

  test.describe('Cross-Browser Data-Driven Tests', () => {
    test('should work across different browsers with valid search terms', async () => {
      const testCases = searchData.validSearchTerms.slice(0, 3); // Test first 3 valid terms
      
      for (const testCase of testCases) {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        await searchPage.clearSearchField();
      }
    });

    test('should work across different browsers with invalid search terms', async () => {
      const testCases = searchData.invalidSearchTerms.slice(0, 2); // Test first 2 invalid terms
      
      for (const testCase of testCases) {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertNoResultsMessageVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        await searchPage.clearSearchField();
      }
    });
  });

  test.describe('Performance Data-Driven Tests', () => {
    test('should handle multiple search operations efficiently', async () => {
      const testCases = [
        ...searchData.validSearchTerms.slice(0, 3),
        ...searchData.invalidSearchTerms.slice(0, 2)
      ];

      for (const testCase of testCases) {
        await searchPage.search(testCase.searchTerm);
        
        if (testCase.expectedResult === 'visible') {
          await searchPage.assertSearchResultsVisible();
        } else {
          await searchPage.assertNoResultsMessageVisible();
        }
        
        await searchPage.clearSearchField();
      }
    });

    test('should handle rapid search operations with different terms', async () => {
      const searchTerms = ['Admin', 'PIM', 'Leave', 'InvalidTerm'];
      
      for (const term of searchTerms) {
        await searchPage.search(term);
        
        if (['Admin', 'PIM', 'Leave'].includes(term)) {
          await searchPage.assertSearchResultsVisible();
        } else {
          await searchPage.assertNoResultsMessageVisible();
        }
        
        await searchPage.clearSearchField();
      }
    });
  });

  test.describe('Regression Data-Driven Tests', () => {
    test('should maintain consistent search behavior across test runs', async () => {
      const testCases = [
        searchData.validSearchTerms[0], // Admin
        searchData.invalidSearchTerms[0] // InvalidMenu
      ];

      for (let run = 0; run < 3; run++) {
        for (const testCase of testCases) {
          await searchPage.search(testCase.searchTerm);
          
          if (testCase.expectedResult === 'visible') {
            await searchPage.assertSearchResultsVisible();
          } else {
            await searchPage.assertNoResultsMessageVisible();
          }
          
          await searchPage.clearSearchField();
        }
      }
    });

    test('should maintain consistent result counts across test runs', async () => {
      const testCase = searchData.validSearchTerms[0]; // Admin
      
      for (let run = 0; run < 3; run++) {
        await searchPage.search(testCase.searchTerm);
        await searchPage.assertSearchResultsVisible();
        
        const resultsCount = await searchPage.getSearchResultsCount();
        expect(resultsCount).toBe(testCase.expectedCount);
        
        await searchPage.clearSearchField();
      }
    });
  });

  test.describe('Accessibility Data-Driven Tests', () => {
    test('should handle keyboard navigation for all search terms', async () => {
      const testCases = searchData.validSearchTerms.slice(0, 3);
      
      for (const testCase of testCases) {
        await searchPage.page.keyboard.press('Tab');
        await searchPage.page.keyboard.type(testCase.searchTerm);
        await searchPage.page.keyboard.press('Enter');
        
        await searchPage.assertSearchResultsVisible();
        await searchPage.clearSearchField();
      }
    });
  });
}); 