/**
 * SQE Assignment 3 — Part A: Playwright UI Automation
 * Application : https://www.saucedemo.com
 * Student     : Hassaan Mazhar
 *
 * Tests covered:
 *  1. Login with valid credentials
 *  2. Login with invalid password
 *  3. Add 2 items to cart and verify badge count
 *  4. Complete full checkout flow
 *  5. Logout via burger menu
 *  6. Sort products by Price (Low to High) and verify order
 */

const { test, expect } = require('@playwright/test');

const BASE_URL  = 'https://www.saucedemo.com';
const USERNAME  = 'standard_user';
const PASSWORD  = 'secret_sauce';

/** Helper — logs in before tests that require an authenticated session. */
async function loginAsStandardUser(page) {
  await page.goto(BASE_URL);
  await page.locator('#user-name').fill(USERNAME);
  await page.locator('#password').fill(PASSWORD);
  await page.locator('#login-button').click();
  await expect(page).toHaveURL(/inventory/);
}

// ─────────────────────────────────────────────────────────────────────────────
// Test 1 — Valid Login
// ─────────────────────────────────────────────────────────────────────────────
test('1. Valid login redirects to inventory page', async ({ page }) => {
  await page.goto(BASE_URL);

  await page.locator('#user-name').fill(USERNAME);
  await page.locator('#password').fill(PASSWORD);
  await page.locator('#login-button').click();

  // Assert that the URL now contains "inventory"
  await expect(page).toHaveURL(/inventory/);

  // Assert the product list heading is visible
  await expect(page.locator('.title')).toHaveText('Products');
});

// ─────────────────────────────────────────────────────────────────────────────
// Test 2 — Invalid Password
// ─────────────────────────────────────────────────────────────────────────────
test('2. Invalid password shows error message', async ({ page }) => {
  await page.goto(BASE_URL);

  await page.locator('#user-name').fill(USERNAME);
  await page.locator('#password').fill('wrong_password');
  await page.locator('#login-button').click();

  const errorBanner = page.locator('[data-test="error"]');

  // Assert error message is visible
  await expect(errorBanner).toBeVisible();

  // Assert the error message contains the expected text
  await expect(errorBanner).toContainText(
    'Username and password do not match any user in this service'
  );
});

// ─────────────────────────────────────────────────────────────────────────────
// Test 3 — Add 2 items to cart, verify badge count
// ─────────────────────────────────────────────────────────────────────────────
test('3. Adding 2 items to cart shows badge count of 2', async ({ page }) => {
  await loginAsStandardUser(page);

  // Add first item — Sauce Labs Backpack
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Add second item — Sauce Labs Bike Light
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  // Assert cart badge shows "2"
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toBeVisible();
  await expect(cartBadge).toHaveText('2');
});

// ─────────────────────────────────────────────────────────────────────────────
// Test 4 — Complete Checkout Flow
// ─────────────────────────────────────────────────────────────────────────────
test('4. Complete checkout shows "Thank you for your order!"', async ({ page }) => {
  await loginAsStandardUser(page);

  // Add an item to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Go to cart
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/cart/);

  // Proceed to checkout
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/checkout-step-one/);

  // Fill in checkout information
  await page.locator('[data-test="firstName"]').fill('Hassaan');
  await page.locator('[data-test="lastName"]').fill('Mazhar');
  await page.locator('[data-test="postalCode"]').fill('75500');

  await page.locator('[data-test="continue"]').click();
  await expect(page).toHaveURL(/checkout-step-two/);

  // Finish the order
  await page.locator('[data-test="finish"]').click();
  await expect(page).toHaveURL(/checkout-complete/);

  // Assert the success confirmation message
  const confirmation = page.locator('.complete-header');
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toHaveText('Thank you for your order!');
});

// ─────────────────────────────────────────────────────────────────────────────
// Test 5 — Logout via Burger Menu
// ─────────────────────────────────────────────────────────────────────────────
test('5. Logout via burger menu redirects to login page', async ({ page }) => {
  await loginAsStandardUser(page);

  // Open the burger menu
  await page.locator('#react-burger-menu-btn').click();

  // Wait for the sidebar to appear and click Logout
  const logoutLink = page.locator('#logout_sidebar_link');
  await expect(logoutLink).toBeVisible();
  await logoutLink.click();

  // Assert redirected back to the login page
  await expect(page).toHaveURL(BASE_URL + '/');
  await expect(page.locator('#login-button')).toBeVisible();
});

// ─────────────────────────────────────────────────────────────────────────────
// Test 6 — Sort Products by Price (Low to High)
// ─────────────────────────────────────────────────────────────────────────────
test('6. Sort by Price (Low to High) — first product is cheapest', async ({ page }) => {
  await loginAsStandardUser(page);

  // Select "Price (low to high)" from the sort dropdown
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // Collect all price elements
  const priceLocators = page.locator('.inventory_item_price');
  await expect(priceLocators.first()).toBeVisible();

  const priceTexts = await priceLocators.allTextContents();

  // Parse prices (strip "$" and convert to float)
  const prices = priceTexts.map(p => parseFloat(p.replace('$', '')));

  const firstPrice = prices[0];
  const lastPrice  = prices[prices.length - 1];

  // Assert the first product price is lower than or equal to the last
  expect(firstPrice).toBeLessThanOrEqual(lastPrice);

  // Also assert the list is fully sorted ascending
  const isSortedAscending = prices.every((p, i) => i === 0 || prices[i - 1] <= p);
  expect(isSortedAscending).toBe(true);
});
