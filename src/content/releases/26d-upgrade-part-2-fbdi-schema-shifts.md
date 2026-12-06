---
title: "Oracle SCM 26D Upgrade: Part 2 - FBDI Schema & Payload Interface Changes"
description: "Critical 26D schema shifts in INV_TRANSACTIONS_INTERFACE and PO_HEADERS_INTERFACE. Pre-empt batch file rejects, new date validations, and payload formatting."
pubDate: 2026-10-22
releaseVersion: "26D"
partNumber: 2
module: "OIC"
actionRequired: "Regression Risk"
readTime: "8 min read"
tags: ["FBDI", "26D Release", "OIC", "Schema Changes", "Inventory Interface"]
faq:
  - question: "Will existing FBDI macro-enabled Excel templates work after 26D?"
    answer: "Legacy templates will fail ingestion if columns added in 26D are omitted. You must download the updated 26D FBDI templates from Oracle Help Center."
  - question: "How does 26D impact OIC automated inventory feed pipelines?"
    answer: "OIC integrations generating zip archives for 'Load Interface File for Import' must be updated if header column counts or date-time ISO format constraints change."
---

In Oracle Cloud SCM **26D**, several core interface tables—most notably `INV_TRANSACTIONS_INTERFACE`, `INV_TRANSACTION_LOTS_INTERFACE`, and `PO_HEADERS_INTERFACE`—undergo critical schema updates. If your enterprise uses Oracle Integration Cloud (OIC) or external 3PL integration feeds to generate CSV batches for automated ingestion, these changes represent an immediate regression risk.

In Part 2 of our readiness series, we examine the breaking column modifications, revised mandatory fields, and how to validate your OIC mapping stages in advance.

## Schema Modifications in INV_TRANSACTIONS_INTERFACE

Starting in 26D, Oracle introduces stricter validation headers to align with the Redwood REST foundation:

1. **`EXTERNAL_SYSTEM_REFERENCE` (Column 87)**:
   - Added as an optional attribute for external WMS tracking.
   - Any CSV file expecting hardcoded column counts without trailing delimiters will fail Tier 1 loading.
2. **Stricter UTC Timestamp Enforcement**:
   - The `TRANSACTION_DATE` column strictly enforces ISO-8601 formatting (`YYYY-MM-DDTHH:mm:ss`) when submitted via modern REST automated pipelines.

## Audit Query for Inbound OIC Staging Tables

Execute the following diagnostic query in your 26D test pod to verify table column sequence alignment against your OIC stage payloads:

```sql
SELECT column_name, column_id, data_type, data_length, nullable
FROM all_tab_cols
WHERE table_name = 'INV_TRANSACTIONS_INTERFACE'
  AND column_id >= 80
ORDER BY column_id;
```

Ensure your integration team updates the source CSV templates in OIC stage-file generation actions to maintain strict column sequence integrity before cutover.
