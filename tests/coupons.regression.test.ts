import { describe, expect, test } from 'vitest';
import { applyCoupon } from '../src/coupons';

describe('applyCoupon handles coupon codes consistently', () => {
  test('applies SAVE10 when the code is lowercase', () => {
    expect(applyCoupon(1000, 'save10')).toBe(900);
  });

  test('applies SAVE10 when the code has surrounding spaces', () => {
    expect(applyCoupon(1000, ' SAVE10 ')).toBe(900);
  });

  test('explains an unknown coupon code and includes the received code', () => {
    expect(() => applyCoupon(1000, 'NOPE')).toThrow(/expected.*received.*NOPE/i);
  });
});
