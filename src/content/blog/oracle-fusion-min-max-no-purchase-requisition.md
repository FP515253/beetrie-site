---
title: "Oracle Fusion min-max planning did not create a purchase requisition"
description: "Distinguish a run that recommends no replenishment from a recommendation that has not produced a purchasing document."
pubDate: 2026-12-01
module: "Inventory"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "Min-Max Planning", "Purchase Requisition", "Supply Chain Orchestration"]
---

1. Open the Print Min-Max Planning Report for the item and planning level. Compare total available quantity with the minimum. Verify the included supply and demand, cutoff dates, and item or subinventory settings.
2. If the report recommends a quantity, check the sourcing setup and whether the run was configured to generate replenishment requests. Confirm the expected document type. The setup may call for a transfer or another supply type.
3. For a purchase request, trace the relevant Supply Chain Orchestration process and request exception before checking Procurement. Confirm either the requisition line or a specific downstream error. Use a report-only comparison when testing parameter changes.

## Work out whether the system reached the reorder decision

- **The item is absent from the report.** Check whether the run selected the correct organization or subinventory and item-level planning setup. An item missing entirely needs different investigation from a row with a computed reorder quantity of zero.
- **The report shows zero to reorder.** For example, 18 on hand plus 35 eligible inbound, with no demand netted, gives 53 total available. A minimum of 50 produces no suggestion under those assumptions. Compare the report's actual included quantities with the business expectation. In 26D, unreleased sales-order demand has a separate report parameter with a default of No.
- **There is a positive recommendation and no requisition number.** Check the **Restock** parameter and verify which source type the setup selected. If a purchase request was expected and submitted, trace the handoff in Supply Chain Orchestration. A pending requisition approval is later than this handoff, so confirm the requisition exists first.

## Official Oracle Documentation

- [Min-max calculation](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famml/how-min-max-planning-replenishment-quantities-are-calculated.html)
- [Min-max setup](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faims/set-up-min-max-planning.html)
- [Min-max report parameters](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/faspc/print-min-max-planning-report.html)
- [Oracle 26D unreleased demand](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50240.htm)
- [Oracle orchestration troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
