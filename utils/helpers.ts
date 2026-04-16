import { Page } from '@playwright/test';

/**
 * JS mein: @param {import('@playwright/test').Page} page
 * TS mein: seedha import karo aur type use karo — cleaner!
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
 * Generic function with type parameter — TS ka powerful feature
 * JS mein ye possible nahi tha with full type safety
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
