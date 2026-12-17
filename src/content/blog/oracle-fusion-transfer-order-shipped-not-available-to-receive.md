---
title: "Oracle Fusion transfer order shipped but not available to receive"
description: "Trace the shipped quantity to its destination and determine which receipt step the transfer requires."
pubDate: 2026-11-29
module: "Inventory"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "Transfer Orders", "Receiving", "In-Transit"]
---

1. Match the transfer order and line to the shipment, including partial or split lines. Confirm the source and destination organizations, shipped quantity, and receipt or put-away history.
2. Check whether the transfer uses direct or in-transit processing and whether its destination is inventory or expense. These choices determine the expected receipt path. Search Receiving under the intended destination, then check external receipt messages if a WMS or 3PL handles receiving.
3. For a receipt already recorded, check remaining open quantity and routing before attempting another receipt. Verify the transfer and destination balances against the completed shipment and receipt quantities.

## Match the ship and receive legs

- **The order uses a direct transfer.** Check whether the transfer created destination inventory as part of the direct flow and review completed transactions. A user looking for a separate in-transit receipt may be looking in the wrong workflow.
- **A partial shipment posted.** If 12 were ordered, 7 shipped, and 3 received, reconcile the 4 shipped units still open separately from the 5 that have yet to ship. Inspect the exact transfer and shipment lines before treating the entire order as missing.
- **An external warehouse sends the receipt.** If the destination reports receiving the stock but Fusion still shows it in transit, compare the advice, partner receipt confirmation, and corresponding Fusion transaction. Record the receipt message ID and confirm whether the quantity posted before retrying. If receipt posted and the routing still requires delivery or put away, verify that later stage.

## Official Oracle Documentation

- [Transfer order processing](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/famml/how-transfer-orders-are-processed.html)
- [Transfer orders and Shipping integration](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/famlo/how-transfer-orders-and-shipping-integration-is-processed.html)
