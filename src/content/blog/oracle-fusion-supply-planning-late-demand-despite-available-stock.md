---
title: "Oracle Fusion Supply Planning shows late demand despite available stock"
description: "Use pegging to find the first shortage or timing constraint for the affected demand."
pubDate: 2026-10-03
module: "Supply Planning"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "Late Demand Analysis", "Pegging", "Lead Times"]
---

1. Find the demand line and its requested and planned fulfillment dates. In Supplies and Demands or Late Demand Analysis where available, follow the supply pegging for that demand.
2. Check whether the available stock is eligible for the item and organization, arrives by the need date, or is needed by another demand. For a late make order, inspect constrained components and resources. For buy or transfer, check applicable lead times, transit, and calendars.
3. Test the proposed change in a planning scenario and compare the new fulfillment date and impact on competing demands.

## Follow the supply path for the late quantity

- **Stock is in the wrong place or becomes available too late.** Use the demand's organization and need date and follow its pegged source. Check the transfer or purchase due date, calendars, and actual applicability of that supply.
- **Current stock serves another demand.** Check the competing demand and selected pegging rules. Compare matching quantities and dates before reallocating stock to satisfy one late order at the expense of another.
- **A manufactured item is late because a component or resource is constrained.** Use Late Demand Analysis where available to identify the constrained supply path. Evaluate the specific component, supplier, or resource causing delay. Validate the affected demand's new plan date and effects on other demands in a scenario.

## Official Oracle Documentation

- [Late Demand Analysis](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/fausp/late-demand-analysis-view.html)
- [Predefined supply planning exceptions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/faupc/predefined-supply-planning-exceptions.html)
