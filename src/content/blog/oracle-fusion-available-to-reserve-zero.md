---
title: "Available to Reserve is zero even though on-hand quantity is positive"
description: "Explain zero reservable stock by checking inventory scope, reservations, pending transactions, lot expiry, and material status."
pubDate: 2026-12-09
module: "Inventory"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "Available to Reserve", "Reservations", "Lot Expiry", "Material Status"]
faq:
  - question: "Why can Available to Transact be positive while Available to Reserve is zero?"
    answer: "Start with the selected lot's expiration date and material status as well as reservation restrictions on the source subinventory or locator. A nearby lot may be usable while the requested lot is not reservable."
---

**Compare all three quantities for the same inventory scope.** Positive on-hand with zero availability commonly leads you to reservations, pending transactions, or eligibility restrictions.

1. **Match the scope.** Check item, organization, unit of measure, and the subinventory, locator, lot, revision, or other attributes applicable to the request. Compare like-for-like quantities.
2. **If both availability values are zero, check commitments and pending work.** Review Manage Reservations and Picks and Pending Transactions. Match each record to the inventory in question and identify the source document. A valid commitment may explain the difference.
3. **If stock is available to transact but availability to reserve is zero, check reservability.** Verify whether the lot has expired and whether lot, subinventory, or locator material status allows reservation. Check the applicable item and subinventory setup.
4. **If availability is positive but the specific reservation fails, check the transaction.** Capture its error and verify that the demand and selected source use the expected organization, quantity, and attributes. For a pick release issue, also check relevant picking restrictions and rules.
5. **Recheck after the appropriate correction.** If a pending transaction has an error, correct the cause and process the affected row through the supported workflow. If a reservation or status is intentional, coordinate with its owner before changing it. Repeat the same scoped availability inquiry and verify the intended transaction can proceed.

## Three checks that separate stock from reservability

- **Both availability values are zero.** If 40 are on hand and 40 are tied to a reservation for another order, the physical balance and the zero availability can both be correct. Find the demand linked to the reservation. If there is a pending issue instead, get the exact error and confirm whether the source movement already happened before resolving it.
- **Available to Transact is positive and Available to Reserve is zero.** Start with the selected lot's expiration and material status and the reservation restrictions on the source subinventory or locator. A nearby lot can be usable while the lot specified on the request is ineligible.
- **Availability is positive but the reservation or pick still fails.** Compare the inquiry scope to the demand's ship-from organization and its specific source restrictions. Check whether the pick rule expects a prior reservation. If the transaction says a balance would go negative, compare its exact decrement and source with the [negative inventory balances guide](/blog/oracle-fusion-negative-inventory-balances-not-allowed/).

**Capture for escalation.** All three displayed quantities, item and organization, relevant storage attributes and unit, pending transaction or reservation references, and the exact failure message. Include the inquiry timestamp if figures are changing.

## Official Oracle Documentation

- [Oracle availability troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famml/available-to-reserve-and-available-to-transact-values.html)
- [Oracle Pending Transactions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famml/pending-transactions.html)
