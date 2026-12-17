---
title: "Oracle Fusion purchase order does not appear in Receiving"
description: "Check whether the selected ship-to organization has an eligible open quantity for the purchase order schedule."
pubDate: 2026-11-12
module: "Procurement"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Receiving", "PO Schedule", "Ship-To Organization"]
---

1. Check the PO schedule, approval and closure status, ship-to organization, destination type, expected receipt date, and open quantity. Compare those details with the Receiving page filters and the receiver's data access.
2. If stock was already received, review receipt history, returns, and corrections. Where an external warehouse handles receipts, trace the receipt advice and partner confirmation against the same PO schedule.
3. Verify that the receiver can see the correct open schedule or that the existing receipt explains why no quantity is due.

## Match the shipment schedule rather than the PO header

- **PO is open but one schedule has no open quantity.** Check schedule-level order, receipt, return, correction, and closure history. A PO with several schedules can show an open header even if the schedule you selected is fully received or closed for receiving.
- **Schedule is visible in one inventory organization only.** Match the ship-to organization and receipt routing to the page and role in use. Compare the schedule and expected shipment line numbers before changing the search or supplier.
- **Receipt exists but stock hasn't reached its destination.** Inspect receipt, inspection, and delivery or put-away history for the configured routing. Verify the pending step and confirm the delivered quantity before creating another receipt.

## Official Oracle Documentation

- [Using Receiving, see expected shipment lines and receipts](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famli/using-receiving.pdf)
