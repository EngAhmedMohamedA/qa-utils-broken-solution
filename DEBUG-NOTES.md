# Debug notes

The repository started with 8 passing smoke tests. Running `npm run demo` and the new regression tests exposed three defects that the starter tests did not cover.

## R1: `applyCoupon` rejects lowercase and spaced valid codes

- **Symptom:** `applyCoupon(1000, 'save10')` and `applyCoupon(1000, ' SAVE10 ')` fail at checkout.
- **Expected:** Both inputs return `900`, because coupon codes ignore letter case and surrounding spaces.
- **Actual:** The starter throws `TypeError: Cannot read properties of undefined (reading 'kind')`.
- **First frame in project code:** `src/coupons.ts:15`, at `coupon.kind`.
- **Cause:** The raw code is used as a key in `COUPONS`; no normalized key exists for lowercase or padded input. Unknown codes also reach `coupon.kind` without a guard.
- **Fix:** Trim and uppercase the code before lookup. Throw an `Error` for unknown codes that identifies the accepted codes and includes the received code.
- **Evidence:** The lowercase, spaced-code, and unknown-code regression tests fail against the starter for the reported reasons and pass after the fix.

## R2: Quantity 10 misses the bulk discount

- **Symptom:** An order line with exactly 10 items receives no discount.
- **Expected:** 10 items receive 5%; the 10–49 range includes both endpoints.
- **Actual:** `npm run demo` reports `Bulk discount for 10 items: 0 %`.
- **Cause:** `src/bulk.ts` uses `quantity > 10`, excluding the lower endpoint.
- **Fix:** Change the condition to `quantity >= 10`.
- **Evidence:** The parameterized cases for 1, 9, 10, 49, and 50 plus the below-one `RangeError` test pass after the fix. The 10-item row fails when the boundary mutation is seeded.

## R3: `getPriceLabel` formats a Promise instead of the price

- **Symptom:** The product page label contains `[object Promise]`.
- **Expected:** `getPriceLabel('P-100')` resolves to `EGP 1299`.
- **Actual:** The starter demo prints `Price label for P-100: EGP [object Promise]`; for an unknown product the label resolves instead of propagating the price-service rejection.
- **Cause:** `src/prices.ts` interpolates the Promise returned by `fetchPrice` without awaiting it.
- **Fix:** Await `fetchPrice(productId)` before formatting the label.
- **Evidence:** The async regression checks assert the exact resolved label and that an unknown product rejects.

## VS Code debugger evidence

The `Debug demo` configuration was run in VS Code. A breakpoint paused in `fetchPrice` at `src/prices.ts:10`; the Variables panel showed `productId = 'P-100'`, and the Call Stack showed `getPriceLabel` calling `fetchPrice`. This confirms the product identifier reaches the asynchronous price service. The starter demo's `EGP [object Promise]` output exposed the formatting defect; the fix awaits the service result. See `evidence/debugger.png` for the genuine debugger capture.
