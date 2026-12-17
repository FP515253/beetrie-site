---
title: "How work definitions and work orders work in Oracle Fusion Manufacturing"
description: "Understand the relationship between work definitions, operations, and production execution."
pubDate: 2026-11-09
module: "Manufacturing"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Manufacturing", "Work Definitions", "Work Orders", "Operations"]
---

A work definition describes how to make a product. A work order puts that definition into practice for a specific quantity and production schedule. For a discrete assembly, the definition brings together the operations, materials, and resources needed to build it. A process work definition also describes outputs such as co-products or by-products where applicable.

Imagine a plant that assembles pump kits. The work definition specifies the components used during assembly and the labor or equipment needed for assembly and testing. A work order for 40 kits carries the requirements for that run. The production team releases the order and reports work as it takes place. Depending on the setup, reporting can include material issues, resource usage, operation completions, and finished goods completion.

To understand a work order, read it at three levels. The header tells you what to make and when. Operations show where the job stands. Materials and resources explain what the operation needs. When the shop floor reports an unexpected quantity or date, these levels help you locate the first point where actual execution diverged from the plan.

## Example to try

Compare the work definition with one newly created work order. Check the version and start date, then match an operation's assigned component and planned issue type. After reporting work in a test flow, compare the operation's quantity with the material and output transactions that actually posted.

## Official Oracle Documentation

- [Oracle work definitions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/overview-of-work-definitions.html)
- [Oracle work order overview](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/overview-of-work-orders.html)
- [Report Work](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumm/report-work.html)
