---
title: "Oracle Fusion work order is completed but will not close"
description: "Inspect the work order status and close-process results before resolving remaining production exceptions."
pubDate: 2026-11-03
module: "Manufacturing"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Manufacturing", "Work Order Close", "Period Close", "Costing"]
---

1. Find the work order and review the operations, quantities completed, and production transaction history. Confirm the current status and whether the intended close process selected the order.
2. Review the close scheduled process output or displayed validation. If the error points to pending or incomplete production activity, identify the specific transaction and reconcile it with what happened on the floor. Avoid assuming all close errors have the same cause.
3. After the applicable correction, confirm the work order reaches Closed status and check for any separate inventory or costing follow-up indicated by the process.

## Follow the close output for the specific order

- **Close run succeeded and the work order is still Completed.** Verify the scheduled request selection criteria and search its output for the actual work order. A successful run may have selected a different organization, date range, or set of orders.
- **The requested order was selected and failed validation.** Capture the specific validation, then match it to the relevant operation, production transaction, or pending inventory movement. Confirm the posted and open quantities rather than adding a completion just to change the status.
- **Period close still flags completed work orders.** Reconcile the work order's effective status and period with Costing. Verify the selected production close processed the intended order before asking the accounting owner to reassess the period.

## Official Oracle Documentation

- [Close work orders](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/faumf/how-you-close-work-orders.html)
- [Review production transaction history](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/review-production-transaction-history.html)
