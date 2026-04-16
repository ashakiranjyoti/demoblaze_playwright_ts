/**
 * TypeScript mein interfaces use karte hain — ye type safety deta hai.
 * JS mein sirf object tha, TS mein shape define karte hain pehle.
 */

// Interface = object ka blueprint — kaise dikhega ye define karta hai
interface UserCredentials {
  username: string;
  password: string;
}

interface Users {
  validUser: UserCredentials;
  invalidUser: UserCredentials;
}

interface Products {
  monitors: { appleMonitor: string };
  phones: { samsungGalaxy: string; nokiaLumia: string };
  laptops: { sonyVaio: string };
}

interface CheckoutData {
  name: string;
  country: string;
  city: string;
  card: string;
  month: string;
  year: string;
}

interface TestData {
  users: Users;
  products: Products;
  checkout: { valid: CheckoutData };
  urls: { home: string; cart: string };
}

// Actual data — JS jaisa hi, but ab TypeScript type-check karega
const testData: TestData = {
  users: {
    validUser: {
      username: process.env.TEST_USERNAME ?? 'akay',
      password: process.env.TEST_PASSWORD ?? '123456',
    },
    invalidUser: {
      username: 'wronguser_xyz',
      password: 'wrongpass_xyz',
    },
  },

  products: {
    monitors: {
      appleMonitor: 'Apple monitor 24',
    },
    phones: {
      samsungGalaxy: 'Samsung galaxy s6',
      nokiaLumia: 'Nokia lumia 1520',
    },
    laptops: {
      sonyVaio: 'Sony vaio i5',
    },
  },

  checkout: {
    valid: {
      name: 'akay',
      country: 'India',
      city: 'Pune',
      card: '4111111111111111',
      month: '03',
      year: '2027',
    },
  },

  urls: {
    home: '/',
    cart: '/#/cart',
  },
};

// TS mein export default ya named export use karte hain
// JS mein: module.exports = testData
// TS mein: export default testData
export default testData;
export type { CheckoutData, UserCredentials };
