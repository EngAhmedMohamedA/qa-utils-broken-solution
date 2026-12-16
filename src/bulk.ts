// R2: bulk discount by quantity.

export function bulkDiscountPercent(quantity: number): number {
  if (quantity < 1) {
    throw new RangeError(`bulkDiscountPercent failed: expected a quantity of at least 1 but received ${quantity}`);
  }
  if (quantity >= 50) {
    return 10;
  }
  if (quantity >= 10) {
    return 5;
  }
  return 0;
}
