// R3: product prices and the price label on the product page.

const PRICES: Record<string, number> = {
  'P-100': 1299,
  'P-200': 450,
  'P-300': 89,
};

export function fetchPrice(productId: string): Promise<number> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const price = PRICES[productId];
      if (price === undefined) {
        reject(new Error(`Unknown product ${productId}`));
      } else {
        resolve(price);
      }
    }, 50);
  });
}

export async function getPriceLabel(productId: string): Promise<string> {
  const price = await fetchPrice(productId);
  return `EGP ${price}`;
}
