import { test, expect } from '@playwright/test';

test.describe('DemoBlaze API automation', () => {
  test('returns product entries from the public catalog endpoint', { tag: ['@smoke', '@api', '@regression'] }, async ({ request }) => {
    const response = await request.get('https://api.demoblaze.com/entries');

    expect(response.ok()).toBeTruthy();
    const body = await response.json();

    expect(body).toHaveProperty('Items');
    expect(Array.isArray(body.Items)).toBeTruthy();
    expect(body.Items.length).toBeGreaterThan(0);

    const firstItem = body.Items[0];
    expect(firstItem).toHaveProperty('id');
    expect(firstItem).toHaveProperty('title');
    expect(firstItem).toHaveProperty('price');
    expect(firstItem).toHaveProperty('cat');
  });

  test('returns the site configuration payload', { tag: ['@api', '@regression'] }, async ({ request }) => {
    const response = await request.get('https://www.demoblaze.com/config.json');

    expect(response.ok()).toBeTruthy();
    const body = await response.json();

    expect(body).toBeTruthy();
  });

  test('handles the login endpoint over the API', { tag: ['@api', '@regression'] }, async ({ request }) => {
    const response = await request.post('https://api.demoblaze.com/login', {
      data: {
        username: 'invalid-user',
        password: 'invalid-password',
      },
      headers: {
        'Content-Type': 'application/json',
      },
    });

    expect([200, 400]).toContain(response.status());
    const body = await response.text();
    expect(body.length).toBeGreaterThan(0);
  });
});
