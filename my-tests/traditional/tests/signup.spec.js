const { test, expect } = require('@playwright/test');

test.describe('Signup', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:3000/');
        await page.getByRole('link', { name: /sign ?up/i }).click();
    });
    test('No Empty field submit', async({page})=>{
        await page.getByRole('button',{name:'Create Account'}).click()
        const isValid = await page.locator('#registerForm').evaluate(from => from.checkValidity())
        expect(isValid).toBe(false)
        });
    test('valid signup success', async({page})=>{
        const form = page.locator('#registerForm')

        await form.getByPlaceholder('John Doe').fill('Rohan Rai')
        await form.getByPlaceholder('you@example.com').fill(`test${Date.now()}@example.com`)
        await form.getByPlaceholder('Create a password').fill('rohan123')
        await form.getByPlaceholder('Confirm your password').fill('rohan123')
        
        await page.getByRole('button',{name:/create ?account/i}).click()

        await expect(page.locator('#toast')).toContainText('Account created')
    } )
    test('invalid email', async({page})=>{
        const form = page.locator('#registerForm')

        await form.getByPlaceholder('John Doe').fill('user')
        await form.getByPlaceholder('you@example.com').fill(`abc`)
        await form.getByPlaceholder('Create a password').fill('rohan123')
        await form.getByPlaceholder('Confirm your password').fill('rohan123')
        await page.getByRole('button',{name:/create ?account/i}).click()

        expect(await form.evaluate(f => f.checkValidity())).toBe(false)
    })
   test('email already exists', async ({ page, request }) => {
        const email = `dup${Date.now()}@example.com`;

        // 1. Register the email directly with the server
        const res = await request.post('http://localhost:3000/api/register', {
            data: { name: 'First User', email, password: 'rohan123' },
        });
        expect(res.ok()).toBeTruthy();

        // 2. Try the same email in the form
        const form = page.locator('#registerForm');
        await form.getByPlaceholder('John Doe').fill('Rohan Rai');
        await form.getByPlaceholder('you@example.com').fill(email);
        await form.getByPlaceholder('Create a password').fill('rohan123');
        await form.getByPlaceholder('Confirm your password').fill('rohan123');
        await form.getByRole('button', { name: /create ?account/i }).click();

        // 3. The server should reject it
        await expect(page.locator('#errorMessage')).toContainText(/already/i);
        });
    test('Masked password', async({page})=>{
        const form = page.locator('#registerForm')
        await form.getByPlaceholder('John Doe').fill('User2')
        await form.getByPlaceholder('you@example.com').fill(`test${Date.now()}@example.com`)
        await form.getByPlaceholder('Create a password').fill('user123');
        await form.getByPlaceholder('Confirm your password').fill('user123');

        await expect(form.getByPlaceholder('Create a password')).toHaveAttribute('type','password')
    })
    test('Redirection on already have account', async({page})=>{
        await page.getByRole('link',{name:/login ?here/i}).click()
        await expect(page.locator('.auth-container h1')).toHaveText('Login to TechMart')
    })
});