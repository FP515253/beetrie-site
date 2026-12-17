---
title: "Oracle Fusion back-to-back supply request stays on hold"
description: "Determine whether the supply request is waiting for a sourcing recommendation or has a separate exception."
pubDate: 2026-10-12
module: "Supply Chain Orchestration"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Back-to-Back", "Global Order Promising", "Time Fence"]
---

1. Trace the sales fulfillment line into Supply Orchestration. Read the request status and message, and capture the need-by date and requested destination. Check whether Global Order Promising provided the expected supply recommendation.
2. If the issue matches Oracle's documented time-fence scenario, review the applicable promising configuration with the planning owner. For other holds, follow the reason on the actual supply record. Compare against a working line for the same item and organization.
3. Verify the recommendation, expected supply type, and resulting supply order after a supported recovery.

## Verify what the on-hold request is waiting for

- **No Global Order Promising recommendation.** For the documented time-fence case, compare need-by date against the applicable availability fence and actual lead time. Ask the promising owner to verify intended behavior and the data used for the request.
- **Recommendation exists but points to an unexpected source.** Verify item, destination, date, and expected buy, make, or transfer type. Compare the returned recommendation with the source rules in scope. Check the supply request exception before changing rules shared by other demand.
- **Supply order exists but the line is held or delayed.** Move to Manage Supply Lines and trace the actual downstream status, such as waiting for a buyer or material. Save the line-specific message and document, if one exists.

## Official Oracle Documentation

- [Back-to-back flow troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
- [Back-to-back fulfillment setup](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faims/set-up-supply-chain-orchestration-for-back-to-back-fulfillment.html)
