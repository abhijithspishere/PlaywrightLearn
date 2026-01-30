import {test,expect} from '@playwright/test';
import { log } from 'node:console';

test.use({
  viewport: { width: 1920, height: 1080 }  // Simulates maximized window
});



test('All Links In Main Page',async({page})=>{
    await page.goto("https://demoblaze.com/");

    const allLinks = await page.$$('a');

    for(const eachLink of allLinks){
        const linkText = await eachLink.textContent();
     console.log(linkText);
      
    }
 

})
