import { Page, Locator } from '@playwright/test';

export type DuePerson = {
  firstName: string;
  lastName: string;
  due: number;
};

export class WebTablePage {
  readonly page: Page;
  readonly table1: Locator;
  readonly table1Headers: Locator;
  readonly table1Rows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.table1 = page.locator('#table1');
    this.table1Headers = this.table1.locator('thead th');
    this.table1Rows = this.table1.locator('tbody tr');
  }

  async goto() {
    await this.page.goto('/tables');
  }

  // Extract firstName, lastName, due from every row of #table1 (columns: Last Name | First Name | Email | Due | ...)
  async getTable1Rows(): Promise<DuePerson[]> {
    return this.table1Rows.evaluateAll(rows =>
      rows.map(row => {
        const cells = [...row.querySelectorAll('td')].map(td => td.textContent!.trim());
        return { lastName: cells[0], firstName: cells[1], due: parseFloat(cells[3].replace(/[$,]/g, '')) };
      }),
    );
  }
}
