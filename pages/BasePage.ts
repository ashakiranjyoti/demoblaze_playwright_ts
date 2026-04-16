import { Page } from '@playwright/test';

/**
 * JS vs TS difference:
 *
 * JS:  constructor(page) { this.page = page; }
 * TS:  protected page: Page;  ← declare property type first
 *      constructor(page: Page) { this.page = page; }
 *
 * 'protected' means: only this class and its child classes can access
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
