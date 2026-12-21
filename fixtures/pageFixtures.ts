import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { DropdownPage } from '../pages/DropdownPage';
import { MultiSelectPage } from '../pages/MultiSelectPage';
import { StatusCodesPage } from '../pages/StatusCodesPage';
import { UploadPage } from '../pages/UploadPage';
 
type Pages = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  multiSelectPage: MultiSelectPage;
  statusCodesPage: StatusCodesPage;
  uploadPage: UploadPage;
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
});
 
export { expect }