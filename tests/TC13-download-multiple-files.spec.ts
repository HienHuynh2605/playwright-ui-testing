import fs from 'fs';
import path from 'path';
import { test, expect } from '../fixtures/pageFixtures';

const fileNames = ['doc.txt', 'bb.txt'];

// Upload the files 
test.beforeEach(async ({ uploadPage }) => {
  for (const fileName of fileNames) {
    await uploadPage.goto();
    await uploadPage.upload(path.join(__dirname, '../data', fileName));
    await expect(uploadPage.uploadedFiles).toHaveText(fileName);
  }
});

test('TC13: Download multiple files', async ({ downloadPage }) => {
  //step1: Navigate to https://the-internet.herokuapp.com/download
  await test.step('1. Open the download page', async () => {
    await downloadPage.goto();
  });

  //step2: Download doc.txt and bb.txt, verify each file is saved in the download folder
  for (const [index, fileName] of fileNames.entries()) {
    const savePath = path.join('download', fileName);

    await test.step(`2.${index + 1}. Download "${fileName}" and verify it is saved on local disk`, async () => {
      const download = await downloadPage.downloadFile(fileName, savePath);
      expect(download.suggestedFilename()).toBe(fileName);
      expect(fs.existsSync(savePath), `${savePath} should exist`).toBe(true);
    });
  }
});
