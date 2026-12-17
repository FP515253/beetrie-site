---
title: "Oracle Fusion blanket purchase agreement is not sourced to a requisition"
description: "Review agreement eligibility and the requisition line's item, unit of measure, dates, and business context."
pubDate: 2026-11-14
module: "Procurement"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Blanket Purchase Agreement", "BPA", "Sourcing"]
---

1. Compare the requisition line to the expected source agreement and line. Check agreement and line status, effective dates, supplier and site, business-unit access, and the item's unit of measure or category where applicable.
2. Confirm how the line is sourced and how the agreement is configured. If the agreement is already attached but the PO has not been created, move to automated order creation checks for the buyer, agreement options, and the applicable process.
3. Verify that the test requisition resolves to the intended source document and, for automatic creation, that the corresponding PO line references it.

## Use the requisition line to test the agreement

- **Expected agreement never appears.** Match the item or category, eligible agreement line, unit, supplier site, currency where applicable, dates, business-unit access, and agreement status. Compare against a requisition that successfully used the same agreement.
- **A different agreement is sourced.** Review the selected document's line and applicability alongside the intended one. Identify which sourcing choice or context caused the difference before changing an agreement used by other buyers.
- **Agreement appears but no PO is created.** The source selection succeeded. Check automatic creation eligibility and the agreement's grouping option. For a requisition intended for manual processing, verify the buyer queue and source document association.

## Official Oracle Documentation

- [Source documents and requisitions](https://docs.oracle.com/en/cloud/saas/procurement/26a/oaprc/source-documents-and-requisitions.html)
- [Automated purchase order creation conditions](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/why-my-requisition-wasn-t-automatically-converted-into-a.html)
