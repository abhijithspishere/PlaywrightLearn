const {test,expect} = require ('@playwright/test');
const { log } = require('console');

/* test.only('Page Playwright Context', async({page})=>{
    await page.goto("https://www.automationexercise.com/");
    console.log(await page.title());

    const firstProduct = page.locator(".single-products p");

    //Selecting the 1st element from the list
    //const textProduct = await firstProduct.first().textContent();
    const textProduct = await firstProduct.nth(0).textContent();
    console.log(textProduct); 

    const allText = firstProduct.allTextContents();
    console.log(allText);    
}) */

test('Page Playwright context',async({page})=>{
    await page.goto("https://www.automationexercise.com/",{
        waitUntil: 'domcontentloaded',
        timeout : 15000,
    });

    await expect(page).toHaveTitle("Automation Exercise");
    console.log(await page.title());

    // More specific locator - adjust based on actual page structure
    const firstProduct = page.locator(".single-products p").first();
    
    // Wait for element to be visible
    await expect(firstProduct).toBeVisible();
    
    // Get and verify text content
    const textProduct = await firstProduct.textContent();
    console.log(textProduct);
    expect(textProduct).toBeTruthy(); // Verify it's not empty
    
    // Verify all text contents
    const allTexts = await page.locator(".single-products p").allTextContents();
    console.log(allTexts);
    expect(allTexts.length).toBeGreaterThan(0); // Verify array isn't empty
    
})