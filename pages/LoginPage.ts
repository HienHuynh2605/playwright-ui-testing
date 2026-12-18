import { Page, Locator, expect } from '@playwright/test';
 
export class LoginPage {
  readonly page: Page;
  readonly usernameTextbox: Locator;
  readonly passwordTextbox: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.usernameTextbox = page.getByLabel('Username');
    this.passwordTextbox = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.flashMessage = page.locator('#flash');
  }
 
  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
    await expect(this.page).toHaveTitle('The Internet');
  }
 
  async login(username: string, password: string) {
    await this.usernameTextbox.fill(username);
    await this.passwordTextbox.fill(password);
    await this.loginButton.click();
  }
};