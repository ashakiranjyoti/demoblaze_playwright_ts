import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import testData from '../utils/testData';

test.describe('Checkout Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(
      testData.users.validUser.username,
      testData.users.validUser.password
    );

    await cartPage.clearCart();

    await homePage.selectCategory('monitors');
    await productPage.selectProduct(testData.products.monitors.appleMonitor);
    await productPage.addToCart();
  });

  test('should complete purchase successfully with valid data @smoke', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.goto();
    await cartPage.placeOrder();

    await checkoutPage.fillForm(testData.checkout.valid);
    await checkoutPage.completePurchase();

    await expect(checkoutPage.getSuccessHeading()).toBeVisible();
    const confirmText = await checkoutPage.getConfirmationText();
    expect(confirmText).toContain(testData.checkout.valid.name);
  });

  test('should show OK button after successful purchase @regression', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.goto();
    await cartPage.placeOrder();
    await checkoutPage.fillForm(testData.checkout.valid);
    await checkoutPage.completePurchase();

    await expect(checkoutPage.okButton).toBeVisible();
    await checkoutPage.clickOk();

    await expect(page).toHaveURL(/demoblaze\.com/);
  });

  test('should display all checkout form fields @regression', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.goto();
    await cartPage.placeOrder();

    await expect(checkoutPage.nameInput).toBeVisible();
    await expect(checkoutPage.countryInput).toBeVisible();
    await expect(checkoutPage.cityInput).toBeVisible();
    await expect(checkoutPage.cardInput).toBeVisible();
    await expect(checkoutPage.monthInput).toBeVisible();
    await expect(checkoutPage.yearInput).toBeVisible();
    await expect(checkoutPage.purchaseButton).toBeVisible();
  });
});
