import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class OrangeHRMLoginPage extends BasePage {
  // Locators
  private readonly usernameField = '[name="username"]';
  private readonly passwordField = '[name="password"]';
  private readonly loginBtn = '[type="submit"]';
  private readonly dashboardTitle = '.oxd-topbar-header-breadcrumb';
  private readonly errorMessage = '.oxd-alert-content-text';
  private readonly forgotPasswordLink = '.oxd-text--p';
  private readonly orangeHRMLogo = '.orangehrm-login-branding img';

  constructor(page: Page) {
    super(page);
    this.defaultUrl = 'https://opensource-demo.orangehrmlive.com/';
  }

  // Navigation
  async goto() {
    await super.goto();
  }

  // Actions
  async fillUsername(username: string) {
    await this.type(this.usernameField, username);
  }

  async fillPassword(password: string) {
    await this.type(this.passwordField, password);
  }

  async clickLoginBtn() {
    await this.click(this.loginBtn);
  }

  async clickForgotPasswordLink() {
    await this.click(this.forgotPasswordLink);
  }

  // Login workflow
  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginBtn();
  }

  // Validations
  async assertLoginSuccessful() {
    await expect(this.page.locator(this.dashboardTitle)).toBeVisible();
    await expect(this.page).toHaveURL(/.*dashboard.*/);
  }

  async assertLoginFailed() {
    await expect(this.page.locator(this.errorMessage)).toBeVisible();
  }

  async assertErrorMessageContains(expectedMessage: string) {
    await expect(this.page.locator(this.errorMessage)).toContainText(expectedMessage);
  }

  async assertUsernameFieldVisible() {
    await expect(this.page.locator(this.usernameField)).toBeVisible();
  }

  async assertPasswordFieldVisible() {
    await expect(this.page.locator(this.passwordField)).toBeVisible();
  }

  async assertLoginBtnVisible() {
    await expect(this.page.locator(this.loginBtn)).toBeVisible();
  }

  async assertLogoVisible() {
    await expect(this.page.locator(this.orangeHRMLogo)).toBeVisible();
  }

  // Field states
  async assertUsernameFieldEmpty() {
    await expect(this.page.locator(this.usernameField)).toHaveValue('');
  }

  async assertPasswordFieldEmpty() {
    await expect(this.page.locator(this.passwordField)).toHaveValue('');
  }

  async assertUsernameFieldHasValue(expectedValue: string) {
    await expect(this.page.locator(this.usernameField)).toHaveValue(expectedValue);
  }

  async assertPasswordFieldHasValue(expectedValue: string) {
    await expect(this.page.locator(this.passwordField)).toHaveValue(expectedValue);
  }

  // Clear fields
  async clearUsernameField() {
    await this.page.locator(this.usernameField).clear();
  }

  async clearPasswordField() {
    await this.page.locator(this.passwordField).clear();
  }

  // Wait for elements
  async waitForLoginForm() {
    await this.page.waitForSelector(this.usernameField);
    await this.page.waitForSelector(this.passwordField);
    await this.page.waitForSelector(this.loginBtn);
  }

  async waitForDashboard() {
    await this.page.waitForSelector(this.dashboardTitle);
  }

  async waitForErrorMessage() {
    await this.page.waitForSelector(this.errorMessage);
  }
} 