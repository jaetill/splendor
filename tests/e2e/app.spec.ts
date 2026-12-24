import { test, expect } from '@playwright/test';

test('starts a game and goes back', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (err) => problems.push(err.message));
  page.on('requestfailed', (request) => problems.push(`failed: ${request.url()}`));

  await page.goto('./');
  await page.getByRole('button', { name: 'New Game' }).click();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('button', { name: 'New Game' })).toBeVisible();
  expect(problems).toEqual([]);
});
