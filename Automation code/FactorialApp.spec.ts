import { test, expect } from '@playwright/test';

const url = 'https://qainterview.pythonanywhere.com';

test('Valid input - factorial of 5', async ({ page }) => {
  await page.goto(url);

  await page.fill('#number', '5');
  await page.click('#getFactorial');

  await expect(page.locator('#resultDiv')).toContainText('120');
});

test('Invalid input - alphabets', async ({ page }) => {
  await page.goto(url);

  await page.fill('#number', 'abc');
  await page.click('#getFactorial');

  await expect(page.locator('#resultDiv')).toContainText('Please enter an integer');
});

test('Invalid input - special characters', async ({ page }) => {
  await page.goto(url);

  await page.fill('#number', '!@#');
  await page.click('#getFactorial');

  await expect(page.locator('#resultDiv')).toContainText('Please enter an integer');
});

test('Empty input validation', async ({ page }) => {
  await page.goto(url);

  await page.click('#getFactorial');

  await expect(page.locator('#resultDiv')).toContainText('Please enter an integer');
});

test('Decimal input (one decimal place)', async ({ page }) => {
  await page.goto(url);

  await page.fill('#number', '5.5');
  await page.click('#getFactorial');

  await expect(page.locator('#resultDiv')).toContainText('Please enter an integer');
});

test('Decimal input (two decimal places)', async ({ page }) => {
  await page.goto(url);

  await page.fill('#number', '5.55');
  await page.click('#getFactorial');

  await expect(page.locator('#resultDiv')).toContainText('Please enter an integer');
});

test('About page navigation', async ({ page }) => {
  await page.goto(url);

  await page.click('text=About');

  await expect(page).toHaveURL(/about/);
});

test('Terms and Conditions page navigation', async ({ page }) => {
  await page.goto(url);

  await page.click('text=Terms and Conditions');

  await expect(page).toHaveURL(/terms/);
});

test('Privacy page navigation', async ({ page }) => {
  await page.goto(url);

  await page.click('text=Privacy');

  await expect(page).toHaveURL(/privacy/);
});

test('High value input (>991)', async ({ page }) => {
  await page.goto(url);

  await page.fill('#number', '992');
  await page.click('#getFactorial');

  await expect(page.locator('#resultDiv')).toContainText('Infinity');
});