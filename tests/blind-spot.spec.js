import { test, expect } from '@playwright/test'
import { waitForTool } from './helpers.js'

// Simulates a release that breaks the "Add to Cart" button. The tool still works.
test.beforeEach(async ({ page }) => {
  await page.goto('business-flows/')
  await waitForTool(page, 'add_to_cart')
  await page.evaluate(() => {
    document.addEventListener(
      'click',
      event => {
        if (event.target.closest('[data-testid="add-to-cart-2"]')) event.stopPropagation()
      },
      true,
    )
  })
  await page.webmcp.callTool('login_demo_user')
})

test('the tool passes, so the broken button goes unnoticed', async ({ page }) => {
  const result = await page.webmcp.callTool('add_to_cart', { productId: '2' })
  expect(result.ok).toBe(true)
  await expect(page.getByTestId('cart-item-2')).toBeVisible()
})

test('the UI test catches the broken button', async ({ page }) => {
  // The button is broken on purpose. Remove this line to see the test go red.
  test.fail()
  await page.getByTestId('add-to-cart-2').click()
  await expect(page.getByTestId('cart-item-2')).toBeVisible()
})
