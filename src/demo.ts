// Reproduces the three bug reports. Run with: npm run demo
import { bulkDiscountPercent } from './bulk';
import { getPriceLabel } from './prices';
import { applyCoupon } from './coupons';

console.log('Bulk discount for 9 items:', bulkDiscountPercent(9), '%');
console.log('Bulk discount for 10 items:', bulkDiscountPercent(10), '%');
console.log('Bulk discount for 50 items:', bulkDiscountPercent(50), '%');

const label = await getPriceLabel('P-100');
console.log('Price label for P-100:', label);

console.log("applyCoupon(1000, 'SAVE10'):", applyCoupon(1000, 'SAVE10'));
console.log("applyCoupon(1000, 'save10'):", applyCoupon(1000, 'save10'));
