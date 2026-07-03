import { test, expect } from '@playwright/test';

test("add_to_cart1_1781677467", async ({ page }) => {
  // Step 1: click on services
  await page.getByRole('link', { name: 'Services', exact: true }).click();
});
