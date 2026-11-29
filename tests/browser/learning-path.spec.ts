import { expect, test } from '@playwright/test';

test('Study desk has one next action and stages show their prerequisites', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Write your first Python script' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Start lesson' })).toHaveCount(1);
  await page.getByRole('link', { name: 'Data Science', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Prerequisites' })).toBeVisible();
  await page.getByRole('button', { name: 'Русский' }).click();
  await page.getByRole('link', { name: 'Python in Plain Sight' }).click();
  await expect(page.getByRole('link', { name: 'Самостоятельное программирование на Python' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
});
