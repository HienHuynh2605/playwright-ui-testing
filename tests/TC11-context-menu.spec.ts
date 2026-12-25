import { test, expect } from '../fixtures/pageFixtures';

test('TC11: Right click - Context menu', async ({ contextMenuPage }) => {
  //step1: Navigate to https://the-internet.herokuapp.com/context_menu
  await test.step('1. Open the context menu page', async () => {
    await contextMenuPage.goto();
  });

  //step2: Right click on the hot spot box
  const { dialog, rightClick } = await test.step('2. Right click on #hot-spot', async () => {
    const dialogPromise = contextMenuPage.page.waitForEvent('dialog');
    const rightClick = contextMenuPage.hotSpot.click({ button: 'right' }); // resolves only after the alert is closed
    return { dialog: await dialogPromise, rightClick };
  });

  //step3: Verify alert appears with message "You selected a context menu"
  await test.step('3. Verify alert message "You selected a context menu"', async () => {
    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toBe('You selected a context menu');
  });

  //step4: Dismiss the alert
  await test.step('4. Dismiss the alert', async () => {
    await dialog.dismiss();
    await rightClick;
  });
});
