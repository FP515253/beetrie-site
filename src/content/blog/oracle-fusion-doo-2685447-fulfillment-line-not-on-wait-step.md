---
title: "Oracle Fusion DOO-2685447 — the fulfillment line isn’t on a wait step"
description: "Diagnose why Order Management rejects a fulfillment update with DOO-2685447 by matching the response to the fulfillment line and active orchestration task."
pubDate: 2026-12-17
module: "Order Management"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "DOO-2685447", "Awaiting Shipping", "Orchestration", "Troubleshooting"]
faq:
  - question: "What does error DOO-2685447 mean in Oracle Fusion Order Management?"
    answer: "DOO-2685447 indicates that Order Management received a fulfillment response or update for a fulfillment line whose orchestration process is not currently paused at a matching wait step."
  - question: "Should I immediately rerun Process Responses from Order Fulfillment when DOO-2685447 occurs?"
    answer: "Not before checking the active orchestration task and line splits. If the task already advanced or an order revision is active, resending the response fails again or targets the wrong state."
---

**Match the incoming fulfillment response to the exact fulfillment line, split line, and active orchestration task before choosing a recovery action.** Error `DOO-2685447` indicates that Order Management received a response (such as a shipment or compliance update) when the target fulfillment line was not sitting on the corresponding wait step.

If your order status remains stuck in **Awaiting Shipping**, pair this check with our [Awaiting Shipping recovery guide](/blog/oracle-fusion-order-stuck-awaiting-shipping/).

## Capture the correlation context first

Before replaying any interface or orchestration action, collect four facts from the order and response log:

1. **Response timestamp and payload type**: Note when the shipment, direct-ship, or trade compliance response arrived and which fulfillment line ID it references.
2. **Fulfillment line and split number**: Confirm whether partial shipping or backordering split the original line into child fulfillment lines (for example, `1-1` and `1-2`).
3. **Active orchestration task and status**: Open the orchestration plan for the affected fulfillment line and check which step is currently active, paused, or errored.
4. **Order revision state**: Verify whether a sales order revision or change order was in progress or pending submission at the response timestamp.

## Compare the three DOO-2685447 scenarios

| Scenario | Orchestration State at Response Time | Root Cause | Appropriate Next Step |
| --- | --- | --- | --- |
| **1. Task is awaiting the response** | Task sits on an earlier wait or line status is misaligned with the incoming event | Response arrived for a different step or wrong fulfillment split | Match the response key to the exact line split and confirm which step is waiting |
| **2. Order revision is active** | Change order or revision locked/altered orchestration while shipment occurred | Response cannot apply while revision processing owns the line | Allow the revision to finish or resolve the change error, then evaluate the line state |
| **3. Task already advanced** | Line already moved past Shipment to Awaiting Billing or Closed | Duplicate or late response after fulfillment already progressed | Confirm downstream shipment/billing records exist; discard duplicate rather than replaying |

## Recover and verify single progression

1. Have an authorized Order Management administrator inspect any genuinely errored orchestration task and review the detailed message before triggering task recovery.
2. If an order revision blocked the update, confirm the revision completed and check whether **Process Responses from Order Fulfillment** is required for the remaining un-updated shipment.
3. Verify that the fulfillment line advances **once**, the shipped quantity matches Shipping or the external WMS, and no duplicate billing or shipment event was triggered.

## Official Oracle Documentation

- [Oracle guidance on fulfillment responses and shipment status](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faiom/fix-an-order-status-that-doesn-t-update-to-shipped.html)
- [Use diagnostics to troubleshoot sales orders](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faiom/use-diagnostics-to-troubleshoot-sales-orders.html)
