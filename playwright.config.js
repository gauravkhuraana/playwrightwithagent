import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'https://gauravkhurana.com/test-automation-play/',
    launchOptions: {
      args: ['--enable-features=WebMCP'], // WebMCP is still off by default
      slowMo: Number(process.env.SLOW_MO ?? 0), // SLOW_MO=1000 makes a recording easier to follow
    },
  },
})
