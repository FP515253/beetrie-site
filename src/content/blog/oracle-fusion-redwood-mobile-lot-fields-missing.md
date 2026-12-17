---
title: "Oracle Fusion Redwood mobile lot fields are missing"
description: "Use the supported mobile transaction and expose the required lot attributes through its business rules."
pubDate: 2026-10-16
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Mobile Inventory", "Lot Attributes", "26D"]
---

1. Identify whether the operator selected an existing lot or is entering a new one and confirm the affected page supports the desired attribute. The 26D mobile enhancement supports viewing attributes of existing lots and capturing attributes for new lots in the documented flows.
2. In Visual Builder Studio, review the field visibility rule for that page and publish the intended change. Test using an applicable lot-controlled item and the operator's role.
3. Verify the expected fields are visible and the transaction captures or displays the intended values.

## Test new and existing lots separately

- **An existing lot is selected and an attribute is absent.** Verify that the lot has the value in the inventory records, and confirm the page supports displaying the attribute in that flow. Check item applicability and the rule for that particular page.
- **A new lot is being entered and a field is hidden.** Review the documented 26D configuration and page rules for the transaction. Publish the visibility change and retest in the target environment with the intended operator and item.
- **Field displays but the user can't change it.** Confirm whether the use case is viewing an existing lot or capturing a new one, and check the supported field and role behavior. Verify any lot maintenance requirement with the Inventory owner before trying to change the lot through another transaction.

## Official Oracle Documentation

- [26D mobile lot attributes and configuration](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50236.htm)
