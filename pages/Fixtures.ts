import { test as base, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { CheckboxesPage } from './CheckboxesPage';
import { DropdownPage } from './DropdownPage';
import { MultiSelectPage } from './MultiSelectPage';
import { StatusCodesPage } from './StatusCodesPage';
import { UploadPage } from './UploadPage';
 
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