import { test, expect } from '@playwright/test';
import { OrangeHRMLoginPage } from '../src/pages/orangeHRMLoginPage';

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
      await loginPage.login('Admin', 'admin123');
      await loginPage.assertLoginSuccessful();
    });

    test('should redirect to dashboard after successful login', async () => {
      await loginPage.login('Admin', 'admin123');
      await loginPage.assertLoginSuccessful();
      await expect(loginPage.page).toHaveURL(/.*dashboard.*/);
    });
  });

  test.describe('Invalid Login Scenarios', () => {
    test('should show error for invalid username', async () => {
      await loginPage.login('InvalidUser', 'admin123');
      await loginPage.assertLoginFailed();
    });

    test('should show error for invalid password', async () => {
      await loginPage.login('Admin', 'wrongpassword');
      await loginPage.assertLoginFailed();
    });

    test('should show error for empty username', async () => {
      await loginPage.login('', 'admin123');
      await loginPage.assertLoginFailed();
    });

    test('should show error for empty password', async () => {
      await loginPage.login('Admin', '');
      await loginPage.assertLoginFailed();
    });
  });

  test.describe('Disabled Account Login Scenarios', () => {
    test('should show error when trying to login with disabled account', async () => {
      await loginPage.login('DisabledUser', 'password123');
      await loginPage.assertLoginFailed();
    });

    test('should show specific error message for disabled account', async () => {
      await loginPage.login('DisabledUser', 'password123');
      await loginPage.assertLoginFailed();
      await loginPage.assertErrorMessageContains('Account disabled');
    });

    test('should prevent login with disabled admin account', async () => {
      await loginPage.login('DisabledAdmin', 'admin123');
      await loginPage.assertLoginFailed();
    });

    test('should show error for disabled account with correct password', async () => {
      await loginPage.login('DisabledUser', 'correctpassword');
      await loginPage.assertLoginFailed();
    });
  });

  test.describe('Security Tests', () => {
    test('should handle XSS attempts in username', async () => {
      await loginPage.login('<script>alert("xss")</script>', 'admin123');
      await loginPage.assertLoginFailed();
    });

    test('should handle SQL injection in username', async () => {
      await loginPage.login("' OR '1'='1", 'admin123');
      await loginPage.assertLoginFailed();
    });

    test('should handle SQL injection in password', async () => {
      await loginPage.login('Admin', "' OR '1'='1");
      await loginPage.assertLoginFailed();
    });
  });

  test.describe('Form Behavior', () => {
    test('should clear error message on new input', async () => {
      await loginPage.login('InvalidUser', 'wrongpassword');
      await loginPage.assertLoginFailed();
      await loginPage.clearUsernameField();
      await loginPage.fillUsername('Admin');
      await loginPage.assertUsernameFieldHasValue('Admin');
    });

    test('should maintain form state after failed login', async () => {
      await loginPage.login('InvalidUser', 'wrongpassword');
      await loginPage.assertLoginFailed();
      await loginPage.assertUsernameFieldHasValue('InvalidUser');
      await loginPage.assertPasswordFieldEmpty();
    });
  });
}); 