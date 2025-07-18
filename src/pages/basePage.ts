import { Page, expect, Locator } from '@playwright/test';

export class BasePage {
  public readonly page: Page;
  protected defaultUrl: string = 'https://opensource-demo.orangehrmlive.com/';

  constructor(page: Page) {
    this.page = page;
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

  async click(selector: string | Locator) {
    if (typeof selector === 'string') {
      await this.page.click(selector);
    } else {
      await selector.click();
    }
  }

  async type(selector: string | Locator, text: string) {
    if (typeof selector === 'string') {
      await this.page.fill(selector, text);
    } else {
      await selector.fill(text);
    }
  }

  async waitForSelector(selector: string) {
    return this.page.waitForSelector(selector);
  }

  async isVisible(selector: string | Locator): Promise<boolean> {
    if (typeof selector === 'string') {
      return this.page.isVisible(selector);
    } else {
      return selector.isVisible();
    }
  }

  async getText(selector: string | Locator): Promise<string> {
    if (typeof selector === 'string') {
      return (await this.page.textContent(selector)) ?? '';
    } else {
      return (await selector.textContent()) ?? '';
    }
  }

  async getAttribute(selector: string | Locator, attribute: string): Promise<string | null> {
    if (typeof selector === 'string') {
      return this.page.getAttribute(selector, attribute);
    } else {
      return selector.getAttribute(attribute);
    }
  }

  async waitForNavigation() {
    await this.page.waitForNavigation();
  }

  // Add more common utilities as needed
} 