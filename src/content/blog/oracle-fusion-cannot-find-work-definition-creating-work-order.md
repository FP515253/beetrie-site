---
title: "Oracle Fusion cannot find a work definition when creating a work order"
description: "Verify organization, item, work method, work definition version, and effective date for the work order."
pubDate: 2026-11-06
module: "Manufacturing"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Manufacturing", "Work Definitions", "Work Orders", "Supply Chain Orchestration"]
---

1. Record the plant, item, requested start date, and intended work method. In Work Definitions, verify that the intended definition and effective version apply to those inputs. Compare the selection with a successful work order when available.
2. Check whether the request expects the primary production definition or a specific named definition. If the request came from Supply Chain Orchestration, compare its requested item, organization, and dates to the Manufacturing setup and source exception.
3. After correcting the underlying setup or request, confirm the order selects the intended definition, operations, and components.

## Test the selected item, plant, and date

- **Work definition exists in a different plant.** Compare the work order's organization and work method against the definition. Use the actual production plant as the comparison point, even when the product is defined centrally.
- **Definition is valid today, but work starts on another date.** Check the effective version for the planned start and definition selection. A new version that starts later may leave the requested date outside its effective range.
- **Manual work order succeeds, automated make request fails.** Capture the item, requested start date, organization, and work definition expected by orchestration. Compare them with the successful manual case. Verify the document and operation list from the original request once it recovers.

## Official Oracle Documentation

- [Overview of work definitions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/overview-of-work-definitions.html)
- [Work order creation](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faumf/overview-of-work-orders.html)
- [Orchestration make-flow troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
