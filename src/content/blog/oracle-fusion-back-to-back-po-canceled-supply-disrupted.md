---
title: "Oracle Fusion back-to-back purchase order was canceled or supply was disrupted"
description: "Find the original supply and demand association before choosing replacement supply."
pubDate: 2026-10-11
module: "Supply Chain Orchestration"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Back-to-Back", "Supply Disruption", "Reservations"]
---

1. In Manage Supply Lines, find the line associated with the sales order and verify the original supply document, status, and remaining demand. Check whether the source canceled, changed, or was allocated elsewhere.
2. Review the available recovery action for the line with the purchasing, manufacturing, or transfer owner. If the original supply can still cover part of the demand, reconcile that quantity before creating replacement supply.
3. Confirm the active supply reference and the reservation or demand association on the line after recovery.

## Reconcile the part of the supply that still exists

- **Original PO was canceled before receiving.** Verify that the cancellation is posted and that Orchestration received it. Review the remaining demand on its supply line before the owner chooses another source or recovery action.
- **PO was partially received before cancellation.** Match the receipt and available quantity to the same sales order demand. Keep the received and unfulfilled quantities separate so replacement supply covers only the remaining need.
- **Another order consumed the reserved supply.** Check reservations, the original work or supply order, and the demand that now owns it. Coordinate any reassignment with the parties affected by changing priority. Verify that the accepted replacement is associated with the correct sales fulfillment line.

## Official Oracle Documentation

- [Manage supply lines and disruptions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/manage-supply-lines.html)
- [Back-to-back reservations](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fauco/manage-reservations-in-back-to-back-processing.html)
