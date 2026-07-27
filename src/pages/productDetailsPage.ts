import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage';

export class ProductDetailsPage extends BasePage {
  private readonly productNameHeading = 'h2.name';
  private readonly addToCartButton = 'a[onclick*="addToCart"]';

  constructor(page: Page) {
    super(page);
  }

  async addCurrentProductToCart() {
    await this.expectVisible(this.productNameHeading);
    await this.click(this.addToCartButton);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async isProductDetailsVisible(): Promise<boolean> {
    return this.isVisible(this.productNameHeading);
  }

  async expectProductDetailsVisible() {
    await this.expectVisible(this.productNameHeading);
  }
}