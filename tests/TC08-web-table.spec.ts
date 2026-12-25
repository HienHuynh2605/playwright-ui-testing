import { test, expect } from '../fixtures/pageFixtures';

test('TC08: Web Table - Validate largest due person from a table', async ({ webTablePage }) => {
  //step1: Navigate to https://the-internet.herokuapp.com/tables
  await test.step('1. Open the tables page', async () => {
    await webTablePage.goto();
  });

  //step2: Verify table 1 is visible
  await test.step('2. Focus on #table1', async () => {
    await expect(webTablePage.table1).toBeVisible();
  });

  //step3: Get first name, last name and due amount of all rows in table 1
  const rows = await test.step('3. Extract all rows (firstName, lastName, due amount)', async () => {
    const tableRows = await webTablePage.getTable1Rows();
    expect(tableRows.length).toBeGreaterThan(0);
    return tableRows;
  });

  //step4: Find the person with the largest due amount
  const largest = await test.step('4. Find the person with the largest due amount', async () => {
    return rows.reduce((max, row) => (row.due > max.due ? row : max));
  });

  //step5: Verify last name and first name of that person match the row shown on the page
  await test.step("5. Verify the person's full name matches the value shown on the page", async () => {
    const row = webTablePage.table1Rows.filter({
      has: webTablePage.page.getByRole('cell', { name: `$${largest.due.toFixed(2)}`, exact: true }),
    });
    await expect(row).toHaveCount(1);
    await expect(row.locator('td').nth(0)).toHaveText(largest.lastName);
    await expect(row.locator('td').nth(1)).toHaveText(largest.firstName);
  });
});
