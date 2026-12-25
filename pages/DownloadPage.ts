import { Download, Locator, Page } from '@playwright/test';

export class DownloadPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/download');
  }

  fileLink(fileName: string): Locator {
    return this.page.getByRole('link', { name: fileName, exact: true });
  }

  async downloadFile(fileName: string, savePath: string): Promise<Download> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.fileLink(fileName).click();
    const download = await downloadPromise;
    await download.saveAs(savePath);
    return download;
  }
}
