import { test, expect } from './support/fixtures';
import searchTestData from '../test-data/search-test-data.json';

test.describe('OrangeHRM Search Tests', () => {
  test.describe('UI Elements Validation', () => {
    test('should display search field', { tag: ['@smoke', '@search', '@ui', '@regression'] }, async ({ authenticatedSearchPage }) => {
      await expect(authenticatedSearchPage.searchFieldLocator).toBeVisible();
    });

    test('should have empty search field on page load', { tag: ['@search', '@ui', '@regression'] }, async ({ authenticatedSearchPage }) => {
      await expect(authenticatedSearchPage.searchFieldLocator).toHaveValue('');
    });
  });

  test.describe('Search Functionality', () => {
    test('should clear search field', { tag: ['@search', '@regression'] }, async ({ authenticatedSearchPage }) => {
      await authenticatedSearchPage.search('Admin');
      await authenticatedSearchPage.clearSearchField();
      await expect(authenticatedSearchPage.searchFieldLocator).toHaveValue('');
    });

    test('should update search results as user types', { tag: ['@search', '@regression'] }, async ({ authenticatedSearchPage }) => {
      await authenticatedSearchPage.fillSearchField('Ad');
      await expect(authenticatedSearchPage.searchResultsLocator).toBeVisible();
    });
  });

  test.describe('Valid Search Terms Data-Driven Tests', () => {
    for (const testCase of searchTestData.validSearchTerms) {
      test(`should search for ${testCase.description} successfully`, { tag: ['@search', '@regression', '@data_driven'] }, async ({ authenticatedSearchPage }) => {
        await authenticatedSearchPage.search(testCase.searchTerm);
        await expect(authenticatedSearchPage.searchResultsLocator).toBeVisible();
      });
    }
  });

  test.describe('Invalid Search Terms Data-Driven Tests', () => {
    for (const testCase of searchTestData.invalidSearchTerms) {
      test(`should handle ${testCase.description}`, { tag: ['@search', '@regression', '@data_driven'] }, async ({ authenticatedSearchPage }) => {
        await authenticatedSearchPage.search(testCase.searchTerm);
        await expect(authenticatedSearchPage.noResultsMessageLocator).toBeVisible();
      });
    }
  });
}); 