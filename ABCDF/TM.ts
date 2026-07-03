import { test, expect } from '@playwright/test';

test("TM", async ({ page }) => {
  // Step 1: Go to testingmavens.com
  await page.goto('https://testingmavens.com');
  // Step 2: Go to careers page
  await page.getByRole('link', { name: '-/careers-floating' }).click();
await page.getByRole('link', { name: '-/careers-floating' }).hover();
await page.evaluate('() => { document.querySelector(\'a[href="/careers"]\').scrollIntoView({behavior: \'auto\', block: \'center\', inline: \'center\'}); return true; }');
await page.getByRole('link', { name: '-/careers-floating' }).click();
await page.evaluate('() => { const el = document.querySelector(\'a[href="/careers"]\'); if (el) { el.click(); return true; } return false; }');
  // Step 3: Click on services
  await page.getByRole('link', { name: 'Services', exact: true }).click();
  // Step 4: click on careers
  await page.getByRole('link', { name: 'Careers', exact: true }).click();
  // Step 5: Click on services
  await page.goto('https://testingmavens.com');
await page.getByRole('link', { name: 'Services', exact: true }).click();
await expect(page.getByText('QE, AI Testing & Prompt')).toBeVisible();
});
