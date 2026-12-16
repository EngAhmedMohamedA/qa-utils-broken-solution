import { describe, expect, test } from 'vitest';
import { getPriceLabel } from '../src/prices';

describe('getPriceLabel displays the fetched product price', () => {
  test('resolves the exact price label for P-100', async () => {
    const label = await getPriceLabel('P-100');
    expect(label).toBe('EGP 1299');
  });

  test('rejects when the price service does not know the product', async () => {
    await expect(getPriceLabel('P-999')).rejects.toThrow('Unknown product P-999');
  });
});
