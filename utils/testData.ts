/**
 * In TypeScript, we use interfaces — this provides type safety.
 * In JS, it was just an object, in TS we define the shape first.
 */

// Interface = blueprint of an object — defines how it should look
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

// Actual data — same as JS, but now TypeScript will type-check it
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

// In TS, use export default or named exports
// In JS: module.exports = testData
// In TS: export default testData
export default testData;
export type { CheckoutData, UserCredentials };
