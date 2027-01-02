// Runs the same task both ways and counts what an AI agent would have to read.
// There is no AI model here, so it is free and gives the same answer every time.
//
// How it counts:
//   Without WebMCP: the page's accessibility snapshot, at the start and after every
//                   action, as a browser agent that re-reads the page would see it.
//   With WebMCP:    the tool list once, plus the result of every tool call.
// Real agents differ: some send screenshots, some send only what changed.

import { chromium } from '@playwright/test'

const URL = 'https://gauravkhurana.com/test-automation-play/business-flows/'

async function withoutWebMcp(page) {
  let read = 0
  let actions = 0
  const look = async () => {
    read += (await page.locator('body').ariaSnapshot()).length
  }
  const act = async action => {
    await action()
    actions++
    await look()
  }

  await page.getByTestId('login-username').waitFor()
  await look()
  await act(() => page.getByTestId('login-username').fill('admin'))
  await act(() => page.getByTestId('login-password').fill('password'))
  await act(() => page.getByTestId('login-button').click())
  await act(() => page.getByTestId('product-search').fill('playwright'))
  await act(() => page.getByTestId('add-to-cart-2').click())
  return { read, actions }
}

/** Tools are registered just after the page loads. Gives up after 10 seconds. */
async function waitForTools(page) {
  const deadline = Date.now() + 10_000
  while (Date.now() < deadline) {
    const tools = await page.webmcp.tools()
    if (tools.some(tool => tool.name === 'add_to_cart')) return tools
    await page.waitForTimeout(100)
  }
  throw new Error('The practice site did not offer the add_to_cart tool within 10 seconds.')
}

async function withWebMcp(page) {
  let read = 0
  let actions = 0
  const call = async (name, input) => {
    const result = await page.webmcp.callTool(name, input)
    read += JSON.stringify(result).length
    actions++
    return result
  }

  const tools = await waitForTools(page)
  read += JSON.stringify(tools).length
  await call('login_demo_user')
  const { products } = await call('search_products', { query: 'playwright' })
  await call('add_to_cart', { productId: products[0].id })
  return { read, actions }
}

async function run(browser, task) {
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.goto(URL)
  const result = await task(page)
  await page.getByTestId('cart-item-2').waitFor() // both must reach the same end state
  await context.close()
  return result
}

const browser = await chromium.launch({ args: ['--enable-features=WebMCP'] })
try {
  const ui = await run(browser, withoutWebMcp)
  const mcp = await run(browser, withWebMcp)

  const row = result => ({
    'Actions': result.actions,
    'Characters to read': result.read.toLocaleString('en-US'),
    'Tokens (rough, 4 chars each)': Math.round(result.read / 4).toLocaleString('en-US'),
  })
  console.log('\nTask: log in, find the Playwright Course, add it to the cart\n')
  console.table({ 'Without WebMCP': row(ui), 'With WebMCP': row(mcp) })
  console.log(`\nWith WebMCP there is about ${(ui.read / mcp.read).toFixed(1)}x less to read.`)
  console.log('This counts page text on one small page. It is not a benchmark of a real AI agent.\n')
} finally {
  await browser.close()
}
