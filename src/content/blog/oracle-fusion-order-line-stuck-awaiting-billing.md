---
title: "Oracle Fusion order line is stuck in Awaiting Billing"
description: "Verify the invoice task and trace the handoff to Oracle Receivables and its return response."
pubDate: 2026-11-21
module: "Order Management"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "Awaiting Billing", "AutoInvoice", "Receivables"]
---

1. Check the affected line's ship and billing quantities and the current orchestration task. For partial shipments or split lines, match the exact quantity and line reference. Confirm whether the configured process has sent the billing request.
2. Find the corresponding invoice or Receivables interface rejection. If invoicing failed, use the actual rejection to route the issue to Receivables, billing setup, or source data. If the invoice exists, check whether Order Management received or processed the response.
3. Confirm the invoice reference and quantity on the order after recovery. Check for an existing invoice before resubmitting a billing request.

## Find the first billing checkpoint that is missing

- **No invoice request was sent.** Check the orchestration plan and the line's shipped quantity or other condition that triggers billing. A bill-only line can have a different sequence. Confirm which quantity the current task expects before sending any additional request.
- **There is a Receivables interface row but no invoice.** In Receivables, distinguish a line that AutoInvoice has yet to process from a line that AutoInvoice rejected. Map the actual rejection to the transaction source, customer or account, or other field it names. Recheck the same interface line after correction.
- **Invoice exists and the order stays in Awaiting Billing.** Verify the invoice line's order reference and quantity, then inspect the return response and the Order Management task. This branch needs response investigation. Capture the invoice number rather than creating another invoice.

## Official Oracle Documentation

- [Oracle AutoInvoice exceptions versus unprocessed lines](https://docs.oracle.com/en/cloud/saas/financials/26d/faofc/what-s-the-difference-between-autoinvoice-exceptions-and.html)
- [Troubleshoot downstream fulfillment](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faiom/troubleshoot-problems-in-downstream-fulfillment.html)
- [Monitor downstream fulfillment](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faiom/monitor-downstream-fulfillment.html)
