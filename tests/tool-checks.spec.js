import { test, expect } from '@playwright/test'
import { waitForTool } from './helpers.js'

// WebMCP tools need testing too, much like an API.
test.beforeEach(async ({ page }) => {
  await page.goto('business-flows/')
  await waitForTool(page, 'add_to_cart')
})

test('contract: the tool says what it needs and whether it only reads', async ({ page }) => {
  const tools = await page.webmcp.tools()
  const addToCart = tools.find(tool => tool.name === 'add_to_cart')
  const getCart = tools.find(tool => tool.name === 'get_cart')

  expect(addToCart.description).toBeTruthy()
  expect(addToCart.inputSchema.required).toEqual(['productId'])
  expect(getCart.annotations.readOnly).toBe(true)
})

test('permissions: adding to the cart needs a login', async ({ page }) => {
  const result = await page.webmcp.callTool('add_to_cart', { productId: '2' })
  expect(result.ok).toBe(false)
  await expect(page.getByTestId('empty-cart')).toBeVisible()
})

for (const { name, input } of [
  { name: 'unknown product', input: { productId: '99' } },
  { name: 'out of stock', input: { productId: '3' } },
  { name: 'missing ID', input: {} },
  { name: 'wrong type', input: { productId: 2 } },
]) {
  test(`bad input is refused: ${name}`, async ({ page }) => {
    await page.webmcp.callTool('login_demo_user')
    const result = await page.webmcp.callTool('add_to_cart', input)
    expect(result.ok).toBe(false)
    expect(result.error).toBeTruthy() // an agent needs a reason to correct itself
    await expect(page.getByTestId('empty-cart')).toBeVisible()
  })
}
