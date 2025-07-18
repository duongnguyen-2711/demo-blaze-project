import { test, expect } from '@playwright/test';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';
import loginData from '../test-data/orangehrm-login-data.json';

test.describe('OrangeHRM Login Tests', () => {
  let loginPage: OrangeHRMLoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new OrangeHRMLoginPage(page);
    await loginPage.goto();
    await loginPage.waitForLoginForm();
  });

  test.describe('UI Elements Validation', () => {
    test('should display all login form elements', async () => {
      await loginPage.assertUsernameFieldVisible();
      await loginPage.assertPasswordFieldVisible();
      await loginPage.assertLoginBtnVisible();
      await loginPage.assertLogoVisible();
    });

    test('should have empty fields on page load', async () => {
      await loginPage.assertUsernameFieldEmpty();
      await loginPage.assertPasswordFieldEmpty();
    });
  });

  test.describe('Valid Login Scenarios', () => {
    test('should login successfully with valid credentials', async () => {
      const validCreds = loginData.validCredentials;
      await loginPage.login(validCreds.username, validCreds.password);
      await loginPage.assertLoginSuccessful();
    });

    test('should login with case-insensitive username', async () => {
      await loginPage.login('admin', 'admin123');
      await loginPage.assertLoginSuccessful();
    });

    test('should login with trimmed whitespace', async () => {
      await loginPage.login('  Admin  ', '  admin123  ');
      await loginPage.assertLoginSuccessful();
    });
  });

  test.describe('Invalid Login Scenarios', () => {
    test('should show error message for invalid username', async () => {
      const invalidCreds = loginData.invalidCredentials[0];
      await loginPage.login(invalidCreds.username, invalidCreds.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(invalidCreds.expectedMessage);
    });

    test('should show error message for invalid password', async () => {
      const invalidCreds = loginData.invalidCredentials[1];
      await loginPage.login(invalidCreds.username, invalidCreds.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(invalidCreds.expectedMessage);
    });

    test('should show error message for both invalid credentials', async () => {
      const invalidCreds = loginData.invalidCredentials[2];
      await loginPage.login(invalidCreds.username, invalidCreds.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(invalidCreds.expectedMessage);
    });
  });

  test.describe('Edge Cases', () => {
    test('should show error for empty username', async () => {
      const edgeCase = loginData.edgeCases[0];
      await loginPage.login(edgeCase.username, edgeCase.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(edgeCase.expectedMessage);
    });

    test('should show error for empty password', async () => {
      const edgeCase = loginData.edgeCases[1];
      await loginPage.login(edgeCase.username, edgeCase.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(edgeCase.expectedMessage);
    });

    test('should show error for both empty fields', async () => {
      const edgeCase = loginData.edgeCases[2];
      await loginPage.login(edgeCase.username, edgeCase.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(edgeCase.expectedMessage);
    });

    test('should show error for whitespace-only username', async () => {
      const edgeCase = loginData.edgeCases[3];
      await loginPage.login(edgeCase.username, edgeCase.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(edgeCase.expectedMessage);
    });

    test('should show error for whitespace-only password', async () => {
      const edgeCase = loginData.edgeCases[4];
      await loginPage.login(edgeCase.username, edgeCase.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(edgeCase.expectedMessage);
    });
  });

  test.describe('Security Tests', () => {
    test('should handle XSS attempts in username', async () => {
      const securityTest = loginData.specialCharacters[0];
      await loginPage.login(securityTest.username, securityTest.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(securityTest.expectedMessage);
    });

    test('should handle SQL injection attempts in password', async () => {
      const securityTest = loginData.specialCharacters[1];
      await loginPage.login(securityTest.username, securityTest.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(securityTest.expectedMessage);
    });
  });

  test.describe('Input Validation', () => {
    test('should handle extremely long username', async () => {
      const longInput = loginData.longInputs[0];
      await loginPage.login(longInput.username, longInput.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(longInput.expectedMessage);
    });

    test('should handle extremely long password', async () => {
      const longInput = loginData.longInputs[1];
      await loginPage.login(longInput.username, longInput.password);
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains(longInput.expectedMessage);
    });
  });

  test.describe('Field Behavior', () => {
    test('should clear fields after failed login', async () => {
      await loginPage.login('invalid', 'invalid');
      await loginPage.assertLoginFailed();
      await loginPage.assertUsernameFieldEmpty();
      await loginPage.assertPasswordFieldEmpty();
    });

    test('should maintain field values during typing', async () => {
      await loginPage.fillUsername('TestUser');
      await loginPage.assertUsernameFieldHasValue('TestUser');
      
      await loginPage.fillPassword('TestPass');
      await loginPage.assertPasswordFieldHasValue('TestPass');
    });

    test('should clear individual fields', async () => {
      await loginPage.fillUsername('TestUser');
      await loginPage.fillPassword('TestPass');
      
      await loginPage.clearUsernameField();
      await loginPage.assertUsernameFieldEmpty();
      await loginPage.assertPasswordFieldHasValue('TestPass');
      
      await loginPage.clearPasswordField();
      await loginPage.assertPasswordFieldEmpty();
    });
  });

  test.describe('Navigation Tests', () => {
    test('should navigate to forgot password page', async () => {
      await loginPage.clickForgotPasswordLink();
      await expect(loginPage.page).toHaveURL(/.*requestPasswordResetCode.*/);
    });

    test('should return to login page from forgot password', async () => {
      await loginPage.clickForgotPasswordLink();
      await loginPage.page.goBack();
      await loginPage.waitForLoginForm();
      await loginPage.assertUsernameFieldVisible();
      await loginPage.assertPasswordFieldVisible();
    });
  });

  test.describe('Performance Tests', () => {
    test('should load login page within acceptable time', async () => {
      const startTime = Date.now();
      await loginPage.goto();
      await loginPage.waitForLoginForm();
      const loadTime = Date.now() - startTime;
      
      expect(loadTime).toBeLessThan(5000); // Should load within 5 seconds
    });

    test('should handle rapid login attempts', async () => {
      for (let i = 0; i < 3; i++) {
        await loginPage.login('invalid', 'invalid');
        await loginPage.assertLoginFailed();
        await loginPage.clearUsernameField();
        await loginPage.clearPasswordField();
      }
    });
  });
}); 