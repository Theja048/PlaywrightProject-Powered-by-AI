import { After, Before, Given, Then, When, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { ScriptedQAWorld } from '../fixtures/cucumber-world.ts';

setDefaultTimeout(30_000);

Before(async function (this: ScriptedQAWorld) {
  await this.start();
});

After(async function (this: ScriptedQAWorld) {
  await this.stop();
});

Given('I open the Scripted QA login page', async function (this: ScriptedQAWorld) {
  await this.loginPage.open();
});

Given('I navigate directly to Home while signed out', async function (this: ScriptedQAWorld) {
  await this.homePage.openDirectly();
});

When(
  'I sign in using username {string} and password {string}',
  async function (this: ScriptedQAWorld, username: string, password: string) {
    await this.loginPage.signIn(username, password);
  },
);

Then('I should see the home page', async function (this: ScriptedQAWorld) {
  await expect(this.page).toHaveURL(/\/home$/);
  await expect(this.homePage.welcomeHeading).toBeVisible();
});

Then('the Shopping tab should be visible', async function (this: ScriptedQAWorld) {
  await expect(this.homePage.shoppingLink).toBeVisible();
});

When('I select the Shopping tab', async function (this: ScriptedQAWorld) {
  await this.homePage.openShopping();
});

Then('the Shopping products page should be displayed', async function (this: ScriptedQAWorld) {
  await expect(this.page).toHaveURL('https://www.scriptedqa.com/shopping');
  await expect(this.shoppingPage.productsHeading).toBeVisible();
});

Then('the authenticated navigation controls should remain visible', async function (this: ScriptedQAWorld) {
  await expect(this.shoppingPage.signOutButton).toBeVisible();
  await expect(this.shoppingPage.shoppingLink).toBeVisible();
});

Then('I should be redirected to the login page', async function (this: ScriptedQAWorld) {
  await expect(this.page).toHaveURL('https://www.scriptedqa.com/');
  await expect(this.loginPage.signInHeading).toBeVisible();
});

Then('the Shopping tab should not be available', async function (this: ScriptedQAWorld) {
  await expect(this.homePage.shoppingLink).toHaveCount(0);
});
