// Playwright JS - Login Page Test Cases
// URL: https://demo.guru99.com/insurance/v1/index.php
// Browser: Chrome (Chromium)

const { test, expect, chromium } = require('@playwright/test');

const BASE_URL = 'https://demo.guru99.com/insurance/v1/index.php';
const VALID_USER = 'itsmedinesh1993@gmail.com';       // Update with actual credentials
const VALID_PASS = 'Aqua@1993';    // Update with actual credentials

// ─── Browser Setup: Force Chrome ─────────────────────────────────────────────
// In playwright.config.js, set: projects: [{ name: 'chromium', use: { channel: 'chrome' } }]
// OR use the launch override below per test via test.use()

test.use({ browserName: 'chromium', channel: 'chrome' });

// ─── TC01: Page Load & UI Elements Visible ────────────────────────────────────
test('TC01 - Login page loads and required elements are visible', async ({ page }) => {
  await page.goto(BASE_URL);

  await expect(page).toHaveTitle(/insurance|login/i);
  await expect(page.locator('input[name="email"], input[id="email"]')).toBeVisible();
  await expect(page.locator('input[name="password"], input[type="password"]')).toBeVisible();
  await expect(page.locator('input[type="submit"], button[type="submit"]')).toBeVisible();
});

// ─── TC02: Valid Login ────────────────────────────────────────────────────────
test('TC02 - Valid credentials redirect to dashboard', async ({ page }) => {
  await page.goto(BASE_URL);

  await page.fill('input[name="email"]', VALID_USER);
  await page.fill('input[name="password"]', VALID_PASS);
  await page.click('input[type="submit"], button[type="submit"]');

  // Should land on a dashboard / home page after login
  await expect(page).not.toHaveURL(BASE_URL);
  await expect(page.locator('body')).not.toContainText(/invalid|incorrect|error/i);
});

// // ─── TC03: Invalid Username, Valid Password ───────────────────────────────────
// test('TC03 - Invalid username shows error message', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.fill('input[name="email"]', 'wronguser');
//   await page.fill('input[name="password"]', VALID_PASS);
//   await page.click('input[type="submit"], button[type="submit"]');

//   await expect(page.locator('body')).toContainText(/invalid|incorrect|wrong|error/i);
// });

// // ─── TC04: Valid Username, Invalid Password ───────────────────────────────────
// test('TC04 - Invalid password shows error message', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.fill('input[name="email"]', VALID_USER);
//   await page.fill('input[name="password"]', 'wrongpass');
//   await page.click('input[type="submit"], button[type="submit"]');

//   await expect(page.locator('body')).toContainText(/invalid|incorrect|wrong|error/i);
// });

// // ─── TC05: Empty Username & Password ─────────────────────────────────────────
// test('TC05 - Empty credentials shows validation error', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.click('input[type="submit"], button[type="submit"]');

//   // Either HTML5 validation or custom error
//   const userField = page.locator('input[name="email"]');
//   const isRequired = await userField.getAttribute('required');

//   if (isRequired !== null) {
//     // HTML5 validation — field stays invalid
//     await expect(userField).toBeFocused();
//   } else {
//     await expect(page.locator('body')).toContainText(/required|blank|empty|invalid/i);
//   }
// });

// // ─── TC06: Empty Username Only ────────────────────────────────────────────────
// test('TC06 - Empty username with valid password shows error', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.fill('input[name="password"]', VALID_PASS);
//   await page.click('input[type="submit"], button[type="submit"]');

//   const userField = page.locator('input[name="email"]');
//   const isRequired = await userField.getAttribute('required');

//   if (isRequired !== null) {
//     await expect(userField).toBeFocused();
//   } else {
//     await expect(page.locator('body')).toContainText(/required|blank|invalid/i);
//   }
// });

// // ─── TC07: Empty Password Only ────────────────────────────────────────────────
// test('TC07 - Valid username with empty password shows error', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.fill('input[name="email"]', VALID_USER);
//   await page.click('input[type="submit"], button[type="submit"]');

//   const passField = page.locator('input[type="password"]');
//   const isRequired = await passField.getAttribute('required');

