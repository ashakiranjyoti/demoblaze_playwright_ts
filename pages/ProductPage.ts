import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly addToCartButton: Locator;
  readonly productTitle: Locator;
  readonly productPrice: Locator;

  constructor(page: Page) {
    super(page);

    this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
    this.productTitle = page.locator('.name');
    this.productPrice = page.locator('.price-container');
  }

  async selectProduct(productName: string): Promise<void> {
    const productLink = this.page.getByRole('link', { name: productName }).first();
    await productLink.waitFor({ state: 'visible', timeout: 15000 });
    await productLink.click();
    await this.addToCartButton.waitFor({ state: 'visible', timeout: 15000 });
  }

  async addToCart(): Promise<void> {
    const networkPromise = this.page
      .waitForResponse(
        res => res.url().includes('addtocart') && res.status() === 200,
        { timeout: 10000 }
      )
      .catch(() => null);

    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 10000 });

    await this.addToCartButton.click();

    try {
      const dialog = await dialogPromise;
      await dialog.accept();
    } catch {
      // Dialog didn't appear — that's okay
    }

    await networkPromise;
    await this.page.waitForTimeout(500);
  }

  async getProductName(): Promise<string> {
    return (await this.productTitle.textContent()) ?? '';
  }

  async getProductPrice(): Promise<string> {
    return (await this.productPrice.textContent()) ?? '';
  }
}
