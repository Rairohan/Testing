const {test , expect} = require('@playwright/test');

test("my-first test", async({page})=>{
    await page.goto('http://localhost:3000')
    await expect(page.getByRole('heading').first()).toHaveText('Welcome to TechMart')
    await page.getByRole('button',{name:'Add to Cart'}).first().click()
    await expect(page.locator('#toast')).toHaveText('Added to cart!')
    
});