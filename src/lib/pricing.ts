// The monthly plans shown on the website. Prices must match what checkout charges: GET https://api.trybroll.com/billing/plans
// (backend2 `b2/billing_prices.py`). USD for everyone.
export const PLANS = [
  { name: "Starter", price: 15, tag: "For trying Broll AI on real projects.", popular: false },
  { name: "Pro", price: 29, tag: "For creators who post every week.", popular: true },
  { name: "Studio", price: 59, tag: "For teams and high-volume output.", popular: false },
];

const priced = PLANS.map((p) => `${p.name} is $${p.price}`);

/** "Starter is $15, Pro is $29 and Studio is $59 per month" */
export const PRICES_SENTENCE = `${priced.slice(0, -1).join(", ")} and ${priced[priced.length - 1]} per month`;

export const SALES_EMAIL = "hello@trybroll.com";
