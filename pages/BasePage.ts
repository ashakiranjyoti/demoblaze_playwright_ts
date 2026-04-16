import { Page } from '@playwright/test';

/**
 * JS vs TS difference:
 *
 * JS:  constructor(page) { this.page = page; }
 * TS:  protected page: Page;  ← property type declare karo
 *      constructor(page: Page) { this.page = page; }
 *
 * 'protected' matlab: sirf is class aur iske child classes access kar sakti hain
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string = '/'): Promise<void> {
    await this.page.goto(path, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `test-results/screenshots/${name}-${Date.now()}.png`,
      fullPage: true,
    });
  }
}
