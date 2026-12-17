---
title: "How supply requests become supply orders in Oracle Fusion SCM"
description: "Follow a supply request through orchestration to a purchase, manufacturing, or transfer document."
pubDate: 2026-10-14
module: "Supply Chain Orchestration"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Supply Orders", "Back-to-Back", "SCO"]
---

Supply Chain Orchestration coordinates the creation of supply across applications. A requesting process sends a supply request. Orchestration manages it as a supply order and coordinates with the application responsible for executing it. Depending on the flow, that can lead to purchasing, a manufacturing work order, or a transfer order.

In a back-to-back flow, a sales order drives the supply needed to fulfill that demand. For example, a distributor can source an item from a supplier, receive it into the warehouse, and then ship it to the customer. The specific source and downstream document depend on the recommended supply type and the configured process.

When explaining progress to a business team, answer three questions. Was the request received? Was a supply order created? Can you identify the downstream document and its status? The answers identify which application owns the next action.

## Example to try

Follow a test buy request from the originating line to a supply order and then a requisition. Capture each reference as it is created and note the application's current state. The same method applies to a make or transfer flow, using its corresponding document.

## Official Oracle Documentation

- [Overview of Supply Chain Orchestration](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/overview-of-supply-orchestration.html)
- [Oracle back-to-back flows](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/how-orchestration-processes-back-to-back-flows.html)
