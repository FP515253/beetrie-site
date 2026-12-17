---
title: "Oracle Fusion sales order is stuck in Not Started or locked in Draft"
description: "Separate an order still validating, a locked new draft, and a submitted order whose fulfillment process has failed to start."
pubDate: 2026-11-18
module: "Order Management"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "Draft Orders", "Not Started", "Force Unlock", "Recover Errors"]
---

**Start with the order and line statuses and the last update time.** A new order in Draft, a submitted order with a fulfillment line in Not Started, and an orchestration task already in Error follow different recovery paths.

1. **New order in Draft with an error after submission.** Review the order messages before trying the submit action again. If a validation failed and the order is editable, correct the identified input. Check whether the original order or revision already exists in a processing state.
2. **New order remains locked in Draft.** A short lock can occur while Order Management validates a submission. If it persists, use the documented recovery for a locked draft. Oracle describes a privileged **Force Unlock** action for eligible new orders and a scheduled recovery path. Eligibility depends on the order being new and the documented timing conditions. An order revision requires its own investigation.
3. **Submitted order or line remains Not Started.** Review the first orchestration task and hold or error messages. If the error says the process did not start, check the process assignment or availability with the order administrator. For the documented recovery scenario, use the relevant **Recover Errors** options and narrow the selection to the affected order window. The release-specific instructions list eligibility criteria and timing.
4. **Task is already in Error after processing began.** Use the underlying line exception and the correct task, process, or order recovery after correcting its cause. Check whether downstream fulfillment already created a shipment or other document before resuming.

**Verify the result.** Confirm the same order and fulfillment line reached the expected next task. Save the ordered date and last-update timestamps, line and task statuses, error text, and scheduled request ID. The original order reference should still identify a single intended transaction.

## Official Oracle Documentation

- [Oracle locked or Not Started order recovery](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/fauom/unlock-draft-sales-orders.html)
- [Oracle sales order errors](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauom/fix-errors-in-sales-orders.html)
