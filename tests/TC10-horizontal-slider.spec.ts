import { test, expect } from '../fixtures/pageFixtures';

test('TC10: Horizontal Slider - Set value to 3.5', async ({ horizontalSliderPage }) => {
  //step1: Navigate to https://the-internet.herokuapp.com/horizontal_slider
  await test.step('1. Open the horizontal slider page', async () => {
    await horizontalSliderPage.goto();
  });

  //step2: Read the current slider value and verify it is less than 3.5
  await test.step('2. Read current slider value from #range', async () => {
    const initialValue = await horizontalSliderPage.getValue();
    expect(initialValue).toBeLessThan(3.5);
  });

  //step3: Press ArrowRight repeatedly until the value reaches 3.5
  await test.step('3. Press ArrowRight repeatedly until value reaches 3.5', async () => {
    await horizontalSliderPage.moveRightTo(3.5);
  });

  //step4: Verify the slider value is 3.5
  await test.step('4. Verify slider value equals 3.5', async () => {
    await expect(horizontalSliderPage.rangeValue).toHaveText('3.5');
    await expect(horizontalSliderPage.slider).toHaveValue('3.5');
  });
});
