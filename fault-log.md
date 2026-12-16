# Fault log

Each mutation was seeded alone, its targeted Vitest file was run, and the source file was restored with `git restore` before proceeding.

| Seeded fault | Test predicted to fail | Test that failed | Result |
| --- | --- | --- | --- |
| Coupon lookup uppercases the code but does not trim it | `applies SAVE10 when the code has surrounding spaces` | `applies SAVE10 when the code has surrounding spaces` | Killed; received the explicit unknown-coupon error for ` SAVE10 ` |
| Change the 10-item threshold from `>= 10` to `> 10` | 10-item row in the bulk `test.each` table | `returns the expected discount for a quantity of 10 items` | Killed; expected 5, received 0 |
| Remove `await` from `fetchPrice` | `resolves the exact price label for P-100` | `resolves the exact price label for P-100`; unknown product rejection test also failed | Killed; expected `EGP 1299`, received `EGP [object Promise]` |
| Change the 50-item threshold from `>= 50` to `> 50` (additional realistic boundary fault) | 50-item row in the bulk `test.each` table | `returns the expected discount for a quantity of 50 items` | Killed; expected 10, received 5 |

Mutation score: 4/4 (100%). All seeded source changes were reverted; no mutation remains in the working tree.
