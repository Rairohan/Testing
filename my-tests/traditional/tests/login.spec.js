const { test, expect } = require('@playwright/test');

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await page.getByRole('link', { name: /log ?in/i }).click();
  });

  test('empty submit is blocked', async ({ page }) => {
    const form = page.locator('#loginForm');
    await form.getByRole('button', { name: /log ?in/i }).click();

    const isValid = await form.evaluate(f => f.checkValidity());
    expect(isValid).toBe(false);
  });

  test('valid login succeeds', async ({ page, request }) => {
    const email = `login${Date.now()}@example.com`;

    const res = await request.post('http://localhost:3000/api/register', {
      data: { name: 'Rohan', email, password: 'rohan123' },
    });
    expect(res.ok()).toBeTruthy();

    const form = page.locator('#loginForm');
    await form.getByPlaceholder('you@example.com').fill(email);            // same email
    await form.getByPlaceholder('Enter your password').fill('rohan123');
    await form.getByRole('button', { name: /log ?in/i }).click();

    await expect(page.getByRole('button', { name: /log ?out/i })).toBeVisible();
  });

  test('redirect to signup', async ({ page }) => {
    await page.getByRole('link', { name: /sign ?up/i }).click();
    await expect(page.locator('.auth-container h1')).toHaveText('Create Your Account');
  });

  test('wrong password is rejected', async ({ page, request }) => {
    const email = `login${Date.now()}@example.com`;

    const res = await request.post('http://localhost:3000/api/register', {
      data: { name: 'Data', email, password: 'data123' },
    });
    expect(res.ok()).toBeTruthy();

    const form = page.locator('#loginForm');
    await form.getByPlaceholder('you@example.com').fill(email);
    await form.getByPlaceholder('Enter your password').fill('WrongPass999');
    await form.getByRole('button', { name: /log ?in/i }).click();

    await expect(page.locator('#errorMessage')).toBeVisible();
    await expect(page.getByRole('button', { name: /log ?out/i })).toHaveCount(0);
  });
});