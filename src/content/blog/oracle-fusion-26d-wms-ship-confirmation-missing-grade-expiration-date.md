---
title: "Oracle Fusion WMS ship confirmation fails on grade or expiration date"
description: "Check whether an Oracle Fusion Cloud WMS ship-confirm transaction supplied required grade or expiration date attributes for the ship-from organization."
pubDate: 2026-12-17
module: "Inventory"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "WMS", "26D", "Ship Confirmation", "Grade", "Lot Expiration"]
faq:
  - question: "Why do WMS ship confirmations start failing in 26D for items that shipped cleanly before?"
    answer: "In 26D, Oracle Fusion enforces grade and lot expiration date striping attributes on WMS ship-confirm transactions whenever those attributes are applicable to the item in the ship-from organization."
  - question: "What should I reconcile before retrying a failed WMS ship-confirm message?"
    answer: "Verify shipment line status, Inventory pending transaction errors, and whether WMS captured and transmitted the exact grade and expiration date values expected in Fusion."
---

**Verify whether grade or lot expiration date applies to the item in the ship-from organization, then compare the value captured in WMS against the payload sent to Fusion.** In Oracle Fusion Cloud **26D**, WMS ship-confirm integrations fail when required inventory striping attributes (grade, expiration date, or both) are missing from the transaction for an applicable item.

For broader balance and attribute discrepancies between WMS/3PL and Oracle Inventory, also check our [WMS vs. Fusion inventory balance guide](/blog/oracle-fusion-inventory-balances-differ-wms-3pl/).

## Check attribute applicability first

1. **Inspect the item definition in the ship-from organization**: Verify whether **Grade Control** and **Lot Expiration (Shelf Life)** controls are enabled at the master or organization level.
2. **Check the lot record in Oracle Inventory**: Confirm the exact lot number on hand in the staging subinventory/locator carries a valid grade and/or expiration date.
3. **Compare an accepted vs. rejected transaction**: Without exposing production credentials or full payloads, compare the attribute fields of a working ship-confirm message against the failing transaction.

## Isolate grade vs. expiration date failures

- **Grade missing or mismatched**: Confirm WMS captured the lot grade during picking/packing and mapped it into the outbound ship-confirm message field expected by Fusion.
- **Expiration date missing or formatted incorrectly**: Confirm WMS transmitted the lot expiration date when shelf-life control is active, and verify date formatting and time zone alignment.
- **Both missing on newly enabled items**: Check whether an item master update or organization attribute change recently activated grade or shelf-life tracking on existing lots without updating WMS item/lot synchronization.

## Reconcile shipment and inventory state before retrying

1. Record the literal error message after reproducing the failure in a controlled test environment.
2. Confirm in **Shipping** and **Manage Pending Transactions** whether the shipment line remains open or partially processed so you do not duplicate a ship confirmation.
3. Correct the missing striping attribute mapping (or lot data), replay the ship-confirm transaction once, and verify both inventory decrement and shipment status update cleanly.

## Official Oracle Documentation

- [Oracle 26D grade and expiration date inventory attributes](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50241.htm)
- [Pending Transactions in Inventory Management](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famml/pending-transactions.html)
