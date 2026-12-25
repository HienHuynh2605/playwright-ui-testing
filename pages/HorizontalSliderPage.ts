import { Page, Locator, expect } from '@playwright/test';
 
export class HorizontalSliderPage {
  readonly page: Page;
  readonly slider: Locator;
  readonly rangeValue: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.slider = page.locator('input[type="range"]');
    this.rangeValue = page.locator('#range');
  }
 
  async goto() {
    await this.page.goto('/horizontal_slider');
  }
 
  // Current value shown in #range
  async getValue(): Promise<number> {
    return parseFloat((await this.rangeValue.innerText()).trim());
  }
 
  // Press ArrowRight one step at a time until #range shows the target value
  async moveRightTo(target: number, maxPresses = 20) {
    await this.slider.focus();
    let current = await this.getValue();
    for (let i = 0; i < maxPresses && current < target; i++) {
      await this.slider.press('ArrowRight');
      await expect(this.rangeValue).not.toHaveText(String(current));
      current = await this.getValue();
    }
  }
}
