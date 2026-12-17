---
title: "Oracle Fusion work order released but no pick slip was generated"
description: "Confirm that material picking was submitted and trace its result to a movement request and pick document."
pubDate: 2026-11-05
module: "Manufacturing"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["Manufacturing", "Pick Slips", "Movement Requests", "Work Orders"]
---

1. Confirm that the order and operations were eligible for picking. Check whether **Release and Pick Materials** or the applicable **Pick Materials for Work Orders** process ran, and review the request parameters and log.
2. Review the component's required quantity, supply type, source subinventory, allocation, and any movement request that already exists. If allocations exist but no report was produced, check report output and inventory document output preferences.
3. Confirm whether the component needs picking, already has an allocation, or has a process error that explains the missing pick slip.

## Process-output decision table

When **Pick Materials for Work Orders** (or its child **Print Materials Worker for the Work Orders**) succeeds without producing a printable pick slip PDF, compare the two common outcomes side by side:

| Scenario | Print Materials Worker Output | Movement Request Created? | Print Pick Slip Parameter / Output | Next Action |
| --- | --- | --- | --- | --- |
| **1. Component shortage** | Reports unallocated quantity or insufficient on-hand in source subinventory | No (or partial for available lines only) | No pick slip lines generated | Replenish source subinventory or resolve reservations, then re-run picking |
| **2. Allocation succeeded, printing disabled** | Reports full component allocation | Yes | **Print pick slip** was set to `No`, or **Print Movement Request Pick Slip** generated separately | Check **Print Movement Request Pick Slip** output or reprint from **Confirm Pick Slip** / **Manage Movement Requests** |

Verify on the work order and movement request whether the intended material was actually picked before triggering a duplicate pick run.

## Read the picking report and movement request together

- **Release completed without a pick request.** Confirm whether the user chose **Release** or **Release and Pick Materials**. Review the process history for the affected work order. The release milestone makes the work order available for execution, and picking is a separate action.
- **Pick process ran and reports a shortage.** Look at the subordinate **Print Materials Worker for the Work Orders** output for affected components and errors. Compare open material, eligibility, and existing allocations before submitting another pick.
- **Movement request was created, but there is no PDF.** Check the **Print pick slip** parameter and **Print Movement Request Pick Slip** output. Confirm Pick Slip or Manage Movement Requests can help trace the existing request. Allocated quantity and picked quantity represent different events.

## Official Oracle Documentation

- [Oracle work order picking reports](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/assess-reports-to-pick-materials-for-work-orders.html)
- [Work order release and picking](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/overview-of-work-orders.html)
- [Pick materials for work orders](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/faumf/how-you-pick-materials-for-work-orders.html)
