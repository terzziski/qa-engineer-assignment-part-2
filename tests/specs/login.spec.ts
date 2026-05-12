import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DiscoverPage } from '../pages/DiscoverPage';

test.describe('Login screen', () => {
  test.beforeEach(async ({ page }) => {
    await page.evaluate(() => localStorage.clear()).catch(() => undefined);
  });

  test('displays all available login options', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.expectLoginOptionsVisible();
  });

  test('shows validation error when email and password are empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.emailLoginButton.click();

    await expect(loginPage.loginError).toContainText('Email and password are required.');
  });

  test('shows validation error for invalid email format', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.loginWithEmail('invalid-email', 'Password123');

    await expect(loginPage.loginError).toContainText('Please enter a valid email address.');
  });

  test('logs in successfully with valid email credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const discoverPage = new DiscoverPage(page);

    await loginPage.goto();
    await loginPage.loginWithEmail('qa@example.com', 'Password123');

    await expect(page).toHaveURL(/.*\/discover/);
    await discoverPage.expectLoaded();
  });
});
