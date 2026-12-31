import { test, expect } from '@playwright/test'

// The usual way: find each element on the page, then type or click.
test('add a course to the cart through the UI', async ({ page }) => {
  await page.goto('business-flows/')

  await page.getByTestId('login-username').fill('admin')
  await page.getByTestId('login-password').fill('password')
  await page.getByTestId('login-button').click()
  await page.getByTestId('product-search').fill('playwright')
  await page.getByTestId('add-to-cart-2').click()

  await expect(page.getByTestId('cart-item-2')).toContainText('Playwright Course')
})
