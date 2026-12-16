# qa-utils-broken

A small TypeScript utility library used by the checkout team of an online electronics store.
The rules it must follow are in [REQUIREMENTS.md](REQUIREMENTS.md).

```bash
npm install     # Node.js 20 or newer
npm test        # runs the tests once (Vitest)
npm run demo    # runs src/demo.ts with tsx
```

- `src/coupons.ts`: `applyCoupon` (R1)
- `src/bulk.ts`: `bulkDiscountPercent` (R2)
- `src/prices.ts`: `fetchPrice` and `getPriceLabel` (R3)
- `tests/`: the existing smoke tests
