/* const {test,expect} = require('@playwright/test')
const { TIMEOUT } = require('dns')

test.only('RadioButton',async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/",
    {
        waitUntil : 'domcontentloaded',
        timeout : 15000,
    })
    const male = await page.locator("#male");
    const female = await page.locator("#female")
    //male.check();

    male.first().click();

    //await expect.soft(male).toBeChecked();
    //await expect.soft(female).not.toBeChecked();
    await male.isChecked();
    console.log("Male Checked");
    // console.log("Female Checked", await female.isChecked());
    
    expect.soft(await male.isChecked()).toBeTruthy();
    expect.soft(await female.isChecked()).toBeFalsy();
    // await page.waitForTimeout(3000);

   
    await page.pause();
    
}) */



  const { test, expect } = require('@playwright/test');

test('RadioButton', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/", {
    waitUntil: 'domcontentloaded',
    timeout: 15000,
  });

  const male = page.locator("#male");
  const female = page.locator("#female");

  // Better ways to check the radio button:
  // Option 1 (recommended):
  await male.check();
  
  // Option 2:
  // await male.click({ force: true });
  
  // Option 3:
  // await male.evaluate(el => el.checked = true);

  // Wait for the state to update
  await expect(male).toBeChecked();
 
  // Verify states based on Boolean Value
  console.log("Male checked:", await male.isChecked()); // Should be true
  console.log("Female checked:", await female.isChecked()); // Should be false

  // Soft assertions
  await expect.soft(male).toBeChecked();
  await expect.soft(female).not.toBeChecked();

  //await page.pause();
});