import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

// TS powerful feature: Custom Type
// Only these 3 values are allowed — anything else will cause a compile error
type Category = 'phones' | 'laptops' | 'monitors';

export class HomePage extends BasePage {
  readonly phonesCategory: Locator;
  readonly laptopsCategory: Locator;
  readonly monitorsCategory: Locator;
  readonly productLinks: Locator;

  constructor(page: Page) {
    super(page);

    this.phonesCategory = page.getByRole('link', { name: 'Phones' });
    this.laptopsCategory = page.getByRole('link', { name: 'Laptops' });
    this.monitorsCategory = page.getByRole('link', { name: 'Monitors' });
    this.productLinks = page.locator('.hrefch');
  }

  async goto(): Promise<void> {
    await super.goto('/');
    await this.phonesCategory.waitFor({ state: 'visible', timeout: 15000 });
  }

  /**
 * In JS:  async selectCategory(category) { ... }
 * In TS:  async selectCategory(category: Category) { ... }
 *
 * Now if you pass 'tablet' → TypeScript will give error at compile time!
 * In JS, you find out at runtime — in TS, you find out while writing the code
 */
  async selectCategory(category: Category): Promise<void> {
    const categoryMap: Record<Category, Locator> = {
      phones: this.phonesCategory,
      laptops: this.laptopsCategory,
      monitors: this.monitorsCategory,
    };

    const locator = categoryMap[category];

    const isVisible = await locator.isVisible().catch(() => false);
    if (!isVisible) {
      await this.goto();
    }

    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.click();

    await this.page
      .waitForResponse(
        response => response.url().includes('bycat') && response.status() === 200,
        { timeout: 15000 }
      )
      .catch(async () => {
        await this.page.waitForTimeout(2000);
      });
  }

  async getVisibleProductNames(): Promise<string[]> {
    await this.productLinks.first().waitFor({ state: 'visible', timeout: 15000 });
    return await this.productLinks.allTextContents();
  }
}
