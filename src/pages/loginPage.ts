import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { getBaseUrl } from '../config/env';

export class LoginPage extends BasePage {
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
    this.defaultUrl = getBaseUrl();
  }

  // Locator getters
  get usernameFieldLocator() {
    return this.page.locator(this.usernameField);
  }

  get passwordFieldLocator() {
    return this.page.locator(this.passwordField);
  }

  get loginBtnLocator() {
    return this.page.locator(this.loginBtn);
  }

  get dashboardTitleLocator() {
    return this.page.locator(this.dashboardTitle);
  }

  get errorMessageLocator() {
    return this.page.locator(this.errorMessage);
  }

  get forgotPasswordLinkLocator() {
    return this.page.locator(this.forgotPasswordLink);
  }

  get logoLocator() {
    return this.page.locator(this.orangeHRMLogo);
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