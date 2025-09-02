const { test, expect } = require('@playwright/test');

test('hello world functionality', async ({ page }) => {
    await page.goto('http://localhost:3000'); // Replace with your application's URL
    const helloText = await page.textContent('h1'); // Adjust selector as needed
    expect(helloText).toBe('Hello World');
});