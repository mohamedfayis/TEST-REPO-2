import { test, expect } from '@playwright/test';

test("Navigate and validate key homepage UI elements and navigation links", async ({ page }) => {
  // Step 1: Navigate to https://www.testingmavens.com/
  // Step 2: expect heading level 1 with text "Smarter Testing, Built on AI" to be visible
  // Step 3: expect heading level 2 with text "AI powers everything we offer, from services to products, helping you test faster, detect issues earlier, and ship with confidence." to be visible
  // Step 4: expect navigation landmark with role "navigation" and accessible name "Main" to be visible
  // Step 5: expect links with text: "Home", "Services", "Our Company", "Careers", "Blogs", "Products" to be visible in the main navigation
  // Step 6: click link "Services"
  // Step 7: expect URL to equal "https://www.testingmavens.com/services"
  // Step 8: expect heading containing "Testing Services" to be visible
  // Step 9: navigate back
  // Step 10: expect URL to equal "https://www.testingmavens.com/"
  // Step 11: click button with text "GET IN TOUCH"
  // Step 12: expect URL to contain "/contact"
  // Step 13: expect form or contact information section to be visible on contact page
});
