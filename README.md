# DemoBlaze Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=github-actions&logoColor=white)

# DemoBlaze Playwright Automation Framework

End-to-end automation testing framework for the DemoBlaze application using Playwright and TypeScript.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- Page Object Model (POM)

---

# Features

- End-to-end UI automation testing
- Page Object Model (POM)
- Reusable BasePage
- Data-driven testing
- Multi-browser support
- Environment configuration
- Smoke & Regression test suites
- GitHub Actions CI/CD
- HTML, JSON and JUnit reports
- Screenshot, Video and Trace on failure

---

# Project Structure

```
.
├── .github
│   └── workflows
│       ├── playwright-smoke.yml
│       └── playwright-regression.yml
│
├── docs
│   └── images
│       ├── github_action.png
│       └── playwright_report.png
│
├── src
│   ├── config
│   ├── pages
│   ├── steps
│   └── utils
│
├── test-data
│
├── tests
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

# Installation

Clone repository

```bash
git clone https://github.com/duongnguyen-2711/demo-blaze-project.git

cd demo-blaze-project
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

# Environment Variables

Create a `.env` file

```text
DEMO_BLAZE_USERNAME=your_username
DEMO_BLAZE_PASSWORD=your_password
```

---

# Run Tests

Run all tests

```bash
npm test
```

Run Smoke suite

```bash
npm run test:smoke
```

Run Login suite

```bash
npm run test:login
```

Run Cart suite

```bash
npm run test:cart
```

Run Regression suite

```bash
npm run test:regression
```

Run Chromium

```bash
BROWSER=chromium npm test
```

Run Firefox

```bash
BROWSER=firefox npm test
```

Run WebKit

```bash
BROWSER=webkit npm test
```

---

# Reports

Generate HTML report

```bash
npx playwright show-report
```

The framework also generates:

- HTML Report
- JSON Report
- JUnit Report
- Screenshots
- Videos
- Traces

---

# GitHub Actions

This project uses GitHub Actions for Continuous Integration.

## Smoke CI

Automatically runs when:

- Pull Request is opened or updated
- Code is merged into `main`

Configuration

- Browser: Chromium
- Environment: Staging
- Test Suite: `@smoke`

---

## Regression Workflow

Regression tests are executed manually or by schedule.

Configurable options:

- Test Suite
- Environment
- Browser
- Workers
- Retries

Supported suites:

- Smoke
- Login
- Cart
- Regression

---

# GitHub Actions

![GitHub Actions](docs/images/github_action.png)

---

# Playwright HTML Report

![Playwright Report](docs/images/playwright_report.png)

---

# Framework Design

The framework follows the Page Object Model design pattern.

### BasePage

Contains reusable methods:

- click()
- fill()
- locator()
- expectVisible()
- expectContainsText()
- expectCount()
- isVisible()

### Page Objects

Each page exposes business actions instead of low-level UI interactions.

Example:

```ts
await homePage.login(username, password);

await homePage.openProduct("Samsung galaxy s6");

await productPage.addCurrentProductToCart();

await homePage.goToCart();
```

---

# CI/CD Pipeline

```text
Developer
      │
      ▼
Create Pull Request
      │
      ▼
GitHub Actions
      │
      ▼
Smoke Tests
      │
      ▼
Merge to main
      │
      ▼
Manual / Scheduled Regression
      │
      ▼
Playwright Report
```

---

# Test Coverage

### Login

- Valid login
- Invalid login
- Empty credentials
- Logout

### Cart

- Add product
- Remove product
- Verify product
- Place order

---

# Author

Duong Nguyen

GitHub

https://github.com/duongnguyen-2711