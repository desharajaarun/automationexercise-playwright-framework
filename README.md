# Playwright Automation Framework – Automation Exercise

## Project Overview

An end-to-end test automation framework developed using **Playwright with JavaScript**, following the **Page Object Model (POM)** design pattern.

**Application Under Test:** https://automationexercise.com/

The framework is designed to provide maintainable, reusable, and scalable browser automation across multiple browsers.

## Technologies Used

- JavaScript
- Node.js
- Playwright Test
- Page Object Model (POM)
- Custom Fixtures
- Git and GitHub

## Framework Features

- Page Object Model architecture
- Reusable page classes and methods
- Custom Playwright fixtures
- Dynamic test data generation
- Automated end-to-end testing
- HTML test reporting
- Screenshot, video, and trace capture for test failures
- Cross-browser testing (Chromium, Firefox, and WebKit)
- Reusable UI components
- Centralized browser and test configuration

## Project Structure

```text
automationexercise-playwright-framework/
│
├── SRC/
│   ├── assets/
│   ├── components/
│   ├── fixtures/
│   ├── pages/
│   └── tests/
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

### Folder Responsibilities

| Folder / File | Responsibility |
|---|---|
| `SRC/tests` | Contains automated test scenarios |
| `SRC/pages` | Contains Page Object Model classes and page interactions |
| `SRC/fixtures` | Provides reusable test fixtures and test setup |
| `SRC/components` | Contains reusable UI components |
| `SRC/assets` | Stores test resources and supporting files |
| `playwright.config.js` | Centralized Playwright configuration |
| `package.json` | Project dependencies and npm scripts |

## Test Coverage

The framework contains **26 automated test scenarios** covering:

- User registration and login
- Invalid login and logout
- Existing email registration
- Contact Us form
- Test Cases page
- Product listing and product details
- Product search and reviews
- Product categories and brands
- Add and remove products from cart
- Product quantity verification
- Cart and home page subscription
- Checkout and address verification
- Order placement and payment
- Invoice download
- Recommended items
- Website navigation and scrolling

## Custom Fixtures

The framework uses custom Playwright fixtures to manage reusable test data and user setup.

- **registeredUser:** Creates and registers a new user for test scenarios.
- **uniqueUser:** Provides a registered user with unique credentials for login-related scenarios.
- **fakeUser:** Generates test user data for negative and invalid-input scenarios.

These fixtures help reduce duplication and simplify test setup.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/desharajaarun/automationexercise-playwright-framework.git
```

### Navigate to the Project

```bash
cd automationexercise-playwright-framework
```

### Install Dependencies

```bash
npm ci
```

### Install Playwright Browsers

```bash
npx playwright install
```

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run Tests Using One Worker

```bash
npx playwright test --workers=1
```

### Run Tests in Specific Browsers

**Chromium**
```bash
npx playwright test --project=chromium
```

**Firefox**
```bash
npx playwright test --project=firefox
```

**WebKit**
```bash
npx playwright test --project=webkit
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run a Specific Test File

```bash
npx playwright test SRC/tests/login.spec.js
```

### View Available Tests

```bash
npx playwright test --list
```

### Rerun Failed Tests

```bash
npx playwright test --last-failed
```

## HTML Test Report

Playwright generates an HTML report after test execution.

To open the latest report:

```bash
npx playwright show-report
```

## Test Debugging and Artifacts

The framework is configured to support debugging through:

- Screenshots captured on test failure
- Videos retained for failed tests
- Execution traces captured on the first retry
- Playwright HTML reports

These artifacts help investigate failures and understand test execution behavior.

## Application Under Test

https://automationexercise.com/

## GitHub Repository

https://github.com/desharajaarun/automationexercise-playwright-framework

## Author

**Arun**

GitHub: https://github.com/desharajaarun