import { expect, Page } from '@playwright/test';
import { getDemoBlazeCredentials } from '../config/env';
import { BasePage } from './basePage';
import { CartPage } from './cartPage';
import { ProductDetailsPage } from './productDetailsPage';

export class HomePage extends BasePage {
  private readonly productStoreLink = 'a.navbar-brand';

  private readonly loginLink = '#login2';
  private readonly signUpLink = '#signin2';

  private readonly signUpUsernameInput = '#sign-username';
  private readonly signUpPasswordInput = '#sign-password';
  private readonly signUpButton = 'button[onclick="register()"]';

  private readonly usernameInput = '#loginusername';
  private readonly passwordInput = '#loginpassword';
  private readonly loginButton = '#logInModal .btn-primary';

  private readonly logoutLink = '#logout2';
  private readonly cartLink = '#cartur';

  private readonly productCardTitle = '.card-title';

  constructor(page: Page) {
    super(page);
  }

  async gotoHome() {
    await this.page.goto(this.defaultUrl);
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.locator(this.productStoreLink).first()).toBeVisible();
  }

  async openLoginModal() {
    await this.click(this.loginLink);
    await this.expectVisible(this.usernameInput);
    await this.page.waitForTimeout(300);
  }

  async clickLoginButton() {
    await this.click(this.loginButton);
  }

  async signUp(username: string, password: string) {
    await this.click(this.signUpLink);

    await this.expectVisible(this.signUpUsernameInput);

    await this.fill(this.signUpUsernameInput, username);
    await this.fill(this.signUpPasswordInput, password);

    await this.click(this.signUpButton);
  }

  async login(username: string, password: string) {
    await this.click(this.loginLink);

    await this.expectVisible(this.usernameInput);

    await this.fillCredentialsAndSubmit(username, password);

    await this.expectVisible(this.logoutLink);
  }

  async attemptLogin(username: string, password: string) {
    await this.click(this.loginLink);

    await this.expectVisible(this.usernameInput);

    await this.fillCredentialsAndSubmit(username, password);
  }

  async loginAsValidUser() {
    const { username, password } = getDemoBlazeCredentials();

    await this.gotoHome();
    await this.login(username, password);
  }

  async logout() {
    await this.click(this.logoutLink);
  }

  async openProduct(productName: string): Promise<ProductDetailsPage> {
    await this.locator(this.productCardTitle)
      .filter({ hasText: productName })
      .first()
      .click();

    return new ProductDetailsPage(this.page);
  }

  async openCart(): Promise<CartPage> {
    await this.click(this.cartLink);
    return new CartPage(this.page);
  }

  async expectLoggedIn() {
    await this.expectVisible(this.logoutLink);
  }

  private async fillCredentialsAndSubmit(
    username: string,
    password: string
  ) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }


  async isHomePageVisible(): Promise<boolean> {
    return this.isVisible(this.productStoreLink);
  }
}
