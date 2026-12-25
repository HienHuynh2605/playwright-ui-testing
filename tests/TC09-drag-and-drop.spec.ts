import { test, expect } from '../fixtures/pageFixtures';

test('TC09: Drag & Drop columns', async ({ dragDropPage }) => {
  //step1: Navigate to https://the-internet.herokuapp.com/drag_and_drop
  await test.step('1. Open the drag and drop page', async () => {
    await dragDropPage.goto();
  });

  //step2: Drag column A and drop it onto column B
  await test.step('2. Drag #column-a onto #column-b', async () => {
    await dragDropPage.columnA.dragTo(dragDropPage.columnB);
  });

  //step3: Verify the first column now shows text "B"
  await test.step('3. Verify #column-a now shows text "B"', async () => {
    await expect(dragDropPage.columnA).toHaveText('B');
  });
});
