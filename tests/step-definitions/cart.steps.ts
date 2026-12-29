import { Then, When } from '@cucumber/cucumber';
import type { DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { ScriptedQAWorld } from '../fixtures/cucumber-world.ts';

When('I return to Shopping', async function (this: ScriptedQAWorld) {
  await this.cartPage.returnToShopping();
});

When('I clear all cart items', async function (this: ScriptedQAWorld) {
  await this.cartPage.clearCart();
});

Then('the Back to Shopping button should be visible', async function (this: ScriptedQAWorld) {
  await expect(this.cartPage.backToShoppingButton).toBeVisible();
});

Then('no cart item controls should be displayed', async function (this: ScriptedQAWorld) {
  await expect(this.cartPage.quantityButtons).toHaveCount(0);
  await expect(this.cartPage.removeItemButtons).toHaveCount(0);
  await expect(this.cartPage.clearCartButton).toHaveCount(0);
  await expect(this.cartPage.placeOrderButton).toHaveCount(0);
});

Then('the cart should show these items:', async function (this: ScriptedQAWorld, items: DataTable) {
  for (const item of items.hashes()) {
    await expect(this.cartPage.unitPrice(item.product, item.price)).toBeVisible();
    await expect(this.cartPage.quantity(item.product, Number(item.quantity))).toBeVisible();
  }
});

Then(
  'these cart items should have quantity and removal controls:',
  async function (this: ScriptedQAWorld, items: DataTable) {
    for (const { product } of items.hashes()) {
      await expect(this.cartPage.increaseQuantity(product)).toBeVisible();
      await expect(this.cartPage.decreaseQuantity(product)).toBeVisible();
      await expect(this.cartPage.removeProductButton(product)).toBeVisible();
    }
  },
);

When('I decrease the quantity of {string} once', async function (this: ScriptedQAWorld, product: string) {
  await this.cartPage.decreaseQuantity(product).click();
});

When('I remove {string} from the cart', async function (this: ScriptedQAWorld, product: string) {
  await this.cartPage.removeProductButton(product).click();
});

Then('{string} should not be in the cart', async function (this: ScriptedQAWorld, product: string) {
  await expect(this.cartPage.cartItemRow(product)).toHaveCount(0);
});

Then('{string} should remain in the cart', async function (this: ScriptedQAWorld, product: string) {
  await expect(this.cartPage.cartItemRow(product)).toBeVisible();
});

When('I place the order', async function (this: ScriptedQAWorld) {
  await this.cartPage.placeOrder();
});

Then('the order placed confirmation should be displayed', async function (this: ScriptedQAWorld) {
  await expect(this.cartPage.orderPlacedConfirmation).toBeVisible();
});

Then('the purchase thank-you message should be displayed', async function (this: ScriptedQAWorld) {
  await expect(this.cartPage.purchaseThankYouMessage).toBeVisible();
});
