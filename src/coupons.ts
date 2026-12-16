// R1: coupon codes used at checkout.

type Coupon =
  | { kind: 'percent'; value: number }
  | { kind: 'amount'; value: number };

const COUPONS: Record<string, Coupon> = {
  SAVE10: { kind: 'percent', value: 10 },
  SAVE20: { kind: 'percent', value: 20 },
  WELCOME50: { kind: 'amount', value: 50 },
};

export function applyCoupon(total: number, code: string): number {
  const normalizedCode = code.trim().toUpperCase();
  const coupon = COUPONS[normalizedCode];
  if (coupon === undefined) {
    throw new Error(
      `Unknown coupon code: expected one of ${Object.keys(COUPONS).join(', ')} but received ${code}`,
    );
  }
  if (coupon.kind === 'percent') {
    return Math.round(total * (100 - coupon.value)) / 100;
  }
  return Math.max(0, total - coupon.value);
}
