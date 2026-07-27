import { expect, Locator, Page } from '@playwright/test';
import { getBaseUrl } from '../config/env';

export class BasePage {
  constructor(public readonly page: Page) { }

  protected get defaultUrl() {
    return getBaseUrl();
  }

  protected $(selector: string): Locator {
    return this.page.locator(selector);
  }

  async goto(url?: string) {
    await this.page.goto(url || this.defaultUrl);
  }

  async getTitle() {
    return this.page.title();
  }

  async reload() {
    await this.page.reload();
  }

  async expectUrlToContain(substring: string) {
    await expect(this.page).toHaveURL(new RegExp(substring));
  }

  async click(selector: string) {
    await this.locator(selector).click();
  }
  async type(selector: string, text: string) {
    await this.expectVisible(selector);
    await this.locator(selector).fill(text);
  }

  async waitForSelector(selector: string) {
    return this.page.waitForSelector(selector);
  }

  async isVisible(selector: string) {
    return this.locator(selector).isVisible();
  }

  async getText(selector: string) {
    return (await this.locator(selector).textContent()) ?? '';
  }

  async getAttribute(selector: string, attribute: string) {
    return this.locator(selector).getAttribute(attribute);
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async fill(selector: string, text: string) {
    await this.locator(selector).fill(text);
  }

  async expectVisible(selector: string) {
    await expect(this.locator(selector)).toBeVisible();
  }

  async expectContainsText(selector: string, text: string) {
    await expect(this.locator(selector)).toContainText(text);
  }

  async expectCount(selector: string, count: number) {
    await expect(this.locator(selector)).toHaveCount(count);
  }
}