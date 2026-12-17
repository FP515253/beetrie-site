---
title: "Oracle Fusion mobile barcode scans the item but leaves the locator blank"
description: "Check whether the mobile flow and configured barcode format support the missing location field."
pubDate: 2026-11-27
module: "Inventory"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Inventory", "Mobile Inventory", "Barcode Scanning", "26D"]
---

1. Identify the exact transaction, device, and sample label. In 26D, a concatenated barcode can populate subinventory and locator when the fields are configured and available in the flow.
2. Validate the encoded field values and the transaction's expected scan sequence. Try a known-good label in the same organization. Compare with manual entry to distinguish barcode parsing from a locator, role, or transaction validation issue.
3. Confirm the intended fields populate and the transaction resolves the correct location using a test record.

## Identify why only one field is populated

- **The label parses correctly except for the locator.** Check whether the 26D barcode format maps the encoded qualifier or field to Locator. If the label includes a valid locator but the current page doesn't support that field, populate it with the documented task flow.
- **The field appears with manual entry but fails after scanning.** Test the same label with a known-good device and a known-good label with the affected device. Check separators, prefix or suffix characters, and scanner keyboard behavior. Compare the value actually sent with the value accepted by the page.
- **The locator resolves for one transaction or organization only.** Check its parent subinventory and allowed source or destination in the active transaction. Verify the task's expected scan sequence. For a label that describes the source, confirm it is scanned when the source fields are active.

## Official Oracle Documentation

- [Oracle 26D concatenated mobile barcode support](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50238.htm)
