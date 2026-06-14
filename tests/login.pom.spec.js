/**
 * SQE Assignment 3 — Part B: Page Object Model
 * Student : Hassaan Mazhar
 *
 * Refactored login tests using the LoginPage class.
 * No locators appear directly in this test file —
 * all interactions go through the LoginPage POM.
 */

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

// ─────────────────────────────────────────────────────────────────────────────
// Positive Login Test
// ─────────────────────────────────────────────────────────────────────────────
test('POM — Valid login navigates to inventory page', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(USERNAME, PASSWORD);

  // Assert successful redirect to inventory
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

// ─────────────────────────────────────────────────────────────────────────────
// Negative Login Test
// ─────────────────────────────────────────────────────────────────────────────
test('POM — Invalid login shows error message', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(USERNAME, 'bad_password_123');

  // Assert the error message is visible via the POM locator
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText(
    'Username and password do not match any user in this service'
  );
});
