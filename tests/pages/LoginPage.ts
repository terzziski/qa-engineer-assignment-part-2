import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginScreen: Locator;
  readonly microsoftButton: Locator;
  readonly googleButton: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly emailLoginButton: Locator;
  readonly loginError: Locator;
  readonly adminInfo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginScreen = page.getByTestId('login-screen');
    this.microsoftButton = page.getByTestId('microsoft-login-button');
    this.googleButton = page.getByTestId('google-login-button');
    this.emailInput = page.getByTestId('email-input');
    this.passwordInput = page.getByTestId('password-input');
    this.emailLoginButton = page.getByTestId('email-login-button');
    this.loginError = page.getByTestId('login-error');
    this.adminInfo = page.getByTestId('admin-info');
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async expectLoginOptionsVisible(): Promise<void> {
    await expect(this.loginScreen).toBeVisible();
    await expect(this.microsoftButton).toBeVisible();
    await expect(this.googleButton).toBeVisible();
    await expect(this.emailLoginButton).toBeVisible();
    await expect(this.adminInfo).toContainText('contact your administrator');
  }

  async loginWithEmail(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.emailLoginButton.click();
  }
}
