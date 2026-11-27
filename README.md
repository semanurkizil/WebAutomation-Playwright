# WebAutomation-Playwright

Web UI test automation with Playwright and TypeScript: login, inventory, cart and checkout tests on [saucedemo.com](https://www.saucedemo.com), using the Page Object Model and custom fixtures.

## Prerequisites

- **Node.js** 20 or later (`node -v`)

## Setup

```bash
git clone https://github.com/semanurkizil/WebAutomation-Playwright.git
cd WebAutomation-Playwright
npm install
npx playwright install chromium
```

`npx playwright install chromium` downloads the browser Playwright drives; it only needs to be run once per machine (and again after upgrading `@playwright/test`).

## Running the tests

```bash
npm test               # run all tests headless
npm run test:headed    # run with a visible browser window
npm run test:ui        # open Playwright's interactive UI mode
npm run report         # open the HTML report of the last run
npm run typecheck      # type-check the project without running tests
```

Run a single file or test:

```bash
npx playwright test tests/login.spec.ts
npx playwright test -g "sipariş baştan sona"
```

On failure, Playwright keeps a screenshot and video in `test-results/`; the HTML report is written to `playwright-report/`. On CI (`CI=true`) tests retry twice and record a trace on the first retry.

## Project structure

```
tests/                 # Test specs: login, inventory, cart, checkout
src/
├── pages/             # Page Objects (BasePage, LoginPage, InventoryPage, CartPage, Checkout*)
├── components/        # Reusable UI parts shared by pages (Header, ItemList, ErrorMessage)
├── fixtures/test.ts   # Custom fixtures that inject Page Objects into tests
├── data/              # Test data: users, products, checkout info, expected messages
└── utils/             # Helpers (price parsing)
playwright.config.ts   # Base URL, browser, reporters, retries, artifacts
```

### Fixtures

Tests never create Page Objects with `new`; they are injected as fixtures from `src/fixtures/test.ts`:

```ts
test('valid user can log in', async ({ loginPage, inventoryPage }) => { ... });
```

- `test` provides every Page Object (`loginPage`, `inventoryPage`, `cartPage`, `checkoutInfoPage`, …).
- `authenticatedTest` does the same but starts each test already logged in as `standard_user`.

To add a new page, create the class under `src/pages/` and add one line to the fixtures file.

### Locators

saucedemo.com puts a `data-test` attribute on its elements, so the config sets `testIdAttribute: 'data-test'` and Page Objects locate elements with `page.getByTestId(...)`.

## Test data

Users are defined in `src/data/users.ts` and use saucedemo's public demo accounts (`standard_user`, `locked_out_user`) with the public password `secret_sauce`. These are not real credentials. The password can be overridden with an environment variable:

```bash
SAUCE_PASSWORD=secret_sauce npm test
```
