---
title: "Why min-max planning may suggest no replenishment when stock looks low"
description: "Use a numerical example to explain min-max supply, cutoffs, and replenishment recommendations."
pubDate: 2026-12-03
module: "Inventory"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "Min-Max Planning", "Replenishment", "26D"]
---

Your shelf has 35 units and the minimum is 50. Should the **Print Min-Max Planning Report** suggest a reorder? If 30 units of eligible incoming supply fall within the supply cutoff and no demand is netted in this example, total available quantity is 65. That is above the minimum. If the supply falls outside the cutoff and no other supply qualifies, total available is 35. With a maximum of 100, the initial suggested order quantity is 65 before order quantity modifiers.

The useful question is which supply and demand the report included. Compare the report's planning level, supply cutoff, demand cutoff, and net demand options with the scenario you intended to model. Then check whether the run was intended to generate replenishment documents or simply show recommendations. The planning level and sourcing configuration also influence what kind of replenishment document can result.

For 26D environments, check **Include Unreleased Sales Orders as Demand** when comparing runs. The report defaults this parameter to No. An explicit choice makes comparisons between runs easier to explain.

## If a user expected a PO

Write down both questions before testing. Did the report calculate a reorder quantity? Did that quantity become a purchase request? The first needs the calculation and cutoff dates. The second needs the restock setting, sourcing, and process trace. See our [Min-max requisition troubleshooting guide](/blog/oracle-fusion-min-max-no-purchase-requisition/).

## Official Oracle Documentation

- [Oracle min-max calculations](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famml/how-min-max-planning-replenishment-quantities-are-calculated.html)
- [Min-max setup](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faims/set-up-min-max-planning.html)
- [Oracle 26D demand inclusion](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50240.htm)
