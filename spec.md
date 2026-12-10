# spec.md: WHAT we are building

## Goal
Build a simple, single-page khata for a shopkeeper to record customers' udhaar and payments and see how much each customer owes.

## Features
- Add a customer with a name, phone number and udhaar limit.
- Record udhaar for a customer.
- Record a payment from a customer.
- Show every customer and their current balance.
- Show a clear message when an action is refused.
- Keep the data after the page is refreshed.

## Rules
(Use the same numbers as client-brief.md.)
- R1: A customer needs a name, a phone number and an udhaar limit in whole rupees above 0. Two customers cannot have the same phone number.
- R2: Udhaar and payment amounts must be whole rupees greater than 0.
- R3: A customer's balance is all their udhaar minus all their payments. Each customer has a separate balance.
- R4: New udhaar must not take a customer's balance above their limit. Udhaar that makes the balance exactly equal to the limit is allowed.
- R5: A payment cannot be greater than the customer's current balance.
- R6: If an action is refused, no data changes and the page shows a clear message.
- R7: Data remains available after refreshing the page.

## Edge cases
- Refuse a customer with a missing name, missing phone number, invalid limit, or a phone number already in use.
- Refuse udhaar or payment amounts that are zero, negative, or not whole rupees.
- Accept udhaar that reaches the limit exactly; refuse udhaar that would exceed it.
- Refuse a payment greater than the current balance.
- For each refused action, keep the customer's data and balance unchanged and show an understandable error.
- Keep each customer's transactions and balance separate from other customers' records.

## Not included
- Customer-facing dashboard or separate customer account.
- Login, staff/admin roles, online payments, or SMS.
- Features beyond adding customers, recording udhaar/payments, showing balances, clear refusal messages, and saving data after refresh.

## Change log
- Version 1: first version, based on the client brief (R1-R7).
