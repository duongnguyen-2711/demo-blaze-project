import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage';

export class CartPage extends BasePage {
  private readonly cartTableRows = 'tbody tr';
  private readonly cartTable = 'tbody';
  private readonly placeOrderButton =
    'button[data-toggle="modal"][data-target="#orderModal"]';

  private readonly orderNameInput = '#name';
  private readonly orderCountryInput = '#country';
  private readonly orderCityInput = '#city';
  private readonly orderCardInput = '#card';
  private readonly orderMonthInput = '#month';
  private readonly orderYearInput = '#year';

  private readonly purchaseButton =
    'button[onclick="purchaseOrder()"]';

  private readonly confirmationText = '.sweet-alert';

  private readonly deleteItemButton =
    'a[onclick*="deleteItem"]';

  constructor(page: Page) {
    super(page);
  }

  async expectItemCount(count: number) {
    await this.expectCount(this.cartTableRows, count);
  }

  async expectText(text: string) {
    await this.expectContainsText(this.cartTable, text);
  }

  async expectEmptyState() {
    await this.expectContainsText(this.cartTable, 'Products');
  }

  async deleteFirstItem() {
    await this.locator(this.deleteItemButton).first().click();
  }

  async openOrderModal() {
    await this.expectVisible(this.placeOrderButton);
    await this.click(this.placeOrderButton);
  }

  async fillOrderDetails(details: {
    name: string;
    country: string;
    city: string;
    card: string;
    month: string;
    year: string;
  }) {
    await this.fill(this.orderNameInput, details.name);
    await this.fill(this.orderCountryInput, details.country);
    await this.fill(this.orderCityInput, details.city);
    await this.fill(this.orderCardInput, details.card);
    await this.fill(this.orderMonthInput, details.month);
    await this.fill(this.orderYearInput, details.year);
  }

  async submitOrder() {
    await this.click(this.purchaseButton);
  }

  async expectOrderPlaced() {
    await this.expectContainsText(this.confirmationText, 'Thank you for your purchase!');
  }

  async clearCart() {
    while (await this.locator(this.deleteItemButton).count() > 0) {
        await this.deleteFirstItem();
        await this.page.waitForTimeout(500);
    }
}
}