//   if (isRequired !== null) {
//     await expect(passField).toBeFocused();
//   } else {
//     await expect(page.locator('body')).toContainText(/required|blank|invalid/i);
//   }
// });

// // ─── TC08: Password Field Masking ────────────────────────────────────────────
// test('TC08 - Password field masks input (type=password)', async ({ page }) => {
//   await page.goto(BASE_URL);

//   const passField = page.locator('input[name="password"], input[type="password"]');
//   await expect(passField).toHaveAttribute('type', 'password');
// });

// // ─── TC09: SQL Injection in Username ─────────────────────────────────────────
// test('TC09 - SQL injection attempt does not break app', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.fill('input[name="email"]', "' OR '1'='1");
//   await page.fill('input[name="password"]', "' OR '1'='1");
//   await page.click('input[type="submit"], button[type="submit"]');

//   // Should not land on a dashboard — must show error or stay on login
//   await expect(page.locator('body')).not.toContainText(/welcome|dashboard|home/i);
// });

// // ─── TC10: XSS in Username Field ─────────────────────────────────────────────
// test('TC10 - XSS script tag in username is not executed', async ({ page }) => {
//   await page.goto(BASE_URL);

//   // Listen for any dialog (alert from XSS)
//   let xssTriggered = false;
//   page.on('dialog', async dialog => {
//     xssTriggered = true;
//     await dialog.dismiss();
//   });

//   await page.fill('input[name="email"]', '<script>alert("xss")</script>');
//   await page.fill('input[name="password"]', 'test');
//   await page.click('input[type="submit"], button[type="submit"]');

//   await page.waitForTimeout(1000);
//   expect(xssTriggered).toBe(false);
// });

// // ─── TC11: Case Sensitivity Check ────────────────────────────────────────────
// test('TC11 - Username is case sensitive (ADMIN vs admin)', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.fill('input[name="email"]', 'ADMIN');
//   await page.fill('input[name="password"]', VALID_PASS);
//   await page.click('input[type="submit"], button[type="submit"]');

//   // Expect either success or failure — document actual behavior
//   const bodyText = await page.locator('body').innerText();
//   console.log('TC11 - Body after ADMIN login:', bodyText.substring(0, 200));
// });

// // ─── TC12: Max Length Input ───────────────────────────────────────────────────
// test('TC12 - Very long input in username and password fields', async ({ page }) => {
//   await page.goto(BASE_URL);

//   const longString = 'a'.repeat(500);
//   await page.fill('input[name="email"]', longString);
//   await page.fill('input[name="password"]', longString);
//   await page.click('input[type="submit"], button[type="submit"]');

//   // Should not crash — must return error gracefully
//   await expect(page.locator('body')).toBeVisible();
//   await expect(page.locator('body')).not.toContainText(/500|fatal|exception/i);
// });

// // ─── TC13: Back Button After Login ───────────────────────────────────────────
// test('TC13 - Back button after login should not re-expose session', async ({ page }) => {
//   await page.goto(BASE_URL);

//   await page.fill('input[name="email"]', VALID_USER);
//   await page.fill('input[name="password"]', VALID_PASS);
//   await page.click('input[type="submit"], button[type="submit"]');
//   await page.waitForLoadState('networkidle');

//   await page.goBack();

//   // After going back, login page should appear (not a logged-in state)
//   await expect(page).toHaveURL(BASE_URL);
// });

// // ─── TC14: Page Responsiveness Check ─────────────────────────────────────────
// test('TC14 - Login page renders correctly on mobile viewport', async ({ page }) => {
//   await page.setViewportSize({ width: 375, height: 812 }); // iPhone 13
//   await page.goto(BASE_URL);

//   await expect(page.locator('input[name="email"]')).toBeVisible();
//   await expect(page.locator('input[type="password"]')).toBeVisible();
//   await expect(page.locator('input[type="submit"], button[type="submit"]')).toBeVisible();
// });

// // ─── TC15: Page Load Time ─────────────────────────────────────────────────────
// test('TC15 - Login page loads within 5 seconds', async ({ page }) => {
//   const start = Date.now();
//   await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
//   const duration = Date.now() - start;

//   console.log(`TC15 - Page load time: ${duration}ms`);
//   expect(duration).toBeLessThan(5000);
// });
