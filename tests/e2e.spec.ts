import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import testData from '../utils/testData';

test.describe('DemoBlaze E2E Flow', () => {

  test('complete purchase flow - login to logout @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(testData.users.validUser.username, testData.users.validUser.password);
    await expect(page.locator('#nameofuser')).toBeVisible();
    console.log('✅ Step 1: Login successful');

    await cartPage.clearCart();
    console.log('✅ Step 2: Cart cleared');

    await homePage.selectCategory('monitors');
    const products = await homePage.getVisibleProductNames();
    expect(products.length).toBeGreaterThan(0);
    console.log(`✅ Step 3: ${products.length} products found`);

    await productPage.selectProduct(testData.products.monitors.appleMonitor);
    const productName = await productPage.getProductName();
    expect(productName).toContain('Apple monitor');
    console.log(`✅ Step 4: Product selected - "${productName}"`);

    await productPage.addToCart();
    console.log('✅ Step 5: Added to cart');

    await cartPage.goto(true);
    const isInCart = await cartPage.isProductInCart(testData.products.monitors.appleMonitor);
    expect(isInCart).toBe(true);
    const cartTotal = await cartPage.getCartTotal();
    expect(cartTotal).toBeGreaterThan(0);
    console.log(`✅ Step 6: Cart verified - Total: $${cartTotal}`);

    await cartPage.placeOrder();
    await checkoutPage.fillForm(testData.checkout.valid);
    await checkoutPage.completePurchase();
    console.log('✅ Step 7: Purchase submitted');

    await expect(checkoutPage.getSuccessHeading()).toBeVisible();
    const confirmText = await checkoutPage.getConfirmationText();
    expect(confirmText).toContain(testData.checkout.valid.name);
    console.log('✅ Step 8: Purchase confirmed');

    await checkoutPage.clickOk();
    await loginPage.logout();
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
    console.log('✅ Step 9: Logout successful');
  });

  test('purchase flow with multiple products @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(testData.users.validUser.username, testData.users.validUser.password);

    await cartPage.clearCart();
    console.log('✅ Cart cleared — fresh start');

    await homePage.selectCategory('monitors');
    await productPage.selectProduct(testData.products.monitors.appleMonitor);
    await productPage.addToCart();

    await homePage.goto();
    await homePage.selectCategory('phones');
    await productPage.selectProduct(testData.products.phones.samsungGalaxy);
    await productPage.addToCart();

    await cartPage.goto(true);
    const itemCount = await cartPage.getCartItemCount();
    console.log(`Cart item count: ${itemCount}`);
    expect(itemCount).toBeGreaterThanOrEqual(2);

    await cartPage.placeOrder();
    await checkoutPage.fillForm(testData.checkout.valid);
    await checkoutPage.completePurchase();

    await expect(checkoutPage.getSuccessHeading()).toBeVisible();
    console.log('✅ Multi-product purchase successful');
  });
});
