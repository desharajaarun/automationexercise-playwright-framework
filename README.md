# Playwright Automation Framework – Automation Exercise

## Project Overview

This repository contains an end-to-end test automation framework developed using **Playwright with JavaScript**.

The framework automates user workflows on the [Automation Exercise](https://automationexercise.com/) website using the Page Object Model (POM) design pattern.

The objective is to build a reusable, maintainable and scalable automation framework with continuous integration using GitHub Actions.

## Technologies Used

- JavaScript
- Node.js
- Playwright Test
- Page Object Model (POM)
- Git and GitHub
- GitHub Actions
- Windows Self-Hosted Runner

## Framework Features

- Page Object Model architecture
- Reusable page classes and methods
- Custom Playwright fixtures
- Dynamic test data generation
- Automated end-to-end test execution
- HTML test reporting
- GitHub Actions CI/CD integration
- Chromium browser execution

## Project Structure

```text
automationexercise-playwright-framework/
│
├── SRC/
│   ├── fixtures/
│   │
│   ├── pages/
│   │
│   ├── tests/
│   │
│   └── utils/
│
├── .github/
│   └── workflows/
│
├── playwright-report/
├── test-results/
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Test Coverage

The framework currently includes 26 automated test cases covering major website functionalities:

- User registration
- Login with valid credentials
- Login with invalid credentials
- User logout
- Registration with an existing email
- Contact Us form submission
- Test Cases page verification
- All Products page verification
- Product search
- Product subscription
- Add products to cart
- Product quantity verification
- Checkout and order placement
- Payment and order confirmation
- Invoice download
- Cart and address verification
- Product categories and brands
- Website navigation and scrolling

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/desharajaarun/automationexercise-playwright-framework.git
```

### 2. Navigate to the project

```bash
cd automationexercise-playwright-framework
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

### Execute all test cases

```bash
npx playwright test
```

### Execute tests with one worker

```bash
npx playwright test --workers=1
```

### Execute a specific test file

```bash
npx playwright test SRC/tests/testcase1.spec.js
```

### Execute tests in headed mode

```bash
npx playwright test --headed
```

## HTML Test Report

After test execution, open the Playwright HTML report using:

```bash
npx playwright show-report
```

The report provides details of test execution, including passed, failed and skipped test cases.

## CI/CD Integration

The project is integrated with GitHub Actions using a Windows self-hosted runner.

The workflow automates Playwright test execution through the GitHub Actions pipeline.

### Latest successful execution

| Description | Result |
|---|---:|
| Total test cases | 26 |
| Passed | 26 |
| Failed | 0 |
| Skipped | 0 |
| Browser | Chromium |

## Application Under Test

[Automation Exercise](https://automationexercise.com/)

## GitHub Repository

[Playwright Automation Framework](https://github.com/desharajaarun/automationexercise-playwright-framework)

## Author

**Arun**

GitHub: [desharajaarun](https://github.com/desharajaarun)

