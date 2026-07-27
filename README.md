# DemoBlaze Playwright Test Suite

A Playwright + TypeScript automation framework for the DemoBlaze login and cart flow, aligned with the QA automation assignment requirements.

## Features

- Cross-browser testing with Chromium, Firefox, and WebKit
- Page Object Model for maintainable UI automation
- Environment-based configuration for DemoBlaze credentials and base URL
- CI-ready GitHub Actions workflow
- Smoke and regression coverage for login and cart scenarios

## Environment Configuration

The test suite uses DemoBlaze with environment variables for credentials and base URL.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `ENVIRONMENT` or `ENV` | Target environment (dev, staging, prod) | `prod` |
| `BASE_URL` | Custom base URL override | `https://www.demoblaze.com/` |
| `DEMO_BLAZE_USERNAME` | DemoBlaze username | `` |
| `DEMO_BLAZE_PASSWORD` | DemoBlaze password | `!` |

### Usage Examples

```bash
# Run tests in production (default)
npm test
# OR
npm run test:prod

# Run tests in development
npm run test:dev

# Run tests in staging
npm run test:staging
# OR
ENVIRONMENT=staging npm test

# Run tests in production
npm run test:prod
# OR
ENVIRONMENT=prod npm test

# Use custom URL
BASE_URL=https://my-custom-app.com npm test

# Combine environment with custom URL override
ENVIRONMENT=staging BASE_URL=https://my-staging-app.com npm test
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Run the DemoBlaze Playwright suite |
| `npm run test:regression` | Run regression tests only |
| `npm run test:login` | Run login-related tests |
| `npm run test:cart` | Run cart-related tests |
| `npm run test:report` | Open the Playwright HTML report |
| `npm run allure:generate` | Generate the Allure report |
| `npm run allure:open` | Open the Allure report |
| `npm run allure:report` | Generate and open the Allure report |

## Project Structure

```
test-prj/
├── src/
│   ├── pages/
│   │   └── demoBlazePage.ts
│   └── config/
│       └── env.ts
├── tests/
│   └── demo-blaze.spec.ts
├── test-data/
│   └── demo-blaze-test-data.json
├── .github/
│   └── workflows/
│       └── playwright.yml
├── test-results/
├── playwright-report/
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

## Installation

```bash
npm install
npx playwright install
```

## Running Tests

### All tests
```bash
npm test
```

### Specific browser
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Running by Test Tags

```bash
# Run regression tests
npm run test:regression

# Run login tests
npm run test:login

# Run cart tests
npm run test:cart

# Run tests in debug mode
npm run test:debug
```

### Linting
```bash
npm run lint
```

### Browser Selection

```bash
# Run on Chromium
BROWSER="chromium"

# Run on Firefox
BROWSER="firefox"

# Run on WebKit
BROWSER="webkit"
```
