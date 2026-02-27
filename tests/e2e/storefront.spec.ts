import { test, expect } from '@playwright/test';

test('storefront loads featured heading', async ({ page }) => {
  await page.goto(process.env.E2E_BASE_URL || 'http://localhost:5173');
  await expect(page.getByRole('heading', { name: 'Premium streetwear inspired storefront' })).toBeVisible();
});
