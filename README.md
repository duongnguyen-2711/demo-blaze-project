# OrangeHRM Test Automation Framework

A comprehensive end-to-end test automation framework for OrangeHRM demo application using Playwright with TypeScript.

## 🎯 Challenge Overview

This framework demonstrates:
- **Test Case Documentation** - Comprehensive test cases for Login and Search features
- **End-to-End Automation Framework** - Scalable framework with modern testing tools
- **Automation Implementation Demo** - Working automation scripts with validations

## 🏗️ Project Structure

```
test-prj/
├── src/pages/                    # Page Object Model
│   ├── basePage.ts              # Base page utilities
│   ├── orangeHRMLoginPage.ts    # Login page object
│   └── orangeHRMSearchPage.ts   # Search page object
├── test-data/                   # Test data files
│   ├── orangehrm-login-data.json
│   └── orangehrm-search-data.json
├── tests/                       # Test specifications
│   ├── orangehrm-login.spec.ts
│   ├── orangehrm-search.spec.ts
│   ├── orangehrm-login-data-driven.spec.ts
│   └── orangehrm-search-data-driven.spec.ts
└── playwright.config.ts         # Playwright configuration
```

## 🚀 Quick Start

### Installation
```bash
npm install
npx playwright install
```

### Git Hooks Setup
The project uses Husky for automated quality checks:
- **Pre-commit**: Runs linting and tests before each commit
- **Commit-msg**: Validates commit message format

```bash
# Commit message format
type(scope): description
# Examples:
feat(auth): add login functionality
fix(search): resolve case sensitivity issue
docs(readme): update installation instructions
```

### Run Tests
```bash
# Run all OrangeHRM tests
npm run test:orangehrm

# Run specific test suites
npm run test:orangehrm-login
npm run test:orangehrm-search

# Run with headed browser
npm run test:orangehrm -- --headed
```

## 🧪 Test Coverage

### Login Functionality
- ✅ Valid login scenarios
- ✅ Invalid credentials handling
- ✅ Edge cases (empty fields, special characters)
- ✅ Security tests (XSS, SQL injection)
- ✅ Performance and accessibility tests

### Search Functionality
- ✅ Valid search terms
- ✅ Partial search matching
- ✅ Invalid search handling
- ✅ Case sensitivity tests
- ✅ Cross-browser compatibility

## 📊 Reports

```bash
# Generate HTML report
npm run test:orangehrm-all
npx playwright show-report

# Generate Allure report
npm run test:orangehrm-report
npx allure serve allure-results
```

## 🎯 Demo Scripts

```bash
# Basic login demo
npm run test:orangehrm-login -- --grep "should login successfully"

# Search functionality demo
npm run test:orangehrm-search -- --grep "should find.*in search results"

# Complete demo suite
npm run test:orangehrm-all
```

## 📝 Test Case Documentation

### Login Test Cases

| Test Case ID | Test Case Title | Test Steps | Test Data | Expected Result |
|--------------|-----------------|------------|-----------|-----------------|
| LOGIN_001 | Valid Login | 1. Navigate to login page<br>2. Enter valid credentials<br>3. Click login | Username: Admin<br>Password: admin123 | User logged in successfully |
| LOGIN_002 | Invalid Username | 1. Navigate to login page<br>2. Enter invalid username<br>3. Click login | Username: InvalidUser<br>Password: admin123 | Error message displayed |
| LOGIN_003 | Empty Username | 1. Navigate to login page<br>2. Leave username empty<br>3. Click login | Username: (empty)<br>Password: admin123 | Required field error |

### Search Test Cases

| Test Case ID | Test Case Title | Test Steps | Test Data | Expected Result |
|--------------|-----------------|------------|-----------|-----------------|
| SEARCH_001 | Valid Search Term | 1. Login to application<br>2. Enter valid search term<br>3. Click search | Search: "Admin" | Menu item found |
| SEARCH_002 | Partial Search | 1. Login to application<br>2. Enter partial term<br>3. Click search | Search: "Ad" | Matching items found |
| SEARCH_003 | Invalid Search | 1. Login to application<br>2. Enter invalid term<br>3. Click search | Search: "InvalidTerm" | No results message |

## 🔧 Framework Features

- **Page Object Model**: Separates locators from test logic
- **Data-Driven Testing**: External JSON test data
- **Cross-Browser Support**: Chrome, Firefox, Safari
- **CI/CD Ready**: Jenkins, GitHub Actions compatible
- **Comprehensive Reporting**: HTML and Allure reports
- **TypeScript**: Strong typing for maintainability
- **Git Hooks**: Husky for pre-commit linting and testing

## 🎯 Target Application

**OrangeHRM Demo**: https://opensource-demo.orangehrmlive.com/

---

**Framework Version**: 1.0.0  
**Testing Tool**: Playwright with TypeScript
