import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { IWorldOptions } from '@cucumber/cucumber';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { CartPage } from '../pages/cart.page.ts';
import { HomePage } from '../pages/home.page.ts';
import { LoginPage } from '../pages/login.page.ts';
import { ShoppingPage } from '../pages/shopping.page.ts';

export class ScriptedQAWorld extends World {
  private browser?: Browser;
  private context?: BrowserContext;
  private browserPage?: Page;

  constructor(options: IWorldOptions) {
    super(options);
  }

  get page(): Page {
    if (!this.browserPage) {
      throw new Error('The Playwright page has not been initialized.');
    }
    return this.browserPage;
  }

  get loginPage(): LoginPage {
    return new LoginPage(this.page);
  }

  get homePage(): HomePage {
    return new HomePage(this.page);
  }

  get shoppingPage(): ShoppingPage {
    return new ShoppingPage(this.page);
  }

  get cartPage(): CartPage {
    return new CartPage(this.page);
  }

  async start(): Promise<void> {
    const browser = await chromium.launch({
      channel: 'chrome',
      headless: process.env.HEADED !== 'true',
    });
    try {
      const context = await browser.newContext();
      this.browser = browser;
      this.context = context;
      this.browserPage = await context.newPage();
    } catch (error) {
      await browser.close();
      throw error;
    }
  }

  async stop(): Promise<void> {
    try {
      await this.context?.close();
    } finally {
      await this.browser?.close();
    }
  }
}

setWorldConstructor(ScriptedQAWorld);
