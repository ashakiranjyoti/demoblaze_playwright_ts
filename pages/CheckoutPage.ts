import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { CheckoutData } from '../utils/testData';

export class CheckoutPage extends BasePage {
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseButton: Locator;
  readonly successHeading: Locator;
  readonly confirmationDetails: Locator;
  readonly okButton: Locator;

  constructor(page: Page) {
    super(page);

    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
    this.successHeading = page.getByRole('heading', {
      name: 'Thank you for your purchase!',
    });
    this.confirmationDetails = page.locator('.lead.text-muted');
    this.okButton = page.getByRole('button', { name: 'OK' });
  }

  /**
   * JS mein: fillForm(data) — koi type nahi
   * TS mein: fillForm(data: CheckoutData) — exact shape enforce hoti hai
   * Agar tum 'card' field miss karo → TypeScript error dega
   */
  async fillForm(data: CheckoutData): Promise<void> {
    await this.nameInput.waitFor({ state: 'visible', timeout: 10000 });

    await this.nameInput.fill(data.name);
    await this.countryInput.fill(data.country);
    await this.cityInput.fill(data.city);
    await this.cardInput.fill(data.card);
    await this.monthInput.fill(data.month);
    await this.yearInput.fill(data.year);
  }

  async completePurchase(): Promise<void> {
    await this.purchaseButton.click();
    await this.successHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  getSuccessHeading(): Locator {
    return this.successHeading;
  }

  async getConfirmationText(): Promise<string> {
    return (await this.confirmationDetails.textContent()) ?? '';
  }

  async clickOk(): Promise<void> {
    await this.okButton.waitFor({ state: 'visible' });
    await this.okButton.click();
    await this.page.waitForTimeout(1500);
  }
}
