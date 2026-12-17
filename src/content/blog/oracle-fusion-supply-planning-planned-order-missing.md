---
title: "Oracle Fusion Supply Planning is missing a planned order or a released requisition"
description: "Check plan scope, collections, sourcing, release status, and Supply Chain Orchestration when a planned order or purchase requisition is missing."
pubDate: 2026-12-07
module: "Supply Planning"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "Planned Orders", "Plan Release", "Supply Chain Orchestration"]
faq:
  - question: "What does Marked for Release mean in Oracle Fusion Supply Planning?"
    answer: "Marked for Release is only a staging status in Supplies and Demands. You must run the Release action and check the Release Plan process logs and Supply Chain Orchestration handoff to confirm the downstream requisition or order was created."
---

**Find out whether the recommendation is absent from the plan or present but missing in execution.** First reconcile demand and supply for one item, organization, and date range.

1. **Check that the intended plan ran.** Confirm the plan name, latest process status, planning horizon, organization and item scope, and whether the run calculated supply. Clear filters in the plan's Supplies and Demands view that may hide the relevant rows.
2. **If demand or supply is missing or stale, trace the input.** Verify the source record and relevant collection entity, organization, and timing. Check the run's refresh choice. Compare the source and plan for the same item, organization, quantity, and need date.
3. **If demand is present, check existing coverage before expecting a new order.** Review eligible on-hand stock, purchase orders, work orders, transfers, and any reschedule recommendations the plan produces. Inspect the applicable item planning attributes, assignment set and sourcing rule, lead times, and plan exceptions. For a make item, check the relevant collected manufacturing inputs if the exception points there.
4. **If the planned order exists, verify that it was released.** In the documented manual flow, mark the intended recommendation for release, then run the Release action. Check the resulting release status and the **Release Plan** process hierarchy and logs. Marked for Release is a staging status.
5. **Follow a released order into execution.** For a planned buy, make, or transfer, look for the corresponding request in Supply Chain Orchestration and check for exceptions. If a buy requisition exists, follow its purchasing and approval status in Procurement. Check for an existing document before retrying.

## Look at the planning result before rerunning anything

- **Expected demand row is missing.** Confirm source entity and collection, plan organization and item scope, horizon, and refresh choice. Verify the exact demand reference in the plan, including the item and organization at which it should be visible.
- **Demand exists but there is no new planned order.** Check existing supplies and reschedule recommendations that could cover the demand. For example, 40 on hand and an eligible receipt of 70 before a demand of 100 can explain the result without a new order. If none is usable, inspect sourcing rules, planning method, and applicable exceptions.
- **The plan has a buy recommendation but Procurement shows nothing.** Check the row's release status and the Release Plan request. Follow the original release into Orchestration for an accepted requisition or an exception. A planned buy recommendation can be valid while its execution document still needs recovery.

**Capture for escalation.** Plan name and run ID, collection run and refresh option, item and organization, expected demand and supply rows, sourcing assignment, recommendation and release status, and any execution request or document reference.

## Official Oracle Documentation

- [Oracle plan run options](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/fausp/run-a-supply-plan-or-an-integrated-plan.html)
- [Manual recommendation release](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fausp/manually-release-plan-recommendations.html)
- [Orchestration exceptions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
