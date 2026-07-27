import { test, expect } from '@playwright/test';

test.describe('DemoBlaze performance checks', () => {
  test('homepage responds within an acceptable time', { tag: ['@performance', '@regression'] }, async ({ page }) => {
    const startTime = Date.now();

    await page.goto('https://www.demoblaze.com/', { waitUntil: 'domcontentloaded' });

    const elapsed = Date.now() - startTime;

    expect(elapsed).toBeLessThan(8000);
    await expect(page.locator('text=PRODUCT STORE')).toBeVisible();
  });

  test('catalog API responds within an acceptable time', { tag: ['@performance', '@regression'] }, async ({ request }) => {
    const startTime = Date.now();

    const response = await request.get('https://api.demoblaze.com/entries');
    const elapsed = Date.now() - startTime;

    expect(response.ok()).toBeTruthy();
    expect(elapsed).toBeLessThan(5000);
  });
});
