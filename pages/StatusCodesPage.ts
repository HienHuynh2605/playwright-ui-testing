import { Page, Locator } from '@playwright/test';

export class StatusCodesPage {
  readonly page: Page;
  readonly hereLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hereLink = page.getByRole('link', { name: 'here', exact: true });
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/status_codes');
  }

  statusCodeLink(code: string): Locator {
    return this.page.getByRole('link', { name: code, exact: true });
  }

  statusMessage(code: string): Locator {
    return this.page.getByText(`This page returned a ${code} status code`);
  }
}

