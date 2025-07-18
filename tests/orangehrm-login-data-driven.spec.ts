import { test } from '@playwright/test';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';
import loginData from '../test-data/orangehrm-login-data.json';

test.describe('OrangeHRM Login Data-Driven Tests', () => {
  let loginPage: OrangeHRMLoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new OrangeHRMLoginPage(page);
    await loginPage.goto();
    await loginPage.waitForLoginForm();
  });

  test.describe('Valid Credentials Data-Driven Tests', () => {
    test('should login successfully with valid credentials from data', async () => {
      const validCreds = loginData.validCredentials;
      await loginPage.login(validCreds.username, validCreds.password);
      await loginPage.assertLoginSuccessful();
    });
  });

  test.describe('Invalid Credentials Data-Driven Tests', () => {
    for (let i = 0; i < loginData.invalidCredentials.length; i++) {
      const testCase = loginData.invalidCredentials[i];
      test(`should show error for invalid credentials ${i + 1}: ${testCase.username}/${testCase.password}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        await loginPage.assertErrorMessageContains(testCase.expectedMessage);
      });
    }
  });

  test.describe('Edge Cases Data-Driven Tests', () => {
    for (let i = 0; i < loginData.edgeCases.length; i++) {
      const testCase = loginData.edgeCases[i];
      test(`should handle edge case ${i + 1}: username="${testCase.username}", password="${testCase.password}"`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        await loginPage.assertErrorMessageContains(testCase.expectedMessage);
      });
    }
  });

  test.describe('Security Tests Data-Driven Tests', () => {
    for (let i = 0; i < loginData.specialCharacters.length; i++) {
      const testCase = loginData.specialCharacters[i];
      test(`should handle security test ${i + 1}: ${testCase.username}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        await loginPage.assertErrorMessageContains(testCase.expectedMessage);
      });
    }
  });

  test.describe('Long Input Tests Data-Driven Tests', () => {
    for (let i = 0; i < loginData.longInputs.length; i++) {
      const testCase = loginData.longInputs[i];
      test(`should handle long input test ${i + 1}`, async () => {
        await loginPage.login(testCase.username, testCase.password);
        await loginPage.assertLoginFailed();
        await loginPage.assertErrorMessageContains(testCase.expectedMessage);
      });
    }
  });

  test.describe('Cross-Browser Data-Driven Tests', () => {
    test('should work across different browsers with valid credentials', async () => {
      const validCreds = loginData.validCredentials;
      await loginPage.login(validCreds.username, validCreds.password);
      await loginPage.assertLoginSuccessful();
    });

    test('should work across different browsers with invalid credentials', async () => {
      const invalidCreds = loginData.invalidCredentials[0];
      await loginPage.login(invalidCreds.username, invalidCreds.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(invalidCreds.expectedMessage);
    });
  });

  test.describe('Performance Data-Driven Tests', () => {
    test('should handle multiple login attempts efficiently', async () => {
      const testCases = [
        loginData.validCredentials,
        ...loginData.invalidCredentials.slice(0, 3)
      ];

      for (const testCase of testCases) {
        await loginPage.goto();
        await loginPage.waitForLoginForm();
        await loginPage.login(testCase.username, testCase.password);
        
        if (testCase.expectedResult === 'success') {
          await loginPage.assertLoginSuccessful();
        } else {
          await loginPage.assertLoginFailed();
        }
      }
    });
  });

  test.describe('Regression Data-Driven Tests', () => {
    test('should maintain consistent behavior across test runs', async () => {
      // Test valid login multiple times
      for (let i = 0; i < 3; i++) {
        await loginPage.goto();
        await loginPage.waitForLoginForm();
        await loginPage.login(loginData.validCredentials.username, loginData.validCredentials.password);
        await loginPage.assertLoginSuccessful();
      }
    });

    test('should maintain consistent error handling across test runs', async () => {
      // Test invalid login multiple times
      for (let i = 0; i < 3; i++) {
        await loginPage.goto();
        await loginPage.waitForLoginForm();
        await loginPage.login(loginData.invalidCredentials[0].username, loginData.invalidCredentials[0].password);
        await loginPage.assertLoginFailed();
        await loginPage.assertErrorMessageContains(loginData.invalidCredentials[0].expectedMessage);
      }
    });
  });
}); 