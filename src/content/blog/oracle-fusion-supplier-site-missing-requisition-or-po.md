---
title: "Oracle Fusion supplier site is missing on a requisition or purchase order"
description: "Check the active supplier site, its purchasing purpose, and assignments to the relevant business units."
pubDate: 2026-11-15
module: "Procurement"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Supplier Site", "Site Assignments", "Supplier Registration"]
---

1. Confirm the supplier, intended site, procurement business unit, and client or requisitioning business unit. Review the supplier site's status, effective dates, purchasing purpose, and applicable site assignment.
2. Compare the context against a working purchasing document. If the supplier was just registered, confirm registration approval and the setup needed for transactions. If only one buyer is affected, also check data access.
3. Verify that the site is available on a test line in the intended business unit before rerunning any affected process.

## Determine whether the site is unavailable for everyone

- **The supplier is selectable but the site is absent.** Check that the site is active, has the relevant purchasing purpose, and has an active assignment for the client business unit within the procurement relationship. A valid site for Business Unit A can be unavailable to Business Unit B.
- **A site exists but only a new requester or buyer can't select it.** Compare working and failing users on the same type of document and business unit. Verify the effective data access and transaction role before adding another site assignment.
- **A newly registered supplier appears without the intended purchasing site.** Confirm what was created by registration and whether the purchasing site and assignment were created and activated. Verify they are available for that business unit before trying automatic sourcing.

## Official Oracle Documentation

- [Supplier sites and site assignments](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/supplier-sites-and-supplier-site-assignments.html)
- [Supplier registration](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/supplier-registration-process.html)
