---
title: "Oracle Fusion back-to-back supply arrived but the sales order has no reservation"
description: "Trace the supply line and receipt or completion to the intended sales order's reservation."
pubDate: 2026-10-10
module: "Supply Chain Orchestration"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Back-to-Back", "Reservations", "Receiving", "Purchase Orders"]
---

1. Match the sales order fulfillment line, supply order line, PO schedule, receipt/delivery event, and downstream supply document. Verify the quantity actually received or completed and the fulfillment organization.
2. Inspect the reservation associated with the demand and the supply source. Determine whether it still references incoming PO supply, eligible on-hand stock, or a different line. Review supply or reservation exceptions if the expected transition did not progress.
3. Confirm that the intended sales order has the correct reserved quantity and on-hand source after recovery.

## Receipt-to-reservation timeline

When a back-to-back purchase order is received yet the sales order reservation still points to the PO instead of on-hand inventory, reconcile received, delivered, and reserved quantities across the exact item and organization:

| Stage | Physical / Receiving State | Expected Reservation Source | What to Check if Stale |
| --- | --- | --- | --- |
| **1. Receipt only** | Goods received at dock; **Deliver** to inventory not yet posted | **Purchase Order** (incoming supply) | Normal until put-away/delivery completes; inspect receiving routing |
| **2. Partial delivery** | Example: 6 of 10 units delivered to inventory; 4 remain on PO | **6 On-Hand** + **4 Purchase Order** | Reconcile received vs. delivered vs. reserved split quantities |
| **3. Completed delivery** | All 10 units delivered to usable inventory | **On-Hand Inventory** | Capture supply order/reservation linkage and exceptions before manual reservation |

## Check the stock event and the reservation separately

- **Receipt was recorded but it has yet to reach usable inventory.** Check routing, destination organization, and quantity delivered. Compare the received quantity with the quantity ready to serve the assigned order.
- **Stock exists and the reservation still references incoming supply.** Compare the original supply order and PO schedule with the receipt/delivery event. Verify whether the expected source transition or reservation update reached the line, and capture any supply orchestration exceptions before attempting another reservation.
- **A different fulfillment line owns the quantity.** Match the split or revised demand identifiers and item attributes. Check whether only part of the supply arrived, or whether another demand already has a valid reservation. Resolve the linkage before creating a separate reservation.

## Official Oracle Documentation

- [Manage back-to-back reservations](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fauco/manage-reservations-in-back-to-back-processing.html)
- [How back-to-back fulfillment works](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faims/how-back-to-back-fulfillment-works.html)
- [Supply line details](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/manage-supply-lines.html)
