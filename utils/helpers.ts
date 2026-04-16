import { Page } from '@playwright/test';

/**
 * In JS: @param {import('@playwright/test').Page} page
 * In TS: import directly and use the type — cleaner!
 */

export async function waitForNetworkIdle(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
}

export async function dismissModal(page: Page): Promise<void> {
  await page.evaluate(() => {
    document.querySelectorAll('.modal, .modal-backdrop').forEach(el => el.remove());
    (document.body as HTMLElement).classList.remove('modal-open');
    (document.body as HTMLElement).style.overflow = '';
    (document.body as HTMLElement).style.paddingRight = '';
  });
}

/**
 * Generic function with type parameter — TS powerful feature
 * This wasn't possible in JS with full type safety
 */
export async function retryAction(
  action: () => Promise<void>,
  maxRetries: number = 3
): Promise<void> {
  let lastError: Error | unknown;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await action();
      return;
    } catch (error) {
      lastError = error;
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
