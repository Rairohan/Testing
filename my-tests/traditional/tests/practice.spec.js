const { test , expect} = require('@playwright/test');
test.describe('Homepage',()=>{
    test.beforeEach(async({page})=>{
        await page.goto('http://localhost:3000')
    })
    test('Should say Welcome to TechMart',async ({page})=>
    {
        await expect(page.getByRole('heading').first()).toHaveText('Welcome to TechMart')
    })
    test('Add to cart test',async({page})=>{
        await page.getByRole('button',{name:'Add to Cart'}).first().click()
        await expect(page.locator('#toast')).toHaveText('Added to cart!')
    })
   test('added product appears in cart', async ({ page }) => {
        // Step 1: read the first product's name and remember it
        const productName = await page.locator('.product-info h3').first().textContent();   // ← CHECK

        // Step 2: click "Add to Cart" on the first product
        await page.getByRole('button', { name: 'Add to Cart' }).first().click();

        // Step 3: open the cart
        await page.getByRole('link', { name: /cart/i }).click();                          // ← CHECK

        // Step 4: the cart page should contain that product's name
        await expect(page.locator('body')).toContainText(productName.trim());
    });
    test('test if removing item deletes item from cart',async({page})=>{
        await page.getByRole('button',{name:'Add to Cart'}).first().click()
        await page.getByRole('link',{name: /cart/i}).click()
        await expect(page.locator('.remove-btn')).toHaveCount(1);
        await page.locator('.remove-btn').first().click()
        await expect(page.locator('.empty-cart p')).toHaveText('Your cart is empty')
    })
    test('test for searching a product on search bar', async({page})=>{
        await page.getByPlaceholder('Search products...').fill('keyboard')
        await page.keyboard.press('Enter')

        await expect(page.locator('.product-info h3').first()).toContainText(/keyboard/i)
    })
    test('Search something that donot exist', async({page})=>{
        await page.getByPlaceholder('Search products...').fill('Hello')
        await page.keyboard.press('Enter')

        await expect(page.locator('.product-info h3')).toHaveCount(0)
        await expect(page.locator('.no-products')).toContainText('No products found matching your criteria.')
    })
    
})
