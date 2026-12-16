import { describe, test, expect } from 'vitest';
import { fetchPrice, getPriceLabel } from '../src/prices';

describe('prices smoke tests', () => {
  test('fetchPrice returns the price of P-100', async () => {
    expect(await fetchPrice('P-100')).toBe(1299);
  });

  test('the price label starts with the currency', async () => {
    const label = await getPriceLabel('P-100');
    expect(label.startsWith('EGP ')).toBe(true);
  });
});
