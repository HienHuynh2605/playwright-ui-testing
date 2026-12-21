import { test, expect } from '../fixtures/pageFixtures';
 
//TC01: Form Authentication - Login successful with valid credentials
test('login pass', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
});
 
//TC02: Form Authentication - Login fail with invalid credentials
test('login fail', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('tom', 'SuperSecretPassword!');
  await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
});
 
//TC03: Checkboxes - Check to a box
test('check to a box', async ({ checkboxesPage }) => {
  await checkboxesPage.goto();

  await checkboxesPage.checkbox1.check();
  await expect(checkboxesPage.checkbox1).toBeChecked();

  await checkboxesPage.checkbox2.check();
  await expect(checkboxesPage.checkbox2).toBeChecked();
});

//TC04: Dropdown - Select single option
test('select single option', async ({ dropdownPage }) => {
  await dropdownPage.goto();

  await dropdownPage.dropdown.selectOption({ label: 'Option 1' });
  await expect(dropdownPage.selectedOption).toHaveText('Option 1');
}); 

//TC05: Dropdown - Select multiple options
test('select multiple options', async ({ multiSelectPage }) => {
  await multiSelectPage.goto();
  await multiSelectPage.fruitsDropdown.selectOption(['apple', 'banana']);
  await expect(multiSelectPage.fruitsDropdown).toHaveValues(['apple', 'banana']);
});

//TC06: Hyperlink - Status codes navigation
test('status codes navigation', async ({ statusCodesPage, page }) => {
  await statusCodesPage.goto();

  for (const code of ['200', '301', '404', '500']) {
    await statusCodesPage.statusCodeLink(code).click();
    await expect(page).toHaveURL(new RegExp(`/status_codes/${code}$`));
    await expect(statusCodesPage.statusMessage(code)).toBeVisible();

    await statusCodesPage.hereLink.click();
    await expect(page).toHaveURL(/\/status_codes$/);
  }
});

//TC07: Upload a file
test('upload a file', async ({ uploadPage }) => {
  await uploadPage.goto();
  await uploadPage.upload('bb.txt');
  await expect(uploadPage.uploadedFiles).toHaveText('bb.txt');
});


