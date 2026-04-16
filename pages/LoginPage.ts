import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * JS vs TS key differences yahan:
 *
 * 1. Properties explicitly declare karne padte hain:
 *    JS:  constructor mein directly this.loginNavLink = ...
 *    TS:  pehle declare karo: loginNavLink: Locator;
 *         phir assign karo constructor mein
 *
 * 2. Locator type import karo @playwright/test se
 *
 * 3. Method return types explicit hote hain:
 *    JS:  async login(username, password) { ... }
 *    TS:  async login(username: string, password: string): Promise<void> { ... }
 */
export class LoginPage extends BasePage {
  // Property declarations — TS mein zaroori hai
  readonly loginNavLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly welcomeMessage: Locator;
  readonly loginModal: Locator;

  constructor(page: Page) {
    super(page);

    this.loginNavLink = page.getByRole('link', { name: 'Log in' });
    this.usernameInput = page.locator('#loginusername');
    this.passwordInput = page.locator('#loginpassword');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.logoutLink = page.getByRole('link', { name: 'Log out' });
    this.welcomeMessage = page.locator('#nameofuser');
    this.loginModal = page.locator('#logInModal');
  }

  async login(username: string, password: string): Promise<void> {
    await this.loginNavLink.click({ force: true });
    await this.usernameInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.page.waitForTimeout(400);

    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click({ force: true });

    try {
      await this.welcomeMessage.waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      console.log('⚠️ Login attempt 1 failed, retrying...');

      await this.page.evaluate(() => {
        document.querySelectorAll('.modal, .modal-backdrop').forEach(e => e.remove());
        document.body.classList.remove('modal-open');
      });

      await this.page.goto('/', { waitUntil: 'domcontentloaded' });
      await this.page.waitForTimeout(2000);

      await this.loginNavLink.click({ force: true });
      await this.usernameInput.waitFor({ state: 'visible', timeout: 10000 });
      await this.page.waitForTimeout(400);
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click({ force: true });

      await this.welcomeMessage.waitFor({ state: 'visible', timeout: 20000 });
      console.log('✅ Login succeeded on retry');
    }
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.welcomeMessage.isVisible();
  }

  async logout(): Promise<void> {
    await this.page.evaluate(() => {
      document.querySelectorAll('.modal, .modal-backdrop').forEach(el => el.remove());
      document.body.classList.remove('modal-open');
    });
    await this.logoutLink.waitFor({ state: 'visible' });
    await this.logoutLink.click();
    await this.loginNavLink.waitFor({ state: 'visible', timeout: 10000 });
  }

  async getWelcomeText(): Promise<string> {
    // JS mein: return await this.welcomeMessage.textContent() ?? '';
    // TS mein: same but TypeScript null check enforce karta hai
    return (await this.welcomeMessage.textContent()) ?? '';
  }
}
