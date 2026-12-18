import { Page, Locator } from '@playwright/test';

export class UploadPage {
  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedFiles: Locator;

  constructor(readonly page: Page) {
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.locator('#file-submit');
    this.uploadedFiles = page.locator('#uploaded-files');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/upload');
  }

  async upload(fileName: string) {
    await this.fileInput.setInputFiles({ name: fileName, mimeType: 'text/plain', buffer: Buffer.from('hello') });
    await this.uploadButton.click();
  }
}