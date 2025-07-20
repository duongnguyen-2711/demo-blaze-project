import { test, expect } from './support/fixtures';
import loginTestData from '../test-data/login-test-data.json';

test.describe('OrangeHRM Data-Driven Login Tests', () => {
  test.describe('Valid Credentials Data-Driven Tests', () => {
    for (const testCase of loginTestData.validCredentials) {
      test(`should login successfully with ${testCase.description}`, { tag: ['@smoke', '@login', '@regression'] }, async ({ loginPage, page }) => {
        await loginPage.login(testCase.username, testCase.password);
        
        if (testCase.expectedResult === 'success') {
          await expect(loginPage.dashboardTitleLocator).toBeVisible();
          await expect(page).toHaveURL(/.*dashboard.*/);
        } else {
          await expect(loginPage.errorMessageLocator).toBeVisible();
        }
      });
    }
  });

  test.describe('Invalid Credentials Data-Driven Tests', () => {
    for (const testCase of loginTestData.invalidCredentials) {
      test(`should show error for ${testCase.description}`, { tag: ['@login', '@regression'] }, async ({ loginPage }) => {
        await loginPage.login(testCase.username, testCase.password);
        await expect(loginPage.errorMessageLocator).toBeVisible();
        
        if (testCase.expectedMessage) {
          await expect(loginPage.errorMessageLocator).toContainText(testCase.expectedMessage);
        }
      });
    }
  });

  test.describe('Disabled Accounts Data-Driven Tests', () => {
    for (const testCase of loginTestData.disabledAccounts) {
      test(`should prevent login for ${testCase.description}`, { tag: ['@login', '@regression', '@critical'] }, async ({ loginPage }) => {
        await loginPage.login(testCase.username, testCase.password);
        await expect(loginPage.errorMessageLocator).toBeVisible();
        
        if (testCase.expectedMessage) {
          await expect(loginPage.errorMessageLocator).toContainText(testCase.expectedMessage);
        }
      });
    }
  });

  test.describe('Security Tests Data-Driven Tests', () => {
    for (const testCase of loginTestData.securityTests) {
      test(`should handle ${testCase.description}`, { tag: ['@login', '@security', '@regression'] }, async ({ loginPage }) => {
        await loginPage.login(testCase.username, testCase.password);
        await expect(loginPage.errorMessageLocator).toBeVisible();
        
        if (testCase.expectedMessage) {
          await expect(loginPage.errorMessageLocator).toContainText(testCase.expectedMessage);
        }
      });
    }
  });

  test.describe('Edge Cases Data-Driven Tests', () => {
    for (const testCase of loginTestData.edgeCases) {
      test(`should handle ${testCase.description}`, { tag: ['@login', '@regression'] }, async ({ loginPage }) => {
        await loginPage.login(testCase.username, testCase.password);
        await expect(loginPage.errorMessageLocator).toBeVisible();
        
        if (testCase.expectedMessage) {
          await expect(loginPage.errorMessageLocator).toContainText(testCase.expectedMessage);
        }
      });
    }
  });
}); 