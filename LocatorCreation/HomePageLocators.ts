import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/');
  await page.getByRole('link', { name: ' My Account' }).click();
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'Search' }).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).click();
  
});