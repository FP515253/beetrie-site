---
title: "Debugging Common FBDI Item and Inventory Transaction Import Failures"
description: "Practical guide for deciphering opaque Load Interface File errors and correcting staging table discrepancies in INV_TRANSACTIONS_INTERFACE."
pubDate: 2026-11-08
module: "Inventory"
readTime: "8 min read"
tags: ["FBDI", "Inventory Transactions", "OIC", "SQL Diagnostics", "Inventory"]
faq:
  - question: "Why do records get stuck in Process Flag 3 in INV_TRANSACTIONS_INTERFACE?"
    answer: "Process Flag 3 indicates that the validation engine rejected the staging row due to master data mismatches (e.g., closed accounting periods, missing lot definitions, or inactive locators) rather than CSV syntax errors."
  - question: "How can I re-process corrected FBDI records without re-uploading the entire zip file?"
    answer: "Update PROCESS_FLAG back to 1 and reset ERROR_CODE to NULL in INV_TRANSACTIONS_INTERFACE via REST API or authorized interface corrections, then re-submit the 'Manage Inventory Transactions' ESS job."
---

File-Based Data Import (FBDI) remains the workhorse for bulk inventory migrations, automated nightly 3PL syncs, and large-scale cycle count adjustments in Oracle Cloud SCM. However, when the **"Manage Inventory Transactions"** ESS process terminates in `WARNING` or `ERROR`, the generic log output (`A generic error occurred while processing transaction interface records`) offers little clue as to why records were rejected.

This article walks through practical diagnostic scripts and interface correction techniques to quickly unblock `INV_TRANSACTIONS_INTERFACE` and `INV_TRANSACTION_LOTS_INTERFACE`.

## Anatomy of the FBDI Pipeline

The standard FBDI pipeline consists of three sequential tiers:

1. **Load Interface File for Import**: Extracts the zip bundle and populates the staging tables (`INV_TRANSACTIONS_INTERFACE`).
2. **Pre-Processing & Validation**: Checks flexfields, item master definitions, lot serial controls, and locator status.
3. **Execution Engine (`Manage Inventory Transactions`)**: Converts validated staging rows into live stock movements (`INV_MATERIAL_TXNS`).

Failures can occur at either Tier 1 (formatting / CSV encoding) or Tier 2/3 (business logic and master data mismatches).

## Diagnostic SQL for Interface Table Fallout

When records fail after loading into staging, run this diagnostic query to extract the exact internal error code and explanation:

```sql
SELECT 
    t.transaction_interface_id,
    t.source_code,
    t.source_line_id,
    t.organization_code,
    t.item_number,
    t.transaction_type_name,
    t.transaction_quantity,
    t.transaction_uom,
    e.error_code,
    e.error_explanation,
    e.message_text
FROM inv_transactions_interface t
LEFT JOIN inv_interface_errors e 
    ON t.transaction_interface_id = e.transaction_interface_id
WHERE t.process_flag = 3 -- Process Flag 3 = Error
ORDER BY t.creation_date DESC;
```

## Top 3 Common FBDI Pitfalls & Solutions

### 1. `INV_DATE_OUT_OF_RANGE` (Accounting Period Closed)

If the transaction date falls in a closed inventory accounting period, the line rejects immediately. 
Verify the period status in `CST_PERIOD_STATUSES` before attempting to re-process. If the period cannot be reopened, update `TRANSACTION_DATE` directly to the first active open period day.

### 2. Primary UOM Conversion Discrepancy

When uploading transactions in secondary or pricing UOMs, the conversion rate must exist in `INV_UOM_CONVERSIONS`. If dynamic rates are expected, ensure `CONVERSION_RATE_TYPE` is explicitly supplied in the CSV record.

### 3. Lot Expiration Date Required on Receipt

For items enabled for Lot Control, submitting a Miscellaneous Receipt without `LOT_EXPIRATION_DATE` triggers an unhandled validation exception. Ensure both `INV_TRANSACTIONS_INTERFACE` and child table `INV_TRANSACTION_LOTS_INTERFACE` are linked correctly using `TRANSACTION_INTERFACE_ID`.
