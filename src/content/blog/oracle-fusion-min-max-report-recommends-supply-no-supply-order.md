---
title: "Oracle Fusion min-max report recommends supply but no supply order appears"
description: "Check the Inventory-to-Orchestration handoff before investigating the execution document."
pubDate: 2026-10-09
module: "Supply Chain Orchestration"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Min-Max Planning", "Interface", "26D"]
---

1. Find the min-max scheduled process request and output. Verify the recommendation, its source and destination, and whether the run was meant to generate requests. Confirm the document type the sourcing setup should produce.
2. For the handoff described in Oracle's min-max troubleshooting, check **Process Supply Orchestration Interface** and its result. Use the original reference to look for a request exception or an existing supply order.
3. If a purchase requisition was created and is waiting for approval, trace the Procurement workflow for that requisition. In 26D, configured min-max and PAR purchase requests can enter the approval workflow automatically.

## Walk the replenishment request to its owner

- **The min-max report shows no quantity to order.** Return to the Inventory guide for the minimum, available balance, cutoff dates, and net demand settings. There may be no request to search for.
- **Positive recommendation but no matching request record.** Compare the report's Restock parameter with how it was run and inspect the **Process Supply Orchestration Interface** process in the documented path. Preserve the report request, item and location, and source reference for the handoff trace.
- **The request is accepted and there is a purchase requisition in Pending Approval.** Follow the linked requisition's workflow. In 26D, automatic submission can place the requisition into that status as intended. If expected supply was a transfer, check for the transfer document rather than expecting a requisition.

## Official Oracle Documentation

- [Oracle min-max orchestration troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
- [26D replenishment approval routing](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50331.htm)
