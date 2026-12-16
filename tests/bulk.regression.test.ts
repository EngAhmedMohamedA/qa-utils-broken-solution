import { describe, expect, test } from 'vitest';
import { bulkDiscountPercent } from '../src/bulk';

describe('bulkDiscountPercent includes both ends of each quantity range', () => {
  test.each([
    [1, 0],
    [9, 0],
    [10, 5],
    [49, 5],
    [50, 10],
  ])('returns the expected discount for a quantity of %i items', (quantity, expected) => {
    expect(bulkDiscountPercent(quantity)).toBe(expected);
  });

  test('throws a RangeError when the quantity is below one', () => {
    expect(() => bulkDiscountPercent(0)).toThrow(RangeError);
  });
});
