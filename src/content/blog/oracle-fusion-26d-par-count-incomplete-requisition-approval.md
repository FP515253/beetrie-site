---
title: "PAR count creates an Incomplete requisition in Oracle Fusion 26D"
description: "Check ORA_INV_PAR_COUNT_REORDER_APPROVAL when a 26D PAR count creates an Incomplete requisition instead of routing automatically for approval."
pubDate: 2026-12-17
module: "Procurement"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "PAR Count", "26D", "Requisitions", "Profile Options"]
faq:
  - question: "Why did a PAR replenishment count create an Incomplete requisition in Oracle 26D?"
    answer: "In 26D, the profile option ORA_INV_PAR_COUNT_REORDER_APPROVAL controls whether PAR-generated requisitions are created as Incomplete, routed with Approval Required, or Preapproved."
  - question: "Where do I investigate if the PAR requisition is created as Pending Approval instead of Incomplete?"
    answer: "Once the requisition is submitted and in Pending Approval, diagnose routing through approval tasks and Transaction Console rather than the PAR profile option."
---

**Trace the PAR replenishment request to its generated requisition and check the effective value of `ORA_INV_PAR_COUNT_REORDER_APPROVAL` for the submitting user.** In Oracle Fusion Cloud **26D**, Periodic Automatic Replenishment (PAR) counts can generate requisitions in `Incomplete` status instead of automatically submitting them for approval, depending on how this profile option is configured.

If your requisition **was** submitted and is stuck in `Pending Approval`, follow our [Pending Approval troubleshooting guide](/blog/oracle-fusion-requisition-pending-approval-no-po/).

## Compare the three profile outcomes

| Effective Profile Value | Resulting Requisition Status | Operational Impact |
| --- | --- | --- |
| **Incomplete** | `Incomplete` | Requisition stays in draft until a requester opens and submits it manually |
| **Approval Required** | `Pending Approval` | Requisition submits automatically and routes through Procurement approval rules |
| **Preapproved** | `Approved` | Requisition bypasses approval routing and proceeds directly toward sourcing/PO creation |

## Diagnostic steps in a test pod

1. **Trace the PAR count to the requisition**: Record the PAR location, count timestamp, replenishment request ID, and resulting requisition number.
2. **Check effective profile scope**: Inspect `ORA_INV_PAR_COUNT_REORDER_APPROVAL` at **Site**, **Product**, and **User** levels for the user or automated account running the PAR replenishment process (a user-level override can mask a site-level setting).
3. **Verify submitted approval routing separately**: If you update the profile to `Approval Required` and the requisition moves to `Pending Approval` without advancing, open the approval task or **Transaction Console** to debug the Procurement approval rules.

## Official Oracle Documentation

- [Oracle PAR requisition status and profile setup](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50251.htm)
- [How to recover approval exceptions using Transaction Console](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/how-you-recover-approval-exceptions-using-transaction-console.html)
