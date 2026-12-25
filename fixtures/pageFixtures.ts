import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { DropdownPage } from '../pages/DropdownPage';
import { MultiSelectPage } from '../pages/MultiSelectPage';
import { StatusCodesPage } from '../pages/StatusCodesPage';
import { UploadPage } from '../pages/UploadPage';
import { WebTablePage } from '../pages/WebTablePage';
import { DragDropPage } from '../pages/DragDropPage';
import { HorizontalSliderPage } from '../pages/HorizontalSliderPage';
import { ContextMenuPage } from '../pages/ContextMenuPage';
import { DownloadPage } from '../pages/DownloadPage';
 
type Pages = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  multiSelectPage: MultiSelectPage;
  statusCodesPage: StatusCodesPage;
  uploadPage: UploadPage;
  webTablePage: WebTablePage;
  dragDropPage: DragDropPage;
  horizontalSliderPage: HorizontalSliderPage;
  contextMenuPage: ContextMenuPage;
  downloadPage: DownloadPage;
};
 
// Fixtures only create Page Objects - no locators here
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  checkboxesPage: async ({ page }, use) => {
    await use(new CheckboxesPage(page));
  },
  dropdownPage: async ({ page }, use) => {
  await use(new DropdownPage(page));
  },
  multiSelectPage: async ({ page }, use) => {
  await use(new MultiSelectPage(page));
  },
  statusCodesPage: async ({ page }, use) => {
  await use(new StatusCodesPage(page));
  },
  uploadPage: async ({ page }, use) => {
  await use(new UploadPage(page));
  },
  webTablePage: async ({ page }, use) => {
  await use(new WebTablePage(page));
  },
  dragDropPage: async ({ page }, use) => {
  await use(new DragDropPage(page));
  },
  horizontalSliderPage: async ({ page }, use) => {
  await use(new HorizontalSliderPage(page));
  },
  contextMenuPage: async ({ page }, use) => {
  await use(new ContextMenuPage(page));
  },
  downloadPage: async ({ page }, use) => {
  await use(new DownloadPage(page));
  },
});
 
export { expect }