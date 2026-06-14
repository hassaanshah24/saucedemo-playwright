# SQE Assignment 3 — Playwright UI Automation

**Student:** Hassaan Mazhar  
**Student ID:** SE231103  
**Course:** Software Quality Engineering  

## Project Structure

```
saucedemo-playwright/
├── pages/
│   └── LoginPage.js          # Page Object Model for login page
├── tests/
│   ├── saucedemo.spec.js     # Part A — 6 automation test cases
│   └── login.pom.spec.js     # Part B — POM-based login tests
├── playwright.config.js      # Playwright configuration
├── package.json
└── README.md
```

## Application Under Test

- **URL:** https://www.saucedemo.com  
- **Username:** `standard_user`  
- **Password:** `secret_sauce`

## Tests Covered

### Part A — Automation Basics
| # | Test | Assertion |
|---|------|-----------|
| 1 | Valid login | Redirected to `/inventory.html` |
| 2 | Invalid password | Error banner is visible |
| 3 | Add 2 items to cart | Cart badge shows `2` |
| 4 | Complete checkout | `Thank you for your order!` visible |
| 5 | Logout via burger menu | Redirected to login page |
| 6 | Sort by Price (Low to High) | First price ≤ last price; list is sorted |

### Part B — Page Object Model
- `LoginPage` class with `goto()` and `login(username, password)` methods  
- Positive test: valid credentials → lands on inventory  
- Negative test: invalid password → error message visible  

## How to Run the Tests

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers (first time only)
npx playwright install chromium

# 3. Run all tests (headless)
npm test

# 4. Run in headed mode (watch the browser)
npm run test:headed

# 5. View HTML report after tests
npm run test:report
```

## Tech Stack

- [Playwright](https://playwright.dev/) v1.44+  
- Node.js  
- Chromium (default browser)
