---
title: "Oracle Fusion supply plan does not include the expected forecast"
description: "Verify the demand schedule, measure, and organization scope before troubleshooting supply output."
pubDate: 2026-10-05
module: "Supply Planning"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "Forecast", "Demand Schedule", "Forecast Consumption"]
---

1. Compare the plan options with the intended demand source. Check the schedule or forecast, measure and level, organization, item, dates, and zone of the horizon in which you expect demand. Inspect the demand rows at the planning grain used by the plan.
2. Check when the source forecast was generated and which refresh option the supply plan used. If actual orders are consuming forecast, reconcile customer demand and the remaining forecast before treating the difference as missing demand.
3. Rerun within the intended test scope, then confirm the expected demand in plan output before assessing supply recommendations.

## Check how demand was brought into the plan

- **Forecast exists in the source plan but no matching demand row appears.** Match the configured demand schedule, source plan and measure, organization, item, and period. Check that the source forecast ran and the consuming plan refreshed it.
- **Forecast appears at a different level or date.** Compare aggregation and date buckets used in the source and target views. Validate the schedule's input measure level before expecting customer-level or daily rows from aggregated inputs.
- **Forecast quantity seems too low after sales orders arrive.** Compare the original forecast, consumed forecast, and actual order demand at the same level and time bucket. Inspect the effective consumption options. A reduction in remaining forecast can be expected when sales orders consume it.

## Official Oracle Documentation

- [Supply plan options for organizations and schedules](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faupc/supply-plan-options-for-organizations-and-schedules.html)
- [Plan run and refresh options](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/fausp/run-a-supply-plan-or-an-integrated-plan.html)
