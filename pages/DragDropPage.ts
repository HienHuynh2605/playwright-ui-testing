import { Page, Locator } from '@playwright/test';
 
export class DragDropPage {
  readonly page: Page;
  readonly columnA: Locator;
  readonly columnB: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.columnA = page.locator('#column-a');
    this.columnB = page.locator('#column-b');
  }
 
  async goto() {
    await this.page.goto('/drag_and_drop');
  }
}
