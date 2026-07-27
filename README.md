# DemoBlaze Playwright Test Suite

A comprehensive Playwright + TypeScript automation framework for testing the [DemoBlaze](https://www.demoblaze.com/) e-commerce demo application. The suite covers login validation, shopping cart operations, and checkout flows.

## Features

- **Cross-browser testing** - Chromium, Firefox, and WebKit support
- **Page Object Model** - Maintainable and reusable UI components
- **Step abstraction layer** - Business-level test steps for readable tests
- **Custom fixtures** - Pre-configured page objects injected into tests
- **Environment configuration** - Support for dev, staging, and prod environments
- **Test tagging** - Run specific test suites with `@login`, `@cart`, `@regression` tags
- **CI/CD ready** - GitHub Actions workflow with manual dispatch options
- **Multiple reporters** - HTML, JSON, JUnit, and list reporters

## Prerequisites

- Node.js 18+ (recommended: 20)
- npm 8+

## Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Project Structure

```
demo-blaze-project/
├── src/
│   ├── config/
│   │   └── env.ts                 # Environment configuration
│   ├── pages/
│   │   ├── basePage.ts            # Base page with common methods
│   │   ├── homePage.ts            # Home page actions
│   │   ├── cartPage.ts            # Cart page actions
│   │   └── productDetailsPage.ts  # Product details page actions
│   └── steps/
│       └── demoBlazeSteps.ts      # High-level test steps
├── tests/
│   ├── support/
│   │   └── fixtures.ts            # Custom Playwright fixtures
│   ├── demo-blaze.spec.ts         # Main E2E test suite
│   ├── api-tests.spec.ts          # API tests
│   └── performance-tests.spec.ts  # Performance tests
├── test-data/
│   └── demo-blaze-test-data.json  # Test data for scenarios
├── .github/
│   └── workflows/
│       └── playwright.yml         # CI/CD workflow
├── playwright.config.ts           # Playwright configuration
├── package.json
└── tsconfig.json
```

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in debug mode (with Playwright Inspector)
npm run test:debug
```

### Run by Tag

```bash
# Run regression tests
npm run test:regression

# Run login-related tests
npm run test:login

# Run cart-related tests
npm run test:cart

# Run API tests
npm run test:api

# Run performance tests
npm run test:performance
```

### Browser Selection

```bash
# Run on Chromium (default)
BROWSER=chromium npm test

# Run on Firefox
BROWSER=firefox npm test

# Run on WebKit (Safari)
BROWSER=webkit npm test

# Run on multiple browsers
BROWSER=chromium,firefox npm test

# Run on all browsers
BROWSER=all npm test
```

## Environment Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `ENVIRONMENT` or `ENV` | Target environment (`dev`, `staging`, `prod`) | `staging` |
| `BASE_URL` | Custom base URL override | `https://www.demoblaze.com/` |
| `DEMO_BLAZE_USERNAME` | DemoBlaze username | `demo` |
| `DEMO_BLAZE_PASSWORD` | DemoBlaze password | `demo` |
| `BROWSER` | Browser(s) to run (`chromium`, `firefox`, `webkit`, `all`) | `chromium` |
| `WORKERS` | Number of parallel workers | `2` |
| `RETRIES` | Number of test retries on failure | `0` |

### Environment-Specific Timeouts

Each environment has different default timeouts:

| Environment | Default Timeout | Dialog Timeout | Visibility Timeout |
|-------------|-----------------|----------------|-------------------|
| `prod` | 10s | 2s | 10s |
| `staging` | 12s | 2.5s | 12s |
| `dev` | 15s | 3s | 15s |

### Usage Examples

```bash
# Run tests in production
ENVIRONMENT=prod npm test

# Run tests in staging (default)
npm test

# Run tests in development
ENVIRONMENT=dev npm test

# Use custom credentials
DEMO_BLAZE_USERNAME=myuser DEMO_BLAZE_PASSWORD=mypass npm test

# Combine options
ENVIRONMENT=staging BROWSER=firefox WORKERS=4 npm test
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Run all Playwright tests |
| `npm run test:debug` | Run tests with Playwright Inspector |
| `npm run test:regression` | Run tests tagged with `@regression` |
| `npm run test:login` | Run tests tagged with `@login` |
| `npm run test:cart` | Run tests tagged with `@cart` |
| `npm run test:api` | Run tests tagged with `@api` |
| `npm run test:performance` | Run tests tagged with `@performance` |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run install:browsers` | Install Playwright browsers |

## Test Reports

After running tests, reports are generated in multiple formats:

```bash
# View HTML report
npx playwright show-report

# Reports location:
# - HTML: playwright-report/
# - JSON: test-results/results.json
# - JUnit: test-results/junit.xml
```

## CI/CD

The project includes a GitHub Actions workflow (`.github/workflows/playwright.yml`) that:

- Runs on push/PR to `main` or `master`
- Supports manual dispatch with configurable options:
  - Environment selection (dev, staging, prod)
  - Worker count
  - Retry count
- Uploads test reports as artifacts

### GitHub Secrets Required

| Secret | Description |
|--------|-------------|
| `DEMO_BLAZE_USERNAME` | DemoBlaze test account username |
| `DEMO_BLAZE_PASSWORD` | DemoBlaze test account password |

## Test Coverage

### Login Tests (`@login`)
- Empty credentials validation
- Invalid credentials handling

### Cart Tests (`@cart`)
- Add single/multiple products to cart
- Remove products from cart
- Place order with checkout flow
- Empty cart validation

## Architecture

### Page Objects
- **BasePage** - Common methods (click, fill, waitFor, etc.)
- **HomePage** - Login, navigation, product selection
- **CartPage** - Cart operations, checkout, order placement
- **ProductDetailsPage** - Product details, add to cart

### Fixtures
Custom Playwright fixtures provide pre-initialized page objects:

```typescript
test('example', async ({ homePage, cartPage, demoBlazeSteps }) => {
  await demoBlazeSteps.loginAndGoHome();
  await demoBlazeSteps.addProductToCart('Samsung galaxy s6');
  const cart = await demoBlazeSteps.openCart();
  await cart.expectItemCount(1);
});
```

### Steps Layer
`DemoBlazeSteps` provides high-level business operations:
- `loginAndGoHome()` - Login and navigate to home
- `addProductToCart(productName)` - Add product to cart
- `openCart()` - Navigate to cart
- `placeOrder(details)` - Complete checkout
- `clearCart()` - Empty the cart

## Linting

```bash
# Check for linting errors
npm run lint

# Auto-fix linting errors
npm run lint:fix
```
