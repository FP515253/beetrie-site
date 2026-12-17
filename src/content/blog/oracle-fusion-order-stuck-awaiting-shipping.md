---
title: "Oracle Fusion sales order stuck in Awaiting Shipping"
description: "Find the affected fulfillment task, verify ship confirmation, and check the response that updates Oracle Fusion Order Management."
pubDate: 2026-12-12
module: "Order Management"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "Awaiting Shipping", "Shipping", "DOO", "Troubleshooting"]
faq:
  - question: "What should I check first when a sales order stays in Awaiting Shipping?"
    answer: "Verify whether Shipping confirmed the affected fulfillment line and quantity. This directs the investigation either to warehouse execution or to the shipment response that updates Order Management."
  - question: "Which process updates Order Management when shipment is confirmed but status stays Awaiting Shipping?"
    answer: "For the documented confirmed-but-not-updated scenario, check the run and output of Process Responses from Order Fulfillment."
---

**Verify whether Shipping confirmed the affected fulfillment line and quantity.** That check directs the investigation to warehouse execution or to the response that updates Order Management.

1. **Find the affected fulfillment line.** From the order's fulfillment view, capture the line number, fulfillment organization, quantity, orchestration process, and current task. Check for an active hold, wait condition, or error on the line.
2. **Match the shipment line.** In Shipping or the integrated warehouse management system, match the shipment line to the order line, including split lines and partial quantities. If shipment has yet to be confirmed, follow the actual warehouse status. For instance, a backordered quantity needs investigation at the allocation or picking step.
3. **Check the return response if shipment is confirmed.** Verify confirmation time and quantity and review the applicable response or interface errors. For the Oracle-documented confirmed-but-not-updated scenario, check the run and output of **Process Responses from Order Fulfillment**. Have an authorized operator run the documented process where applicable and review its result.
4. **Handle a task error separately.** Review the underlying orchestration message. Correct the source data or downstream problem, then use the supported recovery action appropriate to the task or order. Check the relevant downstream document before replaying a message or starting another shipment.
5. **Confirm the line progressed.** Match the shipped quantity in both applications and verify the next configured task. An open quantity may legitimately remain in a shipping status after a partial shipment.

## Four situations with the same Awaiting Shipping status

- **The line was released to the warehouse but has an open pick.** Follow the actual warehouse status and outstanding quantity. A warehouse task waiting on stock, pick confirmation, or staging needs that step completed before a shipment response is expected.
- **The shipment is confirmed and Oracle Inventory shows a failed issue.** Read the pending transaction error and reconcile item, staging source, lot or serial, and quantity. A failed inventory decrement and a missing Order Management response are different points of failure. For a negative-balance message, see our [Inventory guide](/blog/oracle-fusion-negative-inventory-balances-not-allowed/).
- **The shipment and issue are complete but the line hasn't advanced.** Check the response for the confirmed line and quantity, and whether the orchestration task was waiting for it. Look for an overlapping order revision or response error—if you encounter `DOO-2685447`, see our [DOO-2685447 fulfillment wait-step guide](/blog/oracle-fusion-doo-2685447-fulfillment-line-not-on-wait-step/). Use the documented process appropriate to the fulfillment integration. A direct-ship response can use a different event from the warehouse shipment path.
- **The line was partially shipped.** If confirmation was for only 6 of 10 units, check the fulfillment split and confirm which 4 remain open before trying to recover the already shipped quantity.

## Drop-ship order stays Awaiting Shipping after supplier ASN

When a supplier advance shipment notice (ASN) was created for a drop-ship order yet the sales order stays in **Awaiting Shipping**:

1. **Match the ASN line and PO schedule to the sales fulfillment line**: Confirm the ASN references the exact purchase order schedule linked to the affected fulfillment line.
2. **Check transmission, revisions, and partial shipments**: Verify whether shipment details were sent to Order Management, whether an active order revision blocked processing, and whether only part of the line shipped.
3. **Verify recovery and handle `DOO-2685447`**: Run Oracle's documented ASN recovery path on the affected quantity and confirm the expected shipment progress. If the response rejects with `DOO-2685447`, follow the [DOO-2685447 wait-step diagnostic guide](/blog/oracle-fusion-doo-2685447-fulfillment-line-not-on-wait-step/).

**Capture for escalation.** Order and fulfillment line, shipment line, expected and confirmed quantities, event timestamps, active task, error text, and relevant process request ID.

## Official Oracle Documentation

- [Oracle confirmed shipment troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faiom/fix-an-order-status-that-doesn-t-update-to-shipped.html)
- [Oracle drop-ship ASN recovery guidance](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faiom/recover-an-advance-shipment-notice.html)
- [Oracle order diagnostics](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faiom/use-diagnostics-to-troubleshoot-sales-orders.html)
