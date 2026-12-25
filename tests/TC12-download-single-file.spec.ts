import fs from 'fs';
import path from 'path';
import { test, expect } from '../fixtures/pageFixtures';

const fileName = 'cover.jpg';
const savePath = path.join('download', fileName);

// Upload the file first so it is listed on the download page (the site clears uploads periodically)
test.beforeEach(async ({ uploadPage }) => {
  await uploadPage.goto();
  await uploadPage.upload(path.join(__dirname, '../data', fileName));
  await expect(uploadPage.uploadedFiles).toHaveText(fileName);
});

test('TC12: Download a single file', async ({ downloadPage }) => {
  //step1: Navigate to https://the-internet.herokuapp.com/download
  await test.step('1. Open the download page', async () => {
    await downloadPage.goto();
  });

  //step2: Download cover.jpg to the download folder
  await test.step(`2. Download "${fileName}" to the download folder`, async () => {
    const download = await downloadPage.downloadFile(fileName, savePath);
    expect(download.suggestedFilename()).toBe(fileName);
  });

  //step3: Verify cover.jpg is saved in the download folder and is not empty
  await test.step(`3. Verify "${fileName}" is saved on local disk`, async () => {
    expect(fs.existsSync(savePath)).toBe(true);
    expect(fs.statSync(savePath).size).toBeGreaterThan(0);
  });
});
