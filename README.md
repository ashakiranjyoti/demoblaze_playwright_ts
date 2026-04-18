# 🎭 DemoBlaze Playwright — TypeScript

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![POM](https://img.shields.io/badge/Pattern-Page_Object_Model-blueviolet?style=for-the-badge)
![Allure](https://img.shields.io/badge/Report-Allure-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)

> Industry-standard E2E test automation framework for [DemoBlaze](https://www.demoblaze.com) — built with **Playwright + TypeScript**, following the **Page Object Model (POM)** design pattern.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [What Changed from JS to TS](#-what-changed-from-js-to-ts)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Running Tests](#-running-tests)
- [Test Tags](#-test-tags)
- [Allure Reports](#-allure-reports)
- [CI/CD](#-cicd)

---

## 🚀 Overview

This framework provides full E2E coverage of the DemoBlaze e-commerce website — from login and product browsing to cart management and checkout — with a clean, typed architecture designed for maintainability and scalability.

---

## 🔄 What Changed from JS to TS

| Feature | JavaScript | TypeScript |
|---|---|---|
| Imports | `require('./BasePage')` | `import { BasePage } from './BasePage'` |
| Types | `@param {Page} page` (JSDoc) | `page: Page` (native) |
| Properties | Assigned in constructor | Declared first, then assigned |
| Return types | Implicit | `Promise<void>`, `Promise<string>` |
| Custom types | ✗ | `type Category = 'phones' \| 'laptops'` |
| Interfaces | ✗ | `interface CheckoutData { name: string; ... }` |
| Error handling | `catch(e)` | `catch(e) { (e as Error).message }` |
| Config | `.js` file | `.ts` file with native types |

---

## 🗂️ Project Structure

```
demoblaze-playwright-ts/
├── pages/
│   ├── BasePage.ts          # Shared locators and navigation helpers
│   ├── LoginPage.ts         # Login flow
│   ├── HomePage.ts          # Product browsing and category navigation
│   ├── ProductPage.ts       # Product detail and add-to-cart
│   ├── CartPage.ts          # Cart management
│   └── CheckoutPage.ts      # Checkout form and confirmation
├── tests/
│   ├── login.spec.ts        # Authentication tests
│   ├── cart.spec.ts         # Cart add/remove tests
│   ├── checkout.spec.ts     # End-to-end checkout tests
│   ├── navigation.spec.ts   # Category navigation tests
│   └── e2e.spec.ts          # Full user journey tests
├── utils/
│   ├── testData.ts          # Typed test data and constants
│   └── helpers.ts           # Shared utility functions
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json            # TypeScript compiler config
└── package.json
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | Browser automation and test runner |
| [TypeScript](https://www.typescriptlang.org/) | Typed JavaScript |
| [Node.js](https://nodejs.org/) | Runtime environment |
| [Allure](https://allurereport.org/) | Rich test reporting |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |

---

## ⚡ Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ashakiranjyoti/demoblaze_playwright_ts.git
cd demoblaze_playwright_ts

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

---

## ▶️ Running Tests

```bash
# Run all tests
npm test

# Run smoke tests only
npm run test:smoke

# Run regression suite
npm run test:regression

# Run in headed mode (see the browser)
npx playwright test --headed

# Run a specific file
npx playwright test tests/login.spec.ts

# Run with UI mode
npx playwright test --ui
```

---

## 🏷️ Test Tags

Tests are tagged for selective execution:

| Tag | Command | What it runs |
|---|---|---|
| `@smoke` | `npm run test:smoke` | Critical path — login, add to cart, checkout |
| `@regression` | `npm run test:regression` | Full suite including edge cases |

---

## 📊 Allure Reports

### Run locally

```bash
# Run tests (generates allure-results/)
npm test

# Generate and open the report
npx allure serve allure-results
```

### View on GitHub Pages

After every push to `main`, the Allure report is automatically published to:

```
https://ashakiranjyoti.github.io/demoblaze_playwright_ts/
```

The report includes:
- ✅ Pass / ❌ Fail breakdown per suite
- 📈 Trend history across runs
- 🔍 Per-test logs, steps, and screenshots on failure
- ⏱️ Duration timeline

---

## 🤖 CI/CD

Tests run automatically on every push and pull request to `main` via **GitHub Actions**.

The pipeline:
1. Checks out the code
2. Sets up Node.js (LTS)
3. Installs dependencies
4. Installs Playwright browsers
5. Runs all tests
6. Generates Allure report
7. Publishes report to GitHub Pages
8. Uploads HTML report as artifact (30-day retention)
