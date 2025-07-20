# OrangeHRM Playwright Test Suite

A comprehensive test suite for OrangeHRM demo application using Playwright with TypeScript.

## Features

- **Cross-browser testing** (Chrome, Firefox, Safari)
- **Data-driven tests** for login and search functionality
- **Page Object Model** implementation
- **Custom test fixtures** for easy setup and teardown
- **Environment-based configuration** supporting dev, staging, and prod
- **Comprehensive test coverage** including security and edge cases
- **GitLab CI/CD integration** with automated testing

## Environment Configuration

The test suite supports multiple environments through environment variables:

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `ENVIRONMENT` or `ENV` | Target environment (dev, staging, prod) | `prod` |
| `BASE_URL` | Custom base URL (overrides environment defaults) | (varies by environment) |

### Environment URLs

| Environment | Default URL |
|-------------|-------------|
| **Development** | `https://dev-demo.orangehrmlive.com` |
| **Staging** | `https://staging-demo.orangehrmlive.com` |
| **Production** | `https://opensource-demo.orangehrmlive.com` |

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
| `npm test` | Run all tests (production environment) |
| `npm run test:dev` | Run tests in development environment |
| `npm run test:staging` | Run tests in staging environment |
| `npm run test:prod` | Run tests in production environment |
| `npm run test:smoke` | Run smoke tests only |
| `npm run test:api` | Run API tests only |
| `npm run test:performance` | Run performance tests only |

## Project Structure

```
test-prj/
├── src/
│   ├── pages/
│   │   ├── basePage.ts
│   │   ├── loginPage.ts
│   │   └── searchPage.ts
│   ├── config/
│   │   └── env.ts
│   └── factories/
│       └── userFactory.ts
├── tests/
│   ├── login.spec.ts
│   ├── search.spec.ts
│   ├── api-tests.spec.ts
│   ├── performance-tests.spec.ts
│   └── support/
│       └── fixtures.ts
├── test-data/
│   ├── login-test-data.json
│   └── search-test-data.json
├── test-results/
├── playwright-report/
├── allure-results/
├── package.json
├── package-lock.json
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

The test suite supports running tests by specific tags for targeted testing:

#### Essential Test Tags
```bash
# Run smoke tests (critical path tests)
npm run test:smoke

# Run API tests
npm run test:api

# Run performance tests
npm run test:performance

# Run tests in debug mode
npm run test:debug
```

#### Advanced Tag Usage
```bash
# Run tests with multiple tags
npx playwright test --grep="@api @smoke"

# Run tests excluding specific tags
npx playwright test --grep-invert="@performance"

# Run tests with custom tag combinations
npx playwright test --grep="@smoke|@api"
```

### Linting
```bash
npm run lint
```

### Test Tag Support

The GitLab CI pipeline supports running tests by tags using environment variables:

```bash
# Run smoke tests (critical path)
TEST_TAG="@smoke"

# Run API tests
TEST_TAG="@api"

# Run performance tests
TEST_TAG="@performance"

# Run tests with custom browser
BROWSER="chromium"
BROWSER="firefox"
BROWSER="webkit"
```
