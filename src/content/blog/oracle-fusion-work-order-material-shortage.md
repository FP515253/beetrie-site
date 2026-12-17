---
title: "Oracle Fusion work order shows a material shortage despite on-hand stock"
description: "Check component availability, work order priority, picks, and posted issues to explain material shortages in Oracle Fusion Manufacturing."
pubDate: 2026-12-10
module: "Manufacturing"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Manufacturing", "Material Shortage", "Work Orders", "Material Availability", "Troubleshooting"]
faq:
  - question: "Why does a work order show a component shortage when on-hand inventory looks sufficient?"
    answer: "On-hand stock can include quantities restricted by subinventory, lot, locator, material status, project, or ownership—or stock already committed to reservations, picks, or higher-priority work orders."
  - question: "Where do I compare competing work order priorities in Oracle Fusion Manufacturing?"
    answer: "Open Material Availability Assignments and check the Work Orders tab for assignment priority and the Materials tab for open, allocated, picked, projected available, and shortage quantities."
---

**Start with the component on the affected work order, then compare its available-to-transact quantity and assignment priority.** On-hand stock can include quantities the work order cannot use or quantities already needed by other orders.

1. **Identify the component and operation.** In the work order, record the plant, operation, component, unit of measure, and required and open quantities. Use the material requirement on this order when comparing availability.
2. **Check which inventory can be used.** Compare availability in the correct organization and applicable source subinventory. Verify material status and relevant lot or locator restrictions. If the same component is needed elsewhere, review reservations and picks before committing stock.
3. **Review the latest assignment.** In Material Availability, use a current calculation and check the Work Orders tab for assignment priority. In the Materials tab, compare open, allocated, picked, projected available, and shortage quantities. A low projected quantity after higher-priority assignments points to a shared supply problem. A low available-to-transact quantity points back to stock eligibility or activity.
4. **Check what was actually issued.** If the floor reports that stock has already been consumed, use production transaction history to confirm the posted quantity and operation. If material was only picked or staged, check the configured issue flow before recording an issue.
5. **Verify the resolution.** After approved replenishment, a corrected inventory status, or a priority change, rerun the relevant availability check. Confirm the affected component has the intended coverage and review any competing orders.

## Separate allocation shortages from physical shortages

- **Another work order has priority.** If the same component covers only 100 units and a higher-priority order uses 70, the remaining 30 can leave a second requirement of 40 short by 10. Check projected availability by work order and whether an allocation has already reduced what is left.
- **The component exists but can't serve the operation.** Compare required source and usable inventory, including item, lot, locator, material status, and applicable project or ownership attributes. Identify the eligible stock that can be moved or assigned under the production process.
- **The order still shows a shortage after a receipt or pick.** Confirm the transaction posted into the correct source, compare the calculation timestamp, and check open, allocated, and picked quantities. Rerun the intended availability calculation after the source activity is visible. Check that any change leaves the expected coverage for competing orders.

**Capture for escalation.** Work order and operation, component and unit, plant and source location, calculation timestamp, priority, and relevant pick or production transaction references. If the actual symptom is a release action error, capture the exact message separately from the material shortage.

## Official Oracle Documentation

- [Oracle material availability assignments](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/how-you-manage-work-order-material-availability-assignments.html)
- [Production transaction history](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/review-production-transaction-history.html)
