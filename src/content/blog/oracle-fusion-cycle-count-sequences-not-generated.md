---
title: "Oracle Fusion cycle count sequences are not generated"
description: "Find whether the cycle count schedule is missing, sequence generation failed, or the operator cannot see an existing entry."
pubDate: 2026-11-30
module: "Inventory"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "Cycle Counting", "Sequence Generation"]
---

1. Confirm the count name and organization. Review the eligible items and subinventories, count schedule, count frequency, and dates. A schedule defines what is due. A sequence provides the entry to count.
2. Check Generate Count Sequences for the intended count and date. Review the request log, then search the count entry view by the same count and location. If an administrator sees a sequence and the operator cannot, compare filters and access for the affected role.
3. Confirm that one expected item and locator now appear with the correct due date before repeating the test across a count program.

## Find the missing stage in cycle count processing

- **The item is absent from the schedule.** Check whether it belongs to the cycle count, and review the count class or frequency, eligible subinventory, and dates. Where the count includes a zero-quantity item or location, confirm the applicable count configuration and creation method.
- **The item is scheduled but has no sequence.** Match the scheduled entry to the run of **Generate Count Sequences**. Read the run output and confirm that the intended count and inventory organization were selected.
- **The sequence exists but the operator's list is empty.** Search using the count and locator with wider filters. Compare with a user assigned to the same organization and inspect whether the sequence is already counted, pending review, or outside the operator's selected date range. Use the existing sequence to validate entry instead of generating a duplicate as a visibility test.

## Official Oracle Documentation

- [How cycle count sequences are generated](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/famml/how-cycle-count-sequences-are-generated.html)
- [Cycle count creation](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famml/cycle-count-creation.html)
