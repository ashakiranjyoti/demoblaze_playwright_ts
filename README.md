# DemoBlaze Playwright — TypeScript

Industry-standard E2E test framework for [DemoBlaze](https://www.demoblaze.com) using **Playwright + TypeScript**.

## 🆚 JS se TS mein kya badla?

| Feature | JavaScript | TypeScript |
|---|---|---|
| Import | `require('./BasePage')` | `import { BasePage } from './BasePage'` |
| Types | `@param {Page} page` (JSDoc) | `page: Page` (native) |
| Properties | Constructor mein assign | Pehle declare, phir assign |
| Return types | Implicit | `Promise<void>`, `Promise<string>` |
| Custom types | Nahi | `type Category = 'phones' \| 'laptops'` |
| Interfaces | Nahi | `interface CheckoutData { name: string; ... }` |
| Error catching | `catch(e)` | `catch(e) { (e as Error).message }` |
| Config | `.js` file | `.ts` file with native types |

## 📁 Project Structure

```
demoblaze-playwright-ts/
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── HomePage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── navigation.spec.ts
│   └── e2e.spec.ts
├── utils/
│   ├── testData.ts
│   └── helpers.ts
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 Setup & Run

```bash
npm install
npx playwright install chromium
npm test

# Specific suites
npm run test:smoke
npm run test:regression

# Allure report
npx allure serve allure-results
```

## 🏷️ Tags

| Tag | Command |
|---|---|
| `@smoke` | `npm run test:smoke` |
| `@regression` | `npm run test:regression` |
