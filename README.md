# Playwright Automation Framework – Automation Exercise

## Project Overview

An end-to-end test automation framework developed using **Playwright with JavaScript**, following the **Page Object Model (POM)** design pattern.

Application Under Test: https://automationexercise.com/

## Technologies Used

- JavaScript
- Node.js
- Playwright Test
- Page Object Model (POM)
- Custom Fixtures
- Git and GitHub
- GitHub Actions

## Framework Features

- Page Object Model architecture
- Reusable page classes and methods
- Custom Playwright fixtures
- Dynamic test data generation
- Automated end-to-end testing
- HTML test reporting
- Screenshot, video and trace capture on failures
- GitHub Actions CI integration
- Cross-browser testing

## Project Structure

```text
automationexercise-playwright-framework/
│
├── SRC/
│   ├── assets/
│   ├── components/
│   ├── fixtures/
│   ├── pages/
│   ├── tests/
│   └── utils/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Test Coverage

The framework contains 26 automated test scenarios covering:

- User registration and login
- Invalid login and logout
- Existing email registration
- Contact Us form
- Test Cases page
- Product listing and product details
- Product search and reviews
- Product categories and brands
- Add and remove products from cart
- Cart subscription
- Checkout and address verification
- Order placement and payment
- Invoice download
- Recommended items
- Website navigation and scrolling

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/desharajaarun/automationexercise-playwright-framework.git
```

### Navigate to the project

```bash
cd automationexercise-playwright-framework
```

### Install dependencies

```bash
npm ci
```

### Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

### Run all tests

```bash
npx playwright test
```

### Run tests using one worker

```bash
npx playwright test --workers=1
```

### Run a specific browser

```bash
npx playwright test --project=chromium
```

```bash
npx playwright test --project=firefox
```

```bash
npx playwright test --project=webkit
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### View available tests

```bash
npx playwright test --list
```

## HTML Test Report

Generate and view the HTML report:

```bash
npx playwright show-report
```

## CI/CD Integration

GitHub Actions is configured to execute automated Playwright tests on repository pushes and pull requests.

The workflow:

- Installs project dependencies.
- Installs Playwright browsers.
- Executes automated tests.
- Uploads the HTML test report as a workflow artifact.

Check the **Actions** tab in this repository for execution results.

## Application Under Test

https://automationexercise.com/

## GitHub Repository

https://github.com/desharajaarun/automationexercise-playwright-framework

## Author

**Arun**

GitHub: https://github.com/desharajaarun