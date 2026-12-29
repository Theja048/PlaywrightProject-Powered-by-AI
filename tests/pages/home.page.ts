import type { Locator, Page } from '@playwright/test';
import { APP_BASE_URL } from '../utils/app-config.ts';

export class HomePage {
  private readonly page: Page;
  readonly welcomeHeading: Locator;
  readonly shoppingLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeHeading = page.getByRole('heading', { name: 'Welcome back, Automation Engineer!' });
    this.shoppingLink = page.getByRole('link', { name: 'Shopping' });
  }

  async openDirectly(): Promise<void> {
    await this.page.goto(`${APP_BASE_URL}/home`);
  }

  async openShopping(): Promise<void> {
    await this.shoppingLink.click();
  }
}
