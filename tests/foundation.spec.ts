import { test, expect } from '../fixtures/pageFixtures';
 
test('TC01:Form Authentication - Login successful with valid credentials', async ({ loginPage }) => {
  //step1: Open browser (Playwright opens it automatically)
  //step2: Navigate to https://the-internet.herokuapp.com/login
  await loginPage.goto();
  //step3: Fill in username with tomsmith
  await loginPage.usernameTextbox.fill('tomsmith');
  //step4: Fill in password with SuperSecretPassword!
  await loginPage.passwordTextbox.fill('SuperSecretPassword!');
  //step5: Click on Login button
  await loginPage.loginButton.click();
  //step6: Verify home page appears with message "You logged into a secure area!"
  await expect(loginPage.page).toHaveURL(/\/secure/);
  await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
});
 
test('TC02:Form Authentication - Login fail with invalid credentials', async ({ loginPage }) => {
  //step1: Open browser (Playwright opens it automatically)
  //step2: Navigate to https://the-internet.herokuapp.com/login
  await loginPage.goto();
  //step3: Fill in username with tom
  await loginPage.usernameTextbox.fill('tom');
  //step4: Fill in password with SuperSecretPassword!
  await loginPage.passwordTextbox.fill('SuperSecretPassword!');
  //step5: Click on Login button
  await loginPage.loginButton.click();
  //step6: Verify user stays on login page with message "Your username is invalid!"
  await expect(loginPage.page).toHaveURL(/\/login/);
  await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
});

test('TC03:Checkboxes - Check to a box', async ({ checkboxesPage }) => {
  //step1: Open browser (Playwright opens it automatically)
  //step2: Navigate to https://the-internet.herokuapp.com/checkboxes
  await checkboxesPage.goto();
  //step3: Check checkbox 1
  await checkboxesPage.checkbox1.check();
  //step4: Verify checkbox 1 is checked
  await expect(checkboxesPage.checkbox1).toBeChecked();
  //step5: Check checkbox 2
  await checkboxesPage.checkbox2.check();
  //step6: Verify checkbox 2 is checked
  await expect(checkboxesPage.checkbox2).toBeChecked();
});

test('TC04:Dropdown - Select single option', async ({ dropdownPage }) => {
  //step1: Open browser (Playwright opens it automatically)
  //step2: Navigate to https://the-internet.herokuapp.com/dropdown
  await dropdownPage.goto();
  //step3: Select "Option 1" in the dropdown
  await dropdownPage.dropdown.selectOption({ label: 'Option 1' });
  //step4: Verify "Option 1" is selected
  await expect(dropdownPage.selectedOption).toHaveText('Option 1');
});

test('TC05:Dropdown - Select multiple options', async ({ multiSelectPage }) => {
  //step1: Open browser (Playwright opens it automatically)
  //step2: Open the fruits multi-select page
  await multiSelectPage.goto();
  //step3: Select "Apple" and "Banana" in the fruits list
  await multiSelectPage.fruitsDropdown.selectOption(['apple', 'banana']);
  //step4: Verify "Apple" and "Banana" are selected
  await expect(multiSelectPage.fruitsDropdown).toHaveValues(['apple', 'banana']);
});

test('TC06:Hyperlink - Status codes navigation', async ({ statusCodesPage, page }) => {
  //step1: Open browser (Playwright opens it automatically)
  //step2: Navigate to https://the-internet.herokuapp.com/status_codes
  await statusCodesPage.goto();

  //Repeat steps 3-6 for status codes 200, 301, 404, 500
  for (const code of ['200', '301', '404', '500']) {
    //step3: Click on the status code link
    await statusCodesPage.statusCodeLink(code).click();
    //step4: Verify the status code page appears with message "This page returned a <code> status code"
    await expect(page).toHaveURL(new RegExp(`/status_codes/${code}$`));
    await expect(statusCodesPage.statusMessage(code)).toBeVisible();
    //step5: Click on "here" link
    await statusCodesPage.hereLink.click();
    //step6: Verify user is back on the Status Codes page
    await expect(page).toHaveURL(/\/status_codes$/);
  }
});

test('TC07:File Upload - Upload a file', async ({ uploadPage }) => {
  //step1: Open browser (Playwright opens it automatically)
  //step2: Navigate to https://the-internet.herokuapp.com/upload
  await uploadPage.goto();
  //step3: Choose file bb.txt
  await uploadPage.fileInput.setInputFiles({ name: 'bb.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') });
  //step4: Click on Upload button
  await uploadPage.uploadButton.click();
  //step5: Verify uploaded file name bb.txt is shown
  await expect(uploadPage.uploadedFiles).toHaveText('bb.txt');
});
