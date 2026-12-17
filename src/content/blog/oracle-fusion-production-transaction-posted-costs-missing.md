---
title: "Oracle Fusion production transaction posted but costs are missing"
description: "Trace the production transaction through the transfer to Costing and the downstream costing status."
pubDate: 2026-11-02
module: "Manufacturing"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Manufacturing", "Costing", "Cost Management", "Production Transactions"]
---

1. Confirm the exact operation, material, resource, or completion transaction posted and capture its reference and transaction date. Check the applicable **Transfer Transactions from Production to Costing** request and review the log for selected organizations and errors.
2. Once the transaction is transferred, follow its processing in Cost Management with the costing owner. Document whether it is missing from the transfer or present with an unresolved cost-processing issue. Compare with a known completed transaction for the same plant.
3. Verify the intended transaction is visible and processed in Costing before attempting another production transaction.

## Identify the system that still holds the transaction

- **The operator reported completion but no production transaction exists.** Use work order history to confirm posted output and resource or material transactions. Resolve missing or pending production reporting before investigating the transfer to Costing.
- **Production transaction exists and transfer did not pick it up.** Match the plant, transaction date, and source reference to the **Transfer Transactions from Production to Costing** request and output. Confirm whether the run included the relevant scope and whether it recorded an error.
- **Costing received the transaction and still shows unprocessed cost.** Inspect the affected Cost Management transaction and error. Preserve its production reference and check the applicable cost organization, book, and processing status with the costing owner. Verify which step resolved the issue before assuming that the cost appeared because of another production event.

## Official Oracle Documentation

- [Production transaction history](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/review-production-transaction-history.html)
- [Transfer Transactions from Production to Costing](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/faspc/cst-transfer-transactions-from-production-to-costing.html)
