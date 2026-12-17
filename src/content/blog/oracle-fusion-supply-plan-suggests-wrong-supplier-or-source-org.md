---
title: "Oracle Fusion supply plan suggests the wrong supplier or source organization"
description: "Check which sourcing assignment the plan evaluated for the item, destination, and dates."
pubDate: 2026-10-04
module: "Supply Planning"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "Sourcing Rules", "Assignment Sets", "Allocation"]
---

1. Capture the unexpected planned order type and source. Review the plan's assignment set, then inspect the applicable sourcing rule or bill of distribution for the item and destination context.
2. Compare effective dates, source ranks and allocation percentages where applicable, and the most specific applicable assignment. If multiple sources are valid, check plan constraints and inputs that affect the choice. Verify recent sourcing changes were collected and refreshed into the plan.
3. After correcting the mismatch, confirm the plan selects the expected source and review other items or organizations affected by the same rule.

## Find the sourcing rule the plan actually used

- **Assignment set is different from the intended planning scenario.** Compare the plan and organization with the configured assignment set. Find the assignment that applies to the item and destination. A more specific assignment can select a source different from an organization-wide rule.
- **Rule is correct today but the planned order is dated differently.** Check the effective sourcing dates for the recommendation. Review active ranks and allocations and check any applicable plan constraints or alternate sources.
- **Source data changed but plan output didn't.** Verify collection or reference-data refresh for that entity. Rerun a test scenario and compare the source and date on one affected recommendation before applying the change across the network.

## Official Oracle Documentation

- [Assignment sets and sourcing rules](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faupc/assignment-sets-sourcing-rules-and-bills-of-distribution.html)
- [Run and refresh a supply plan](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/fausp/run-a-supply-plan-or-an-integrated-plan.html)
