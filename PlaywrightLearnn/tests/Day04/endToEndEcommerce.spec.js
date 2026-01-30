import{test,expect} from '@playwright/test';
import { log } from 'console';

/* test.use({
    // viewport : {width:1920, height:1080}
    viewport: null,
})  */

    //maximizing the whole page
    test.use({
    viewport: null,
    launchOptions: {
        args: ['--start-maximized']
    }
})

test.only('End to End Test Ecommerce - Client Login',async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/",{
        waitUntil :'domcontentloaded', 
        timeout : 15000,
    })
    const email = 'abhijithsuresh922@gmail.com';
    const password = 'Xtreme@123';
    const productName = 'ZARA COAT 3';

    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill(password)
    await page.locator("#login").click();

    //const products = await page.waitForSelector('.card-body',{timeout:10000});
    //While using the above code We cannot use this to find the count on below.

    const products = page.locator('.card-body')
    //await expect(products).toHaveCount(3);   //while using this the exact count should be used
    await products.first().waitFor(); //Ensure atleast one is loaded.

    const count = await products.count();
    expect(count).toBeGreaterThan(0);

    const titlesAll = await page.locator('.card-body b').allTextContents();
    console.log(titlesAll);

    for (let i = 0; i < count; i++) {

        const productTitle = await products.nth(i).locator("b").textContent();

        if ( productTitle?.trim() === productName?.trim()) {
            await products.nth(i).locator("text= Add To Cart").click();
            console.log("Clicked on Addtocart");
            break;
        }   
    }
    await page.locator("button[routerlink*='cart']").click();
    //There is a wait need to locate the cart product so we locate the general list locator using the root div
    //Since it collects several elemets we need to use "first()" to ensure atleast one element loaded to page
    // We need this wait because ".isVisible()" used on next line is not based on Autowaiting support by Playwright.

    await page.locator("div li ").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    console.log("productVisible");
    expect(bool).toBeTruthy();

    await page.locator("button:has-text('Checkout')").click();
    console.log("clickedCheckout");

    const cvv = page.locator('div.field.small > input.input.txt');
    await cvv.nth(0).fill("356");

    await page.locator('div.title:has-text("Name on Card") + input.input.txt').fill("Abhijith S");
/*     await page.locator('input.input.txt[name="coupon"]').fill('rahulshettyacademy');
    await page.locator("[type*='submit']").click();  */   

    //press sequentially
    const countryInput = page.locator("[placeholder*='Select Country']");
    await countryInput.pressSequentially('India', { delay: 300 });

    // 2. Wait for the dropdown list to appear
    const dropdownItem = page.locator("button.ta-item:has-text('India')");
    await dropdownItem.last().waitFor({ state: 'visible' });

    // 3. Click on the first visible "India" option
    await dropdownItem.last().click();

    await page.pause();
    
})