## What

Fix coupon code normalization and unknown-code errors, include quantity 10 in the bulk discount range, and await the asynchronous price lookup before formatting its label. Add regression tests for all three reports and both bulk-discount boundaries.

## Why

The starter smoke tests passed while valid coupon inputs could crash, quantity 10 received the wrong discount, and the product price label displayed a Promise instead of the fetched amount.

## How tested

- `npm test -- --reporter=verbose` — 19 tests passed.
- `npm run demo` — outputs the expected 5% discount for 10 items, `EGP 1299`, and accepts lowercase `save10`.
- Seeded four faults one at a time; each was killed by its predicted test and restored with `git restore`. See `fault-log.md`.
- Compared the changes with `REQUIREMENTS.md`; the existing starter tests and requirements were not edited.

## AI use

OpenAI ChatGPT helped analyze the assignment, write the regression tests and source fixes, and prepare the debugging and fault-log notes. The changes were checked against `REQUIREMENTS.md`; the regression tests were run against the original behavior and the fixed code, and four seeded faults were run and restored. Review the diff before merge.

## Review status

Pending creation of the GitHub pull request and a real review by another person.
