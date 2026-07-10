import { expect,test } from "@playwright/test";
import { log } from 'node:console';
test ("Checkbox components", async ({ page }) => {
await page.goto("https://leafground.com/checkbox.xhtml");
await page.locator('//span[text()="Basic"]').click();
await page.locator('//span[text()="Ajax"]').click();
const notification = page.locator('.ui-growl-message');
await expect(notification).toBeVisible();
    console.log(await notification.textContent());
await page.waitForTimeout(3000);
await page.locator('//label[text()="Java"]').click();
//await page.locator('Label[text]= "Python"]').click();
//await page.locator('Label[text]= "Javascript"]').click();
//await page.locator('Label[text]= "C-Sharp"]').click();
//await page.locator('Label[text]= "Others"]').click();
await page.locator(`//div[@data-iconstates='["","ui-icon ui-icon-check","ui-icon ui-icon-closethick"]']`).click()
await page.waitForTimeout(3000);
const triState = await page.locator(`//p[normalize-space()='State = 1']`).textContent()
  console.log('Tri-State Value:', triState);
await page.locator(`//div[@class='ui-toggleswitch-slider']`).click()
const toggleMessage = page.locator(`(//span[@class='ui-growl-title'])[1]`);
  await expect(toggleMessage).toBeVisible();
  console.log('Toggle Message:', await toggleMessage.textContent());
  const disabledCheckbox = page.locator(`//div[@class='ui-chkbox-box ui-widget ui-corner-all ui-state-default ui-state-disabled ui-state-disabled']`);
  console.log('Is Disabled Checkbox:', await disabledCheckbox.isDisabled());
await page.locator(`//ul[@data-label='Cities']`).click();
  await page.locator(`//li[@data-item-value='London']`).click();
  await page.locator(`//li[@data-item-value='Paris']`).click();

})