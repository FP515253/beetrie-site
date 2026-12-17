---
title: "When an OIC file submission succeeds but the Fusion import fails"
description: "Explain the difference between submitting an import, accepting the records, and receiving completion status."
pubDate: 2026-10-31
module: "OIC"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "FBDI", "ERP Adapter", "Callbacks", "Reconciliation"]
---

An integration sends a file and receives a scheduled process reference. The project team sees a successful submission. Later, Procurement finds that one business record in the file was rejected. Both results can be accurate because they describe different steps.

Keep the file reference, integration instance ID, Fusion request ID, and target document or rejected row together. When the completion notification arrives, reconcile the imported and rejected counts for the same batch. This gives the team enough information to retry just the affected work through its approved process.

## Sample reconciliation

A file has 20 source rows. The import log accepts 18 and rejects 2. First tie the 18 accepted rows to their target references. Then identify which rejected inputs can be corrected and resubmitted through the agreed flow. Retain the original batch ID so a later callback can be matched to the correct run.

## Official Oracle Documentation

- [Oracle file-based data import solution](https://docs.oracle.com/en/solutions/import-data-for-enterprise-resource-planning/)
- [Configure ERP Adapter callbacks](https://docs.oracle.com/en/cloud/paas/application-integration/erp-adapter/configure-callbacks.html)
