---
title: "How Supply Planning creates make, buy, and transfer recommendations"
description: "Follow collected demand and supply through plan recommendations and release."
pubDate: 2026-10-07
module: "Supply Planning"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "Planned Orders", "Sourcing Rules", "Plan Release"]
---

Oracle Fusion Cloud Supply Planning matches demand with eligible supply across a defined scope. It uses collected data such as items, organizations, on-hand balances, demand, open orders, and other inputs relevant to the plan. The plan uses those inputs and its settings to recommend new supply or changes to existing supply.

For example, assume an item has demand of 100 units and the plan sees 70 units of eligible stock and incoming supply before the need date. Ask how the remaining 30 units should be covered. A valid sourcing strategy can direct the plan toward buying, making, or transferring supply. Lead times, calendars, available supply, sizing, and plan constraints can change the resulting dates or quantities.

A recommendation is a planning result. Review it in the plan, then release it for execution through the configured process. Check the execution application for the resulting document. The release process and downstream receipt of the recommendation are separate points to verify.

## Example to try

Choose one item and organization, then read one unmet demand and the supply rows the plan considered. Find the assignment set and the recommendation's source and date. If you release it in a test flow, follow the release reference to the downstream document.

## Official Oracle Documentation

- [Oracle supply planning business flows](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fausp/business-flows-for-supply-planning.html)
- [Oracle sourcing rules and assignment sets](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faupc/assignment-sets-sourcing-rules-and-bills-of-distribution.html)
- [Oracle release of plan recommendations](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/fausp/how-plan-recommendations-are-released.html)
