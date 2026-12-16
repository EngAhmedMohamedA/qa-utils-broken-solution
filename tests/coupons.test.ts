import { describe, test, expect } from 'vitest';
import { applyCoupon } from '../src/coupons';

describe('applyCoupon smoke tests', () => {
  test('SAVE10 takes 10 percent off 1000', () => {
    expect(applyCoupon(1000, 'SAVE10')).toBe(900);
  });

  test('SAVE20 takes 20 percent off 1000', () => {
    expect(applyCoupon(1000, 'SAVE20')).toBe(800);
  });

  test('WELCOME50 never takes the total below 0', () => {
    expect(applyCoupon(30, 'WELCOME50')).toBe(0);
  });
});
