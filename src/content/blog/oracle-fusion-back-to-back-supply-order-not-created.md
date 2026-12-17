---
title: "Back-to-back supply order or supply document is not created"
description: "Trace a missing supply order or downstream document with Manage Supply Request Exceptions and Manage Supply Lines."
pubDate: 2026-12-08
module: "Supply Chain Orchestration"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Back-to-Back", "Supply Request Exceptions", "Manage Supply Lines"]
faq:
  - question: "Which page should I check when no back-to-back supply order exists vs. when the downstream PO/WO is missing?"
    answer: "Use Manage Supply Request Exceptions if Oracle received a supply request without creating a supply order. Use Manage Supply Lines when the supply order exists and the downstream buy, make, or transfer document is missing."
---

**Locate the last record that exists.** Use Manage Supply Request Exceptions if Oracle received a request without creating a supply order. Use Manage Supply Lines when the order exists and the downstream document is missing.

1. **Confirm the request was sent.** Record the originating application and reference, item, destination organization, requested quantity, need-by date, and expected supply type. If there is no request in Orchestration, review the source process or interface first.
2. **Open Manage Supply Request Exceptions when there is no supply order.** Search by the source reference and read the error. If it points to sourcing, check the recommended source or missing setup for this item and destination. For a waiting back-to-back request with no sourcing recommendation, check the applicable Global Order Promising setup and time fence described in Oracle's guide.
3. **Open Manage Supply Lines when the supply order exists.** Inspect the supply line, message, and downstream reference. For buy, check supplier, site, agreement, or buyer setup if the error identifies it. For make, check the applicable work definition if Manufacturing rejected the request. For transfer, validate the source and destination and the specific reported problem.
4. **Correct the cause and use the documented recovery for that exception.** If Oracle marks the request as recoverable, resubmit it from the appropriate exception workflow after correction. If the exception persists, inspect the returned message and check whether the downstream document exists before another attempt.
5. **Verify the complete handoff.** Confirm the supply line carries the intended document and the next application can reconcile item, quantity, and dates to the original request.

## Choose the diagnostic page by the last document that exists

- **There is no request in Orchestration.** Find the originating line or scheduled process. Confirm that it recommended and sent the intended supply type, including the source request ID. An order line that is still waiting for scheduling may have no supply request to recover.
- **There is a request exception and no supply order.** Review the exact error on Manage Supply Request Exceptions. For example, Oracle documents a missing default buyer for some supply creation cases. Fix the data appropriate to the initiating flow and check that the request is recoverable before resubmission.
- **There is a supply order and no purchase, make, or transfer document.** Follow the line and the target application's response. A buy request with a sourcing problem, a make line without an applicable work definition, and a transfer with an invalid source need different owners.
- **The downstream document exists and the source still seems stuck.** Match the active line and returned reference, confirm the document status, and inspect the return response. Replaying creation risks a duplicate if the missing checkpoint is the response.

**Capture for escalation.** Original request and fulfillment reference, supply order and supply line if present, buy/make/transfer type, exact exception, and any purchasing, manufacturing, or transfer document number.

## Official Oracle Documentation

- [Oracle flow troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
- [Supply request exceptions and recovery](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/supply-request-exceptions.html)
