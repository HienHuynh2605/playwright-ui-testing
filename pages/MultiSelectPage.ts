import { Page, Locator } from '@playwright/test';

export class MultiSelectPage {
  readonly fruitsDropdown: Locator;

  constructor(readonly page: Page) {
    this.fruitsDropdown = page.locator('#fruits');
  }

  async goto() {
    await this.page.setContent(`
      <select id="fruits" multiple>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
      </select>
    `);
  }
}