---
title: "Oracle Fusion sales order shows no price or the wrong price"
description: "Check pricing context and applicable charge records before changing the order or price list."
pubDate: 2026-11-20
module: "Order Management"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Order Management", "Oracle Pricing", "Price Lists", "Troubleshooting"]
---

1. Compare the failing order with a correct one for the same item. Review customer and business context, currency, unit of measure, effective pricing date, and applicable pricing strategy or price list. Different contexts can select different price sources.
2. Use Pricing's documented troubleshooting checks to identify a missing charge, inactive or out-of-date data, or a mismatch in assignment. Capture the relevant pricing message and verify whether an override or adjustment was used.
3. Validate the price, currency, and charge breakdown on a comparable test line after correction.

## Narrow the issue to strategy, charge, or calculation

- **No base price is found.** Check the selected pricing strategy and whether it leads to an eligible price list and charge for the item, date, currency, and unit. Start with the concrete pricing message and a comparable order in the same context.
- **Base price exists but the final price differs.** Compare the charge breakdown for discounts, adjustments, or overrides. Note whether the order was imported with pricing supplied by the source or priced in Fusion, and check the configured behavior for the import.
- **The error appears only after revising or repricing.** Compare price-as-of date, requested quantity, and order attributes before and after the change. Test the expected result on a comparable line before changing a price list that affects other orders.

## Official Oracle Documentation

- [Troubleshoot Oracle Pricing setups](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faupr/troubleshoot-pricing-setup.html)
