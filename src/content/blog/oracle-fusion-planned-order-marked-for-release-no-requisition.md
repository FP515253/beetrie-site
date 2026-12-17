---
title: "Oracle Fusion planned order is marked for release but no requisition is created"
description: "Distinguish marking an order, running the release process, and creating the document in execution."
pubDate: 2026-10-01
module: "Supply Planning"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "Release Plan", "Purchase Requisition", "Supply Chain Orchestration"]
---

1. Confirm the recommendation's release status in Supplies and Demands. In the documented manual flow, mark the row and run the Release action. Capture the Release Plan request ID and inspect its child processes and logs.
2. If release handed off a planned buy order, look up the corresponding request or supply line in Supply Chain Orchestration. Follow its error or resulting requisition into Procurement. If the line was a make or transfer recommendation, use the corresponding execution application.
3. Verify the expected document once, using the original plan and release reference before retrying.

## Reconcile each milestone in the release

- **Marked for Release, no release run.** Find the recommendation and verify that the documented page-level **Release** action actually submitted process work. Check the request date and parameters so you can distinguish today's run from an older one.
- **Release Plan ran and produced an interface error.** Inspect the child hierarchy and output for the intended order. Preserve the order implementation values, source, and organization. Compare with a successful release for another order of the same type and correct the failed input.
- **Release succeeded but no purchase requisition number appears.** Find the linked supply request in Orchestration. Check whether a purchase requisition exists in Pending Approval or the supply line has an error. An order of type Make or Transfer instead produces the corresponding execution document. Confirm one matching document before another release.
- **Supply Orchestration shows a requisition number, but Procurement search is blank.** Capture the plan release, planned order type, supply line, and returned requisition reference. Have an authorized Procurement user check the document and line in the applicable Procurement view using the exact **requisitioning business unit** and requester/buyer security context. Contrast a confirmed document hidden by view/BU filters against a stale or mismatched source reference, and always confirm whether the document already exists before re-releasing the planned order.

## Official Oracle Documentation

- [Manual release of plan recommendations](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fausp/manually-release-plan-recommendations.html)
- [How Oracle processes plan recommendations](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faupc/how-plan-recommendations-are-processed.html)
- [Orchestration flow troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
