import { Page } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { getDemoBlazeCredentials } from '../config/env';

export class DemoBlazeSteps {
  constructor(private readonly page: Page) { }

  async loginAndGoHome(): Promise<HomePage> {
    const { username, password } = getDemoBlazeCredentials();
    const homePage = new HomePage(this.page);

    await homePage.gotoHome();
    await homePage.login(username, password);

    return homePage;
  }

  async addProductToCart(productName: string): Promise<void> {
    const homePage = new HomePage(this.page);

    const productDetailsPage =
        await homePage.openProduct(productName);

    await productDetailsPage.addCurrentProductToCart();

    await homePage.gotoHome();
}

  async openCart() {
    const homePage = new HomePage(this.page);
    return homePage.openCart();
  }

  async placeOrder(details: { name: string; country: string; city: string; card: string; month: string; year: string }) {
    const cartPage = await this.openCart();
    await cartPage.openOrderModal();
    await cartPage.fillOrderDetails(details);
    await cartPage.submitOrder();
    return cartPage;
  }

  async clearCart(): Promise<void> {
    const homePage = new HomePage(this.page);
    const cartPage = await homePage.openCart();

    await cartPage.clearCart();
  }
}
