---
title: "On-hand, available to reserve, and available to transact in Oracle Fusion Inventory"
description: "Compare recorded stock with quantities available to reserve and transact."
pubDate: 2026-12-04
module: "Inventory"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "On-Hand Quantity", "Available to Reserve", "Available to Transact"]
---

On-hand quantity tells you how much stock Oracle records within the inventory scope you selected. Available to Reserve answers whether some of that stock can be committed to demand. Available to Transact reflects quantity available for transactions in the context of the availability inquiry. Pending transactions and reservations can reduce availability. Reservable stock can also be restricted by lot expiry or material status.

Suppose an item shows 100 on hand in an organization, with 70 already reserved and a pending issue for 10. If all 100 are otherwise reservable and the quantities apply to the same scope, the example leaves 20 available to reserve. A different subinventory, lot, locator, or unit of measure can change which quantity is relevant.

On the Item Quantities page, select the item and use View Item Availability. Compare the quantities with the same organization and storage detail the transaction needs. If an order has a specific ship-from organization or lot requirement, use that context when checking stock. The question for fulfillment is how much eligible stock can serve this demand.

## Example to try

Compare the same item at organization, subinventory, and locator scope. If the total is 60, but the intended locator has 4, a 10-unit issue can still fail. Next compare on-hand with Available to Reserve using the same unit and lot. The first comparison tests stock scope. The second tests whether that stock can be committed.

## Official Oracle Documentation

- [Oracle availability definitions and scenarios](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/famml/available-to-reserve-and-available-to-transact-values.html)
