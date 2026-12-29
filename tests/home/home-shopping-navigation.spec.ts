import { expect } from '@playwright/test';
import { test } from '../fixtures/playwright-fixtures.ts';
import { HomePage } from '../pages/home.page.ts';
import { LoginPage } from '../pages/login.page.ts';
import { ShoppingPage } from '../pages/shopping.page.ts';

test.describe('Home page navigation', () => {
  test('shows Shopping tab and navigates to the Shopping page', async ({ page, appBaseUrl, demoCredentials }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium', 'Run this Chrome-backed fixture in the Chromium project only.');

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const shoppingPage = new ShoppingPage(page);

    // 1. Open the application and sign in with the displayed demo credentials.
    await loginPage.open(appBaseUrl);
    await loginPage.signIn(demoCredentials.username, demoCredentials.password);
    await expect(homePage.welcomeHeading).toBeVisible();

    // 2. Locate the Shopping link in the Categories navigation.
    await expect(homePage.shoppingLink).toBeVisible();

    // 3. Click Shopping and verify that the Shopping page opens.
    await homePage.openShopping();
    await expect(page).toHaveURL(`${appBaseUrl}/shopping`);
    await expect(shoppingPage.productsHeading).toBeVisible();
  });
});
