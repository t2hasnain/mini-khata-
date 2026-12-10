# tasks.md: small steps in order

- [x] Task 1 (R1): Implement customer creation in `logic.js`, including required fields, a positive whole-rupee limit, and duplicate-phone refusal. Check: run T3 and try adding a valid customer and customers with missing fields or an invalid limit.
- [x] Task 2 (R2, R3): Implement udhaar and payment recording with positive whole-rupee amount validation and per-customer balance calculation. Check: run T1, T2, T4, and T8.
- [x] Task 3 (R4): Enforce each customer's udhaar limit. Check: run T5 and T6; confirm exactly-at-limit udhaar succeeds and one rupee over is refused.
- [x] Task 4 (R5): Refuse payments greater than the customer's current balance. Check: run T7 and confirm the balance does not change.
- [x] Task 5 (R6): Ensure every refused action returns a clear error and makes no data changes. Check: run T6 and T7 and inspect the error results and balances.
- [x] Task 6 (R1-R6): Build the single-page shopkeeper interface in `index.html` and `ui.js` for adding customers, recording udhaar/payments, showing all balances, and displaying errors. Check: use the page by hand for each action and rejection case.
- [x] Task 7 (R7): Save and load khata data with `localStorage`. Check: add a customer and transactions, refresh the page, and confirm the data and balances remain.
- [x] Task 8 (R1-R7): Run the full provided test suite and complete the manual checks. Check: all T1-T8 pass, and the page still works after refresh.
