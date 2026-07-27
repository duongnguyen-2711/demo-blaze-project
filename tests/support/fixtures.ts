import { test as base } from '@playwright/test';
import { DemoBlazeSteps } from '../../src/steps/demoBlazeSteps';
import { HomePage } from '../../src/pages/homePage';
import { CartPage } from '../../src/pages/cartPage';
import { ProductDetailsPage } from '../../src/pages/productDetailsPage';

export type DemoBlazeFixtures = {
  demoBlazeSteps: DemoBlazeSteps;
  homePage: HomePage;
  cartPage: CartPage;
  productDetailsPage: ProductDetailsPage;
};

export const test = base.extend<DemoBlazeFixtures>({
  demoBlazeSteps: async ({ page }, use) => {
    const demoBlazeSteps = new DemoBlazeSteps(page);
    await use(demoBlazeSteps);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },
});

export { expect } from '@playwright/test';
