import { expect, test } from "@playwright/test"

test('Salesforce Application', async ({ page }) => {


    await page.goto("https://login.salesforce.com/");  

    await page.locator('//input[@id = "username"]').fill("dilipkumar.rajendran@testleaf.com");  

    await page.locator('//input[@id = "password"]').fill("TestLeaf@2025"); 

    await page.locator('//input[@id = "Login"]').click();  

    await page.locator('//button[@class= "slds-button slds-context-bar__button slds-icon-waffle_container slds-show"] / div').click(); 

    await page.getByRole('button', { name: 'View All Applications' }).click(); 



    await page.locator('one-app-launcher-app-tile[data-name="Sales"]').click();



    await page.getByRole('link', { name: 'Leads' }).click();



    await page.getByRole('button', { name: 'New' }).click();

    await expect(page.getByRole('heading', { name: /New Lead/i })).toBeVisible();


    await page.locator('button[aria-label="Salutation"]').click();

    await page.getByRole('option', { name: 'Mrs.' }).click();

    await page.locator('input[name="lastName"]').fill('Hemalatha');

    await page.locator(('input[name="Company"]')).fill('SCB');

    await page.locator('button[name="SaveEdit"]').click();

    await page.locator('button[name="Edit"]').click();

    await page.locator(('input[name="Company"]')).fill('Test');

    await page.locator('button[name="SaveEdit"]').click();
    await page.waitForTimeout(8000);



}
)
