---
title: "What an approved requisition still needs before a PO is created"
description: "Identify common sourcing and agreement conditions that affect automatic purchase order creation."
pubDate: 2026-11-16
module: "Procurement"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Purchase Requisitions", "Blanket Purchase Agreement", "Generate Orders"]
---

A buyer sees an approved line for a routinely purchased item and expects a purchase order number. The line has a supplier but no valid source agreement for automated creation. The team can explain the delay by tracing the line's sourcing rather than revisiting an approval that has already completed.

Oracle lists several reasons automated creation can fail, including missing buyer or supplier-site information, a line that needs negotiation, a missing valid source agreement, and agreement settings that do not enable automatic order generation. Where requisitions are grouped under the applicable feature and agreement setup, the **Generate Orders** process may be required.

If an issue repeats for the same item and business unit, compare an affected requisition line with a comparable line that produced a PO. Differences in buyer assignment, site, agreement, and processing path give you specific configuration questions to take to the procurement team.

## Example buyer handoff

> "The requisition line is Approved, has a supplier site, but no eligible agreement was attached. Automated creation was expected. Can we confirm the intended agreement and business-unit access?"

Keep the requisition and PO or source references together so the buyer can compare them.

## Official Oracle Documentation

- [Oracle automated order creation conditions](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/why-my-requisition-wasn-t-automatically-converted-into-a.html)
