import { expect } from '@playwright/test'

/** Tools are registered just after the page loads, so wait for the one we need. */
export async function waitForTool(page, name) {
  await expect.poll(async () => (await page.webmcp.tools()).map(tool => tool.name)).toContain(name)
}
