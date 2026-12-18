import { Page, Locator } from '@playwright/test';
 
export class DropdownPage {
  readonly page: Page;
  readonly checkbox1: Locator;
  readonly checkbox2: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/dropdown');
  }
}