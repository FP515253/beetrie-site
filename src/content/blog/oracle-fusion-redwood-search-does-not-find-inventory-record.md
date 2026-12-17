---
title: "Oracle Fusion Redwood search does not find an existing inventory record"
description: "Check active search criteria and data access before investigating a missing record."
pubDate: 2026-10-17
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Inventory Search", "Saved Searches", "26D"]
---

1. Clear the saved search and active filters on the affected page, then search using a stable item or transaction reference. Check organization, status, and any date or time criteria. Compare with a known record that should appear under the same filters.
2. Verify the record exists in the correct module and environment. If an authorized user sees it under the same criteria, investigate data access. If nobody can find it, capture the query and page behavior and use that page's documentation to determine whether an indexing or other search process applies.
3. Confirm the expected record appears with a minimal filter set, then reapply the required business filters.

## Find why a record disappears from a particular view

- **Record appears after clearing saved search.** Reapply existing criteria one at a time. For timestamped transactions, verify the application's date and time handling for the user's time zone and the selected scope.
- **Administrator finds it but the user cannot.** Match the record's organization and transaction status, and verify data access for the affected role. Check permission differences before assuming search indexing is at fault.
- **Nobody finds a newly created record.** Verify that the create or import actually completed, that the record is eligible for the list, and that any search-specific process required for that page has run. Use product documentation for the specific page before running an indexing process.

## Official Oracle Documentation

- [Redwood inventory saved searches](https://docs.oracle.com/en/cloud/saas/readiness/scm/25b/inv25b/25B-inventory-wn-f36652.htm)
- [26D Redwood date and time search](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50257.htm)
