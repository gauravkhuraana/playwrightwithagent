# WebMCP vs the UI

The same task done twice with Playwright: once by finding elements and clicking, once by calling the
tools a website offers through [WebMCP](https://github.com/webmachinelearning/webmcp).

**The task:** log in, find the Playwright Course and add it to the cart on this
[practice site](https://gauravkhurana.com/test-automation-play/business-flows/).

## Run it

You need Node.js 20 or newer. No API key and no AI model are needed.

```bash
git clone https://github.com/gauravkhuraana/playwrightwithagent
cd playwrightwithagent
npm install
npx playwright install chromium
npm run compare
```

| | Without WebMCP | With WebMCP |
|---|---|---|
| Actions | 5 | 3 |
| Characters an agent would read | 21,969 | 2,094 |

That is about 10 times less to read. The numbers will change when the practice site changes.

**How it counts:** without WebMCP, the page's accessibility snapshot is read at the start and after every
action. With WebMCP, the tool list is read once, plus each tool's result. This is not a benchmark of a real
AI agent: some send screenshots, and some send only what changed.

## The tests

| File | What it shows | Command |
|---|---|---|
| [`without-webmcp.spec.js`](tests/without-webmcp.spec.js) | The task through the UI | `npm run test:without` |
| [`with-webmcp.spec.js`](tests/with-webmcp.spec.js) | The task through WebMCP tools | `npm run test:with` |
| [`tool-checks.spec.js`](tests/tool-checks.spec.js) | How to test the tools: contract, permissions, bad input | `npx playwright test tool-checks` |
| [`blind-spot.spec.js`](tests/blind-spot.spec.js) | A broken button that only the UI test catches | `npm run test:blind-spot` |

One blind-spot test is expected to fail, because the button is broken on purpose. Playwright marks it with a
cross but counts it as passed.

To slow the browser down for a demo, set `SLOW_MO` to a delay in milliseconds:

```bash
SLOW_MO=1000 npm run test:with                    # bash
$env:SLOW_MO=1000; npm run test:with              # PowerShell
```

## Good to know

- WebMCP is experimental and its API is still changing. It is off by default in Chromium, so
  [`playwright.config.js`](playwright.config.js) turns it on with `--enable-features=WebMCP`.
- `page.webmcp` needs Playwright 1.64 or newer.
- Calling a tool skips the button. Keep your UI tests.
- To try the tools by hand in Chrome, follow the steps on the
  [WebMCP practice page](https://gauravkhurana.com/test-automation-play/webmcp/).

Made by [Gaurav Khurana](https://gauravkhurana.com). #SharingIsCaring
