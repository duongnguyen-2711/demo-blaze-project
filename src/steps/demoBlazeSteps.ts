import { Page } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { CartPage } from '../pages/cartPage';
import { ProductDetailsPage } from '../pages/productDetailsPage';

export class DemoBlazeSteps {
  constructor(private readonly page: Page) {}

  async loginAndGoHome() {
    const homePage = new HomePage(this.page);
    await homePage.loginAsValidUser();
    await homePage.gotoHome();
    return homePage;
  }

  async addProductToCart(productName: string) {
    const homePage = new HomePage(this.page);
    const productDetailsPage = await homePage.openProduct(productName);
    await productDetailsPage.addToCart();
    await homePage.gotoHome();
    return homePage;  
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

  async clearCart() {
    const homePage = new HomePage(this.page);
    const cartPage = await homePage.openCart();
    await cartPage.deleteFirstItem();
    await cartPage.expectEmptyState();
    return homePage;
  }
}
