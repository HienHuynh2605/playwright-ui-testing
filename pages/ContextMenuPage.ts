import { Page, Locator } from '@playwright/test';

export class ContextMenuPage {
  readonly page: Page;
  readonly hotSpot: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hotSpot = page.locator('#hot-spot');
  }

  async goto() {
    await this.page.goto('/context_menu');
  }
}
