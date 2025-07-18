# Playwright Test for gauravkhurana.in

This project contains automated tests for the gauravkhurana.in website using Playwright.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Install Playwright browsers:
   ```
   npx playwright install
   ```

## Running Tests

- Run all tests:
  ```
  npm test
  ```

- Run tests in headed mode (with browser UI):
  ```
  npm run test:headed
  ```

- Run tests in debug mode:
  ```
  npm run test:debug
  ```

## Test Coverage

The test suite includes:
- Homepage loading verification
- Page structure validation
- Responsive design testing
- Basic navigation testing
- Performance checks

## Output

- Screenshots are saved in the project root
- HTML test reports are generated in `playwright-report/`
- Test results and logs are displayed in the console
