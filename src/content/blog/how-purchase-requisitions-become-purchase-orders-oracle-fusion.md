---
title: "How purchase requisitions become purchase orders in Oracle Fusion Procurement"
description: "Learn how requisition approval and sourcing lead to a purchasing document."
pubDate: 2026-11-17
module: "Procurement"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Purchase Requisitions", "Purchase Orders", "Sourcing"]
---

A purchase requisition records a request to buy goods or services. A purchase order is the purchasing document used to order from the supplier. Requisition approval, sourcing and purchase order creation, and any approval required for the purchase order are separate milestones.

Take a request to buy replacement filters. The requester submits the requisition. Once approvals finish, the line can proceed through an eligible automated order creation flow or to a buyer for processing, depending on its setup and sourcing. The resulting purchase order has its own document number and status. For a multi-line requisition, review each affected line because the header summarizes the document and can remain Approved when an individual line has a different status.

When someone asks whether an item has been ordered, look up the requisition line and its associated purchase order. Give the requester the stage the item has reached and the team responsible for the next action.

## Example to try

Open one requisition line and find the current workflow action, the buyer or source agreement where applicable, and the downstream PO reference. Then check the PO schedule's status and open receipt quantity. These checkpoints let a requester distinguish when a purchase is approved, ordered, and available for receiving.

## Official Oracle Documentation

- [Oracle requisition statuses](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/requisition-status.html)
- [Automated purchase order creation](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/why-my-requisition-wasn-t-automatically-converted-into-a.html)
