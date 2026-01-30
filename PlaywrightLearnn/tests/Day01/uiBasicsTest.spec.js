const {test,expect} = require('@playwright/test');
const { log } = require('console');

/* test('firstPlaywright test',function(){
     
}) */

/* test('Browser PlayWright Context',async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com");
    console.log(await page.title());

}) */
 
test('page PlayWright Context',async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log(await page.title());

    //By using all these methods we can validate the title

   /*  expect(await page.title()).toBe("OrangeHRM"); // assertion to check title
    expect(await page.title()).toEqual("OrangeHRM"); // assertion to check title
    expect(await page.title()).toContain("Orange");
    await expect(page).toHaveTitle("OrangeHRM"); */

    await page.locator("input[placeholder='Username']").fill("Adm");
    await page.locator("input[placeholder='Password']").fill("admin123");
    await page.locator("button[type='submit']").click();
    const errorMessage = await page.locator(".oxd-text.oxd-text--p.oxd-alert-content-text").textContent();
    console.log(errorMessage);
    
    
})