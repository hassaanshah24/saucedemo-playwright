/**
 * LoginPage — Page Object Model
 * Encapsulates all locators and actions for the SauceDemo login page.
 */
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput   = page.locator('#user-name');
    this.passwordInput   = page.locator('#password');
    this.loginButton     = page.locator('#login-button');
    this.errorMessage    = page.locator('[data-test="error"]');
  }

  /** Navigate to the login page. */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Fill credentials and click the Login button.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
