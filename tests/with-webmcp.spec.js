import { test, expect } from '@playwright/test'
import { waitForTool } from './helpers.js'

// The WebMCP way: call the tools the site offers. No locators needed to act.
test('add a course to the cart through WebMCP tools', async ({ page }) => {
  await page.goto('business-flows/')
  await waitForTool(page, 'add_to_cart')

  await page.webmcp.callTool('login_demo_user')
  const { products } = await page.webmcp.callTool('search_products', { query: 'playwright' })
  await page.webmcp.callTool('add_to_cart', { productId: products[0].id })

  // Same check as the UI test: what does the user see?
  await expect(page.getByTestId('cart-item-2')).toContainText('Playwright Course')
})
