import { test, expect } from '@playwright/test';
import { log } from 'node:console';
test('Dropdown assignment practice', async ({ page }) => {

  // 1. Navigate to the page
  await page.goto('https://leafground.com/select.xhtml');

  // 2. Select your favorite UI automation tool
  await page.selectOption(`//select[@class='ui-selectonemenu']`, { label: 'Playwright' });

  // 3. Get the count and print all values
  const dropDownValues = page.locator(`(//select[@class='ui-selectonemenu']/option)`);// this line is targeting all the dropdown values
  const dropDownCount = await dropDownValues.count();
  console.log("Dropdown count is ", dropDownCount);

  for (let i = 1; i <= dropDownCount; i++) {

    console.log(await page.locator(`(//select[@class='ui-selectonemenu']/option)[${i}]`).innerText())


  }
  console.log("********************");

  // 4. Choose your preferred Country
  await page.locator(`//div[contains(@class,'ui-selectonemenu')]//label[contains(text(),'Select Country')]`).click()
  await page.locator(`//li[text()="India"]`).click()

  // 5. Confirm Cities belongs to Country is loaded
  await page.waitForTimeout(3000)
  await page.locator(`//label[contains(@id,'city_label') and contains(text(),'Select City')]`).click()
  await page.locator(`//li[text()="Bengaluru"]`).click()
  const dropDownCityValues = page.locator(`(//ul[@class="ui-selectonemenu-items ui-selectonemenu-list ui-widget-content ui-widget ui-corner-all ui-helper-reset"])[2]//li`)
  const dropDownCityCount = await dropDownCityValues.count();

  for (let i = 1; i <= dropDownCityCount; i++) {

    console.log(await page.locator(`(//ul[@class="ui-selectonemenu-items ui-selectonemenu-list ui-widget-content ui-widget ui-corner-all ui-helper-reset"])[2]//li[${i}]`).innerText())

  }
  console.log("********************");

  // 6. Choose any three courses from the dropdown (multi-select)
  await page.locator(`//span[@class='ui-button-text']`).click()
  await page.locator(`//li[text()='AWS']`).click()
  await page.locator(`//li[text()='Playwright']`).click()
  await page.locator(`//li[text()='Appium']`).click()

  // 7. Choose a language and print all values
  await page.locator(`//label[contains(@class,'ui-selectonemenu-label') and contains(text(),'Select Language')]`).click()
  await page.locator(`//li[text()="Kannada"]`).click()
  const dropDownLanguageValues = await page.locator(`(//ul[@class='ui-selectonemenu-items ui-selectonemenu-list ui-widget-content ui-widget ui-corner-all ui-helper-reset'])[2]//li`)
  const dropDownLanguageCount = await dropDownLanguageValues.count();

  for (let i = 1; i <= dropDownLanguageCount; i++) {

    console.log(await page.locator(`(//ul[@class='ui-selectonemenu-items ui-selectonemenu-list ui-widget-content ui-widget ui-corner-all ui-helper-reset'])[2]//li[${i}]`).innerText())

  }

  // 8. Select 'Two' irrespective of the language chosen
  await page.locator(`//label[@id='j_idt87:value_label']`).click()
  await page.locator(`//li[@id='j_idt87:value_1']`).click()
});

