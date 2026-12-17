---
title: "Oracle Fusion sales order import succeeded but the order is missing"
description: "Trace file or API processing down to the individual source order and its import message."
pubDate: 2026-11-24
module: "Order Management"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "Order Import", "FBDI", "REST API", "26C"]
---

1. Record the source system, original order reference, and import method. For a file load, distinguish the file or interface load from order import. Inspect the relevant scheduled processes and output for row-level errors. For REST, inspect the response and resulting record for the same reference.
2. Search Manage Orders with the source reference and appropriate filters. Check whether the order was imported in Draft or remains in an error state. Review mappings and validation messages for the affected record, such as an unresolved item or customer reference.
3. Correct the rejected input and follow the import method's supported retry. Confirm one order exists under the source reference before replaying a batch.

## What a successful import request can mean

- **File loaded, business order rejected.** A successful interface load establishes that the data reached staging. Open the order import output or error report for the source order and source line, and check the first failed validation. A missing item mapping and a missing ship-to reference require distinct corrections.
- **Order exists in Draft.** Search the original source key without a narrow date or status filter. If draft is the configured import outcome, submit the existing draft through the supported flow when appropriate. If the draft is locked after submission, use the locked-order recovery guidance for that record.
- **Order exists under a different display number.** Reconcile the source system and source document identifiers with the Fusion order number. Check both before retrying a batch, including sibling orders that imported successfully.

## Official Oracle Documentation

- [Import orders into Order Management](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faiom/import-orders-into-order-management.html)
- [26C sales order import error reporting](https://docs.oracle.com/en/cloud/saas/readiness/scm/26c/order26c/26C-order-mgmt-wn-f46528.htm)
