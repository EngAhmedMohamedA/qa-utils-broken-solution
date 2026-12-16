import { describe, test, expect } from 'vitest';
import { bulkDiscountPercent } from '../src/bulk';

describe('bulkDiscountPercent smoke tests', () => {
  test('a single item gets no bulk discount', () => {
    expect(bulkDiscountPercent(1)).toBe(0);
  });

  test('20 items get 5 percent', () => {
    expect(bulkDiscountPercent(20)).toBe(5);
  });

  test('100 items get 10 percent', () => {
    expect(bulkDiscountPercent(100)).toBe(10);
  });
});
