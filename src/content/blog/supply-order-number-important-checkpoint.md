---
title: "A supply order number is an important checkpoint"
description: "Use request, order, and supply line milestones to identify the next owner."
pubDate: 2026-10-13
module: "Supply Chain Orchestration"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Supply Orders", "Manage Supply Lines", "Back-to-Back"]
---

A planner sees a recommendation in Supply Planning. The inventory team sees a request in Supply Chain Orchestration. A buyer searches for a requisition. These are different records, and each one shows a different point in the same flow.

Take a back-to-back transfer for a customer order. If Oracle has logged a supply request exception and there is no supply order number, investigate the request and its sourcing or validation message. If a supply order exists, inspect the supply line to see whether the transfer document was created. Once the transfer exists, the operational question shifts to its shipment and receipt.

In support tickets, a request reference and supply order number are worth recording separately. The distinction gives each team the information it needs to find the relevant transaction.

## Example handoff

> "The originating line sent a transfer request and a supply order exists. The supply line reports a source error and has no transfer order reference."

The next owner can focus on that line and its transfer setup. If a transfer is already linked, follow the shipment and receipt status instead.

## Official Oracle Documentation

- [Oracle orchestration troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
- [Manage Supply Lines](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/manage-supply-lines.html)
