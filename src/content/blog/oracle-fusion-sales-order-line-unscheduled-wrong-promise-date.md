---
title: "Oracle Fusion sales order line is unscheduled or has the wrong promise date"
description: "Check the scheduling task and Global Order Promising inputs for the fulfillment line."
pubDate: 2026-11-23
module: "Order Management"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "Scheduling", "Global Order Promising", "ATP"]
---

1. In the orchestration plan, check whether Schedule is due, waiting, held, or in error. Compare the requested date with the scheduled ship and arrival dates and confirm the fulfillment organization.
2. When the error points to promising, check sourcing and the applicable available-to-promise rule, along with the collected supply and demand for the promising flow. Verify calendars or lead times if the date differs. A warehouse balance alone may not explain promising results.
3. Recheck the promise on the affected line after the documented correction and confirm that the relevant task advances.

## Diagnose an unscheduled line and a late scheduled line differently

- **Schedule hasn't started or is waiting.** Look at the active task, preceding task, holds, and planned start. No promise request is expected while an earlier task or an intentional hold prevents scheduling.
- **Schedule returns no eligible source or date.** Capture the actual promising message, item, destination, request type, and date. Compare the line's sourcing and available-to-promise rule with a known-good order. Confirm the availability data is current for that promising path.
- **A promise exists but is later than requested.** Check the actual selected supply, its availability date, source and destination calendars, and transit time. Changing the requested date is a business decision, while a stale lead time or calendar needs correction in the owner application.

## Official Oracle Documentation

- [Troubleshoot Global Order Promising for Order Management](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/faiom/troubleshoot-global-order-promising-for-order-management.html)
- [Monitor order fulfillment](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauom/monitor-order-fulfillment.html)
