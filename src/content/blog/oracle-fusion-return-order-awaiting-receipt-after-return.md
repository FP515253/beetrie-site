---
title: "Oracle Fusion return order is awaiting receipt after the item came back"
description: "Match the receiving transaction to the return fulfillment line and check whether the receipt confirmation reached Order Management."
pubDate: 2026-11-19
module: "Order Management"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "RMA", "Return Orders", "Receiving"]
---

1. Capture the return material authorization (RMA) and return line, receipt organization, expected quantity, and configured return type. Match to Receiving by the original return reference and confirm the transaction and quantity posted.
2. If the receipt exists, review the documented RMA receipt-confirmation troubleshooting steps and any interface errors. If there is no matching receipt, locate the actual receipt or warehouse activity before making a second entry.
3. Confirm the return line advances to the next configured step. Where applicable, verify the credit referral or document separately.

## Separate receiving from the return workflow

- **Warehouse received goods against a different document.** Match the recorded receipt to the RMA and return fulfillment line. A miscellaneous receipt or receipt against another line can increase stock without satisfying the return order.
- **The return was received in part.** Compare expected, received, and open quantities in the same unit. Inspect split return lines and verify any inspection or delivery requirement in the receipt routing.
- **Correct receipt exists but Order Management still waits.** Trace the receipt confirmation and its processing for that return line. Capture the receiving transaction and any message error. Check that the next configured return task advanced and that any credit is associated with the same return quantity.

## Official Oracle Documentation

- [Oracle return order processing](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faiom/guidelines-for-processing-return-orders.html)
- [RMA receipt confirmation troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famli/send-receipt-confirmation-troubleshooting-for-rma-receipts.html)
