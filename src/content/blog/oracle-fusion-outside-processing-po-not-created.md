---
title: "Oracle Fusion outside processing purchase order was not created"
description: "Follow the supplier operation from Manufacturing to its purchase request and agreement."
pubDate: 2026-10-08
module: "Supply Chain Orchestration"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Chain Orchestration", "Outside Processing", "OSP", "Manufacturing", "Procurement"]
---

1. Identify the work order and supplier operation, then locate the corresponding supply request or supply line. Check whether the request reached Procurement and read any error.
2. Review the applicable supplier, site, outside processing item, and blanket purchase agreement setup. If Procurement has a request but automation cannot create the order, use the supported purchasing flow and coordinate with the buyer.
3. Verify that the resulting PO line corresponds to the intended supplier operation and that delivery information matches the work order needs.

## Separate supplier-operation setup from purchase order automation

- **Supplier operation exists but no supply request can be found.** Check the affected work order, supplier operation, release state, and recorded source process. Review the requested outside processing item and dates in the process output.
- **Supply request reached Procurement but no PO is created automatically.** Check intended automation and whether the requisition has an eligible supplier, site, and agreement. Oracle describes an outside-processing case where a blanket agreement is used to automate creation and purchasing can process the request manually. Verify the desired business setup before treating the absence of automation as an error.
- **Outside processing requisition exists in Supply Orchestration, but the buyer cannot find it.** Capture the **work order**, **supplier operation**, **supply line**, and **requisition reference**. Locate externally managed requisitions requiring manual processing in the **Purchase Orders** work area (under the appropriate buyer/business unit context). If automatic PO creation was expected instead, verify the active blanket agreement and order-creation setup before requesting manual buyer processing, and confirm the resulting PO retains the outside processing reference.
- **PO exists with no expected linkage or progress.** Match the PO line and schedule to the work order and supplier operation. Verify quantity and delivery details and follow the order's actual approval, communication, or receipt status.

## Official Oracle Documentation

- [Oracle outside processing requisitions in Procurement](https://docs.oracle.com/en/cloud/saas/procurement/25d/oaprc/purchase-requisitions-for-outside-processing-in-procurement.html)
- [Outside processing flow troubleshooting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/fauco/troubleshoot-your-supply-orchestration-flows.html)
- [Set up the outside processing blanket purchase agreement](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/faims/how-you-set-up-a-blanket-purchase-agreement-for-outside.html)
