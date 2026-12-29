import type { Locator, Page } from '@playwright/test';
import { APP_BASE_URL } from '../utils/app-config.ts';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly signInButton: Locator;
  readonly signInHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.signInHeading = page.getByRole('heading', { name: 'Sign In' });
  }

  async open(baseUrl = APP_BASE_URL): Promise<void> {
    await this.page.goto(`${baseUrl}/`);
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}
