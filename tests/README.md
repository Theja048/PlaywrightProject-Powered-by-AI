# Scripted QA Browser Tests

## Cucumber runners

Install the test dependencies, then run the Home scenarios, Shopping scenarios, or the full suite:

```powershell
npm install --prefix tests
npm --prefix tests run test:home
npm --prefix tests run test:shopping
npm --prefix tests run test:cart
npm --prefix tests run test:all
```

Each Cucumber scenario launches Chrome. Set `HEADED=true` to run with a visible browser:

```powershell
$env:HEADED = 'true'
npm --prefix tests run test:shopping
```

The runner writes raw Allure results to `reports/allure-results`, generates an Allure HTML report in `reports/allure-report`, and writes an Extent-style HTML summary to `reports/extent-report.html`. Java must be installed and available on `PATH` for the Allure command-line report generator.

Do not open `reports/allure-report/index.html` directly with a `file://` URL. Allure fetches report data over HTTP, so that mode displays a “500 Failed to fetch” error. Start the Allure web server instead:

```powershell
npm --prefix tests run report:open
```

Keep the command running and view the local HTTP URL it prints.

The Allure Categories tab lists categorized failures, so it can be empty when all tests pass. Use Overview for the run summary or Suites to browse the scenarios.

Shopping automation covers product details (data-driven for Laptop and Mango), category/price/search filtering, no-match search and reset, add-to-cart updates (data-driven for Mango and Apple), cart quantity/total recalculation, and empty-cart behavior. The scenarios are in `features/shopping.feature`; their step definitions are in `step-definitions/shopping.steps.ts`. Page-specific locators and actions are encapsulated in `pages/`, and the shared Cucumber World in `fixtures/` launches Chrome for each scenario.

Cart automation covers empty/clear states, item prices and quantities, quantity adjustments, item removal, grand totals, and order confirmation. Scenarios are in `features/cart.feature`; their step definitions are in `step-definitions/cart.steps.ts`.

## Playwright Test runner

The equivalent Home Page Object test can be run with the root Playwright installation:

```powershell
npx playwright test tests/home/home-shopping-navigation.spec.ts --project=chromium
```
