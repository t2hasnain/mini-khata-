# plan.md: HOW we will build it

## Files
- `index.html`: the single shopkeeper-facing page and form structure.
- `logic.js`: customer and transaction rules; it does not read or change the page or browser storage.
- `ui.js`: handles form submissions, displays customers/balances and messages, and saves/loads data with `localStorage`.
- `tests.html`: page for running the tests.
- `tests.js`: the provided T1-T8 tests; add tests only when the assignment's client change is provided.
- `test-tool.js`: provided test helpers; do not change it.

## Data
- Keep each customer as a record with `name`, `phone`, `limit`, and a list of transactions.
- Each transaction records its type (`udhaar` or `payment`), whole-rupee `amount`, and `date`.
- Calculate a customer's balance from their own transactions: total udhaar minus total payments. Do not store a separate balance that could disagree with the transactions.
- `createKhata(savedData)` accepts saved data when available, and `getData()` returns the data the UI should save.
- The UI saves the returned data as JSON in browser `localStorage` and loads it when the page starts. This keeps data in that browser; it does not sync between devices.

## Functions
- `createKhata(savedData)`: creates the khata rules object and can load previously saved data.
- `addCustomer({ name, phone, limit })`: validates required customer fields, a positive whole-rupee limit, and unique phone number (R1).
- `addUdhaar(phone, amount, date)`: validates a positive whole-rupee amount (R2), applies the limit rule (R4), and records udhaar for that customer (R3).
- `addPayment(phone, amount, date)`: validates a positive whole-rupee amount (R2), rejects an amount greater than the balance (R5), and records the payment (R3).
- `getBalance(phone)`: returns that customer's total udhaar minus total payments (R3).
- `getData()`: returns customer and transaction data for persistence (R7).
- The three `add` functions return `{ ok: true }` on success or `{ ok: false, error: "clear message" }` on refusal (R6). A refusal must not change data.
- `ui.js` calls these functions and renders their results; business rules stay in `logic.js`.

## How we will test
- Open `tests.html` in a browser and run the provided T1-T8 tests for R1-R6.
- Check the page by hand: add a customer, record udhaar, receive a payment, and confirm the shown balance.
- Try a duplicate phone number, invalid amount, udhaar above the limit, and payment above the balance; confirm each is refused, the balance is unchanged, and a clear message appears.
- Refresh the page and confirm the same customers, transactions, and balances remain (R7).
