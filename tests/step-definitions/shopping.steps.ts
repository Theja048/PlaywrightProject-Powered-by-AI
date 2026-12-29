import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { ScriptedQAWorld } from '../fixtures/cucumber-world.ts';

Given('I am signed in and viewing the Shopping page', async function (this: ScriptedQAWorld) {
  await this.loginPage.open();
  await this.loginPage.signIn('admin', 'Pass@9211');
  await expect(this.page).toHaveURL(/\/home$/);
  await this.homePage.openShopping();
  await expect(this.page).toHaveURL(/\/shopping$/);
  await expect(this.shoppingPage.productsHeading).toBeVisible();
});

Then(
  'product {string} should show category {string}, price {string}, and an Add to Cart action',
  async function (this: ScriptedQAWorld, product: string, category: string, price: string) {
    const productCard = this.shoppingPage.productCard(product);
    await expect(productCard).toBeVisible();
    await expect(this.shoppingPage.productCategory(product, category)).toBeVisible();
    await expect(this.shoppingPage.productPrice(product, price)).toBeVisible();
    await expect(this.shoppingPage.productCartAction(product)).toBeVisible();
  },
);

When(
  'I filter products by category {string} and price {string}',
  async function (this: ScriptedQAWorld, category: string, price: string) {
    await this.shoppingPage.filterByCategoryAndPrice(category, price);
  },
);

Then('the matching fruit products should be {string}', async function (this: ScriptedQAWorld, productList: string) {
  const products = productList.split(',').map((product) => product.trim());
  await expect(this.shoppingPage.productAddButtons).toHaveCount(products.length);
  for (const product of products) {
    await expect(this.shoppingPage.productCard(product)).toBeVisible();
    await expect(this.shoppingPage.productCategory(product, 'Fruits')).toBeVisible();
  }
});

Then('the product {string} should not be displayed', async function (this: ScriptedQAWorld, product: string) {
  await expect(this.shoppingPage.productCard(product)).toHaveCount(0);
});

When(
  'I reset the product filters and search for {string}',
  async function (this: ScriptedQAWorld, product: string) {
    await this.shoppingPage.resetFilters();
    await this.shoppingPage.searchFor(product);
  },
);

Then('only the product {string} should be displayed', async function (this: ScriptedQAWorld, product: string) {
  await expect(this.shoppingPage.productCard(product)).toBeVisible();
  await expect(this.shoppingPage.productAddButtons).toHaveCount(1);
});

When('I search for {string}', async function (this: ScriptedQAWorld, query: string) {
  await this.shoppingPage.searchFor(query);
});

Then('the no matching products message should be displayed', async function (this: ScriptedQAWorld) {
  await expect(this.shoppingPage.noProductsMessage).toBeVisible();
});

Then('no product cards should be displayed', async function (this: ScriptedQAWorld) {
  await expect(this.shoppingPage.productAddButtons).toHaveCount(0);
});

When('I reset all product filters', async function (this: ScriptedQAWorld) {
  await this.shoppingPage.resetAllFilters();
});

Then('the product {string} should be displayed', async function (this: ScriptedQAWorld, product: string) {
  await expect(this.shoppingPage.productCard(product)).toBeVisible();
});

When('I add {string} to the cart', async function (this: ScriptedQAWorld, product: string) {
  await this.shoppingPage.addProductToCart(product);
});

Then('the checkout item count should be {int}', async function (this: ScriptedQAWorld, count: number) {
  await expect(this.shoppingPage.checkoutItemsButton).toHaveAccessibleName(new RegExp(`^Checkout Items:\\s*${count}$`));
});

Then(
  'the cart action for {string} should show {string}',
  async function (this: ScriptedQAWorld, product: string, actionName: string) {
    await expect(this.shoppingPage.productCartAction(product)).toHaveAccessibleName(actionName);
  },
);

When('I open Checkout Items', async function (this: ScriptedQAWorld) {
  await this.shoppingPage.openCheckoutItems();
  await expect(this.page).toHaveURL(/\/cart$/);
  await expect(this.cartPage.billHeading).toBeVisible();
});

Then(
  'the cart page should show {string} with unit price {string} and quantity {int}',
  async function (this: ScriptedQAWorld, product: string, price: string, quantity: number) {
    await expect(this.cartPage.unitPrice(product, price)).toBeVisible();
    await expect(this.cartPage.quantity(product, quantity)).toBeVisible();
  },
);

Then('the grand total should be {string}', async function (this: ScriptedQAWorld, total: string) {
  await expect(this.cartPage.grandTotal(total)).toBeVisible();
});

When('I increase the quantity of {string} once', async function (this: ScriptedQAWorld, product: string) {
  await this.cartPage.increaseQuantity(product).click();
});

Then('the quantity of {string} should be {int}', async function (this: ScriptedQAWorld, product: string, quantity: number) {
  await expect(this.cartPage.quantity(product, quantity)).toBeVisible();
});

Then(
  'the line total for {string} should be {string}',
  async function (this: ScriptedQAWorld, product: string, total: string) {
    await expect(this.cartPage.cartItemRow(product)).toContainText(total);
  },
);

Then('the empty cart message should be displayed', async function (this: ScriptedQAWorld) {
  await expect(this.cartPage.emptyCartMessage).toBeVisible();
  await expect(this.cartPage.placeOrderButton).toHaveCount(0);
});
