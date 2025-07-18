import { test } from '@playwright/test';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';
import loginTestData from '../test-data/login-test-data.json';

test.describe('OrangeHRM Data-Driven Login Tests', () => {
  let loginPage: OrangeHRMLoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new OrangeHRMLoginPage(page);
    await loginPage.goto();
    await loginPage.waitForLoginForm();
  });

  test.describe('Valid Credentials Data-Driven Tests', () => {
    for (const testCase of loginTestData.validCredentials) {
      test(`should login successfully with ${testCase.description}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        
        if (testCase.expectedResult === 'success') {
          await loginPage.assertLoginSuccessful();
        } else {
          await loginPage.assertLoginFailed();
        }
      });
    }
  });

  test.describe('Invalid Credentials Data-Driven Tests', () => {
    for (const testCase of loginTestData.invalidCredentials) {
      test(`should show error for ${testCase.description}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        
        if (testCase.expectedMessage) {
          await loginPage.assertErrorMessageContains(testCase.expectedMessage);
        }
      });
    }
  });

  test.describe('Disabled Accounts Data-Driven Tests', () => {
    for (const testCase of loginTestData.disabledAccounts) {
      test(`should prevent login for ${testCase.description}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        
        if (testCase.expectedMessage) {
          await loginPage.assertErrorMessageContains(testCase.expectedMessage);
        }
      });
    }
  });

  test.describe('Security Tests Data-Driven Tests', () => {
    for (const testCase of loginTestData.securityTests) {
      test(`should handle ${testCase.description}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        
        if (testCase.expectedMessage) {
          await loginPage.assertErrorMessageContains(testCase.expectedMessage);
        }
      });
    }
  });

  test.describe('Edge Cases Data-Driven Tests', () => {
    for (const testCase of loginTestData.edgeCases) {
      test(`should handle ${testCase.description}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        
        if (testCase.expectedMessage) {
          await loginPage.assertErrorMessageContains(testCase.expectedMessage);
        }
      });
    }
  });
}); 