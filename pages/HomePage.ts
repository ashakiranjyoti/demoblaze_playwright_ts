import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

// TS ka powerful feature: Custom Type
// Sirf ye 3 values allowed hain — kuch aur doge toh compile error aayega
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
   * JS mein:  async selectCategory(category) { ... }
   * TS mein:  async selectCategory(category: Category) { ... }
   *
   * Ab agar tum 'tablet' pass karo → TypeScript error dega compile time pe!
   * JS mein runtime pe pata chalta — TS mein code likhte waqt hi pata chal jaata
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
