import { test, expect } from './support/fixtures';
import testData from '../test-data/demo-blaze-test-data.json';

test.describe('DemoBlaze E2E automation', () => {
  // test('logs in with valid credentials and reaches the home page', { tag: ['@login', '@regression'] }, async ({ page, demoBlazeSteps }) => {
  //   const homePage = await demoBlazeSteps.loginAndGoHome();
  //   await homePage.expectLoggedIn();
  //   await expect(page).toHaveURL(/demoblaze/);
  // });

  // test('logs out after a successful login', { tag: ['@login', '@regression'] }, async ({ demoBlazeSteps }) => {
  //   const homePage = await demoBlazeSteps.loginAndGoHome();
  //   await homePage.logout();

  //   expect(homePage.isHomePageVisible).toBeTruthy();
  // });

  test('shows validation when login fields are empty', { tag: ['@login', '@regression'] }, async ({ page, homePage }) => {
    await homePage.gotoHome();
    await homePage.openLoginModal();

    const dialogPromise = page.waitForEvent('dialog');
    homePage.clickLoginButton(); // Don't await - dialog blocks until accepted

    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toBe('Please fill out Username and Password.');

    await dialog.accept();
  });

  // for (const invalid of testData.invalidCredentials) {
  //   test(`rejects invalid credentials for ${invalid.description}`, { tag: ['@login', '@regression'] }, async ({ page, demoBlazeSteps }) => {
  //     const homePage = await demoBlazeSteps.loginAndGoHome();
  //     await homePage.attemptLogin(invalid.username, invalid.password);

  //     const [dialog] = await Promise.all([
  //       page.waitForEvent('dialog'),
  //       homePage.attemptLogin('', ''),
  //     ]);

  //     expect(dialog.message()).toBe(
  //       'Please fill out Username and Password.'
  //     );

  //     await dialog.accept();
  //   });
  // }

  test('adds a product to cart and places an order', { tag: ['@cart', '@regression'] }, async ({ page, demoBlazeSteps }) => {
    await demoBlazeSteps.loginAndGoHome();
    await demoBlazeSteps.clearCart();

    for (const product of testData.products) {
      await demoBlazeSteps.addProductToCart(product.name);
    }

    const cartPage = await demoBlazeSteps.openCart();
    await cartPage.expectItemCount(2);
    await cartPage.expectText('Samsung galaxy s6');
    await cartPage.expectText('Nokia lumia 1520');

    await demoBlazeSteps.placeOrder(testData.orderDetails);
    await cartPage.expectOrderPlaced();
    await expect(page.locator('.sweet-alert')).toContainText('Thank you for your purchase!');
  });

  test('adds multiple different products and keeps them in cart', { tag: ['@cart', '@regression'] }, async ({ demoBlazeSteps }) => {
    await demoBlazeSteps.loginAndGoHome();
    await demoBlazeSteps.clearCart();
    await demoBlazeSteps.addProductToCart('Samsung galaxy s6');
    await demoBlazeSteps.addProductToCart('Nokia lumia 1520');

    const cartPage = await demoBlazeSteps.openCart();
    await cartPage.expectItemCount(2);
    await cartPage.expectText('Samsung galaxy s6');
    await cartPage.expectText('Nokia lumia 1520');
  });

  test('removes the last product from the cart and confirms the cart is empty', { tag: ['@cart', '@regression'] }, async ({ demoBlazeSteps }) => {
    await demoBlazeSteps.loginAndGoHome();
    await demoBlazeSteps.clearCart();
    await demoBlazeSteps.addProductToCart('Samsung galaxy s6');

    const cartPage = await demoBlazeSteps.openCart();
    await cartPage.deleteFirstItem();
    await cartPage.expectEmptyState();
  });

  test('prevents checkout with an empty cart', { tag: ['@cart', '@regression'] }, async ({ page, demoBlazeSteps }) => {
    await demoBlazeSteps.loginAndGoHome();
    await demoBlazeSteps.clearCart();
    const cartPage = await demoBlazeSteps.openCart();

    await expect(page.locator('#page-wrapper')).toContainText('Cart');
    await cartPage.expectEmptyState();
  });
});
