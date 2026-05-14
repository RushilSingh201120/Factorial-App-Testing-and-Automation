import { test, expect } from '@playwright/test';

test('form validation styling is shown when invalid input is submitted', async ({ page }) => {
  await page.goto('http://qainterview.pythonanywhere.com');

  const input = page.locator('input');
  const button = page.getByRole('button', { name: /calculate/i });

  await input.fill('abc');
  await button.click();

  await expect(input).not.toHaveCSS('border-color', 'rgb(0, 0, 0)');
});

test('factorial of 12 returns the correct result', async ({ page }) => {

  // Open the factorial app
  await page.goto('http://qainterview.pythonanywhere.com');

  // Locate the input field
  const input = page.locator('input');

  // Locate the calculate button
  const button = page.getByRole('button', { name: /calculate/i });

  // Enter 12 into the textbox
  await input.fill('12');

  // Click Calculate
  await button.click();

  // Verify the correct factorial result appears
  await expect(page.locator('body')).toContainText('479001600');

});

test('verify factorial API request headers and parameters', async ({ page }) => {

  // Track whether request was detected
  let requestFound = false;

  // Listen for network requests
  page.on('request', async request => {

    const url = request.url();

    // Check factorial endpoint
    if (url.includes('/factorial')) {

      requestFound = true;

      // Verify request method is POST
      expect(request.method()).toBe('POST');

      // Get POST body data
      const postData = request.postData();

      // Verify body contains 12
      expect(postData).toContain('12');

      // Get request headers
      const headers = request.headers();

      // Verify headers exist
      expect(headers).toBeTruthy();

      // Example header validation
      expect(headers['content-type']).toBeDefined();
    }
  });

  // Open app
  await page.goto('http://qainterview.pythonanywhere.com');

  // Enter value
  await page.locator('input').fill('12');

  // Click calculate
  await page.getByRole('button', { name: /calculate/i }).click();

  // Ensure API request occurred
  expect(requestFound).toBeTruthy();

});