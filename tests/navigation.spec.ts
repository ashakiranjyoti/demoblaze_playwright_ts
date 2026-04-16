import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Navigation Tests', () => {

  test('should load homepage successfully @smoke', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await expect(page).toHaveTitle(/STORE/i);
    await expect(page).toHaveURL('https://www.demoblaze.com/');
  });

  test('should navigate to Phones category @smoke', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.selectCategory('phones');

    const productNames = await homePage.getVisibleProductNames();
    expect(productNames.length).toBeGreaterThan(0);
  });

  test('should navigate to Laptops category @regression', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.selectCategory('laptops');

    const productNames = await homePage.getVisibleProductNames();
    expect(productNames.length).toBeGreaterThan(0);
  });

  test('should navigate to Monitors category @regression', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.selectCategory('monitors');

    const productNames = await homePage.getVisibleProductNames();
    expect(productNames.length).toBeGreaterThan(0);
  });

  test('should display all navbar links on homepage @regression', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign up' })).toBeVisible();
  });

  test('should allow accessing cart page without login @regression', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/#/cart');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);

    const tbodyid = page.locator('#tbodyid');
    await expect(tbodyid).toBeAttached();
  });
});
