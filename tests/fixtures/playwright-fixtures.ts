import { chromium, test as base, type Page } from '@playwright/test';
import { APP_BASE_URL } from '../utils/app-config.ts';
import { demoCredentials } from '../utils/test-data.ts';

interface AppFixtures {
  appBaseUrl: string;
  demoCredentials: typeof demoCredentials;
}

export const test = base.extend<AppFixtures>({
  page: async ({}, use) => {
    const browser = await chromium.launch({
      channel: 'chrome',
      headless: process.env.HEADED !== 'true',
    });
    const context = await browser.newContext();

    try {
      const page: Page = await context.newPage();
      await use(page);
    } finally {
      await context.close();
      await browser.close();
    }
  },
  appBaseUrl: async ({}, use) => {
    await use(APP_BASE_URL);
  },
  demoCredentials: async ({}, use) => {
    await use(demoCredentials);
  },
});

export { expect } from '@playwright/test';
