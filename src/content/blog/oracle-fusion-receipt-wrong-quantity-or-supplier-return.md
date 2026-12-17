---
title: "Oracle Fusion receipt has the wrong quantity or needs a supplier return"
description: "Use Receiving history to select the appropriate correction or return and verify the resulting quantity."
pubDate: 2026-11-11
module: "Procurement"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Receiving", "Receipt Corrections", "Supplier Returns"]
---

1. Locate the source PO schedule and receipt line. Check the original quantity, unit of measure, and subsequent inspect, deliver, correct, or return transactions. Identify whether the recorded quantity was wrong or goods are physically going back to the supplier.
2. Follow the supported correction or return process for the transaction and its routing. Coordinate with the invoice or inventory owner when the receipt is matched or material has already moved.
3. Confirm the corrected receipt or return in transaction history and reconcile the remaining quantity against the PO schedule.

## Choose a correction against the transaction that is wrong

- **Receiver keyed 12 instead of 10.** Find the original receipt and related delivery transactions. Determine the supported correction against that receipt history. If 12 were already delivered and 2 were consumed, reconcile the stock position before reducing the quantity.
- **Goods were received accurately and now go back to the supplier.** Use the applicable return transaction against the original receipt or delivered material. Track the resulting receipt and order quantities and coordinate with the buyer if a replacement is expected.
- **Invoice was matched to the original receipt.** Record which invoice and receipt lines are affected and involve the matching owner before correction. Verify that the physical movement, receipt history, and invoice handling agree after the change.

## Official Oracle Documentation

- [Using Receiving, see corrections and returns](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famli/using-receiving.pdf)
