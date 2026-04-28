import { test, expect } from '@playwright/test';

test('SauceDemo End-to-End Test', async ({ page }) => {
    // Task 1: Navigate to the Website [cite: 3, 4]
    await page.goto('https://www.saucedemo.com/');

    // Task 2: Verify Login Page Elements [cite: 5]
    await expect(page).toHaveTitle('Swag Labs'); // [cite: 6, 15]
    await expect(page.locator('[data-test="username"]')).toBeVisible(); // [cite: 6]
    await expect(page.locator('[data-test="password"]')).toBeVisible(); // [cite: 7]
    await expect(page.locator('[data-test="login-button"]')).toBeVisible(); // [cite: 8]

    // Task 3: Perform Login [cite: 9]
    await page.locator('[data-test="username"]').fill('standard_user'); // [cite: 10]
    await page.locator('[data-test="password"]').fill('secret_sauce'); // [cite: 11]
    await page.locator('[data-test="login-button"]').click(); // [cite: 12]

    // Task 4: Verify Successful Login [cite: 13]
    await expect(page).toHaveURL(/.*inventory.html/); // [cite: 14]
    await expect(page).toHaveTitle('Swag Labs'); // [cite: 15]
    const products = page.locator('.inventory_item');
    await expect(products).toHaveCount(6); //

    // Task 5: Add Product to Cart [cite: 17]
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Task 6: Verify Cart Page [cite: 21]
    await page.locator('.shopping_cart_link').click(); // [cite: 22]
    await expect(page.locator('[data-test="checkout"]')).toBeVisible(); /
});
