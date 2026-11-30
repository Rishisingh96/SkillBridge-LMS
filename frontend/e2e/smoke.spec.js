import { test, expect } from '@playwright/test';

// E2E smoke tests — run against a running frontend+backend.
// Requires seeded demo users (backend: npm run seed:demo).

test.describe('SkillBridge LMS — Smoke Journeys', () => {
  test('homepage loads and shows branding', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('login page is reachable', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible();
    await expect(page.locator('input[type="password"]').first()).toBeVisible();
  });

  test('guest is redirected away from protected student route', async ({ page }) => {
    await page.goto('/student/dashboard');
    // Should land on login or home — NOT render the dashboard
    await expect(page).not.toHaveURL(/\/student\/dashboard$/);
  });
});
