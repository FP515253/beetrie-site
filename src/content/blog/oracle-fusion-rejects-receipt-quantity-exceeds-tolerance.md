---
title: "Oracle Fusion rejects a receipt because the quantity exceeds tolerance"
description: "Work out why a purchase order receipt exceeds tolerance and reconcile the remaining quantity, unit, and prior receipt history before retrying."
pubDate: 2026-11-10
module: "Procurement"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Receiving", "Receipt Tolerance", "UOM", "Troubleshooting"]
---

**Check the purchase order schedule and the cumulative quantity in the receiving unit.** The error may appear on direct entry, an inbound shipment, or a partner receipt submission. Verify the effective tolerance and whether the configured action rejects, warns, or permits the receipt.

- **A receipt exceeds the remaining quantity.** If 100 are ordered and 90 received, an attempted receipt of 15 brings the cumulative quantity to 105. The remaining 10 and any configured tolerance are the figures to confirm. Check for earlier receipts, returns, or corrections before splitting or accepting the receipt.
- **The quantity is valid for a different schedule.** Compare the PO line, shipment schedule, destination organization, and referenced shipment or advice. A supplier's delivery note can cover two schedules while the submitted receipt targets only one.
- **A partner sends quantity in a different unit.** Confirm the ordered and received UOM, conversion, and message payload. An amount entered as cases against a schedule in each can produce an unexpected attempted quantity.
- **A retry repeats a receipt that already posted.** Search receipt history or the partner's message reference before trying again. If the first receipt posted, investigate acknowledgment or status processing using the original reference.

If the supplier genuinely delivered more, coordinate with Purchasing on the accepted quantity or applicable approved change. If the attempted quantity is wrong, correct the receipt input. Verify the saved receipt's quantity and remaining amount against the same schedule.

## Official Oracle Documentation

- [Oracle Using Receiving](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/famli/using-receiving.pdf)
- [Oracle receipt advice fields](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fasrp/op-receiptadvicelines-get.html)
