---
title: "Oracle ERP Cloud Adapter FBDI import callback is not received"
description: "Trace the Fusion import request, row results, and configured OIC callback to explain a missing completion notification."
pubDate: 2026-12-06
module: "OIC"
readTime: "7 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "ERP Adapter", "FBDI", "Callback", "SOAP", "ErpImportBulkDataEvent"]
faq:
  - question: "What should I check first when an OIC FBDI integration submits a file but receives no callback?"
    answer: "Verify whether the upload and business import job actually succeeded, whether the integration design expects a SOAP callback or an ErpImportBulkDataEvent business event, and check whether a callback instance exists with an unmapped correlation key."
---

1. Capture the file or batch reference, integration instance, and Fusion scheduled process request IDs. Confirm the load and business import outcomes, including row-level errors. A successful submission can precede a failed data import.
2. Check the callback configuration appropriate to your integration design (**Business Event** vs. **SOAP Callback**). Verify the intended receiver is active and inspect the callback failure or event evidence for the configured mechanism.
3. Confirm the callback or documented status handling correlates to the original batch. Reconcile created target records before submitting the same file again.

## Branch 1: Event-based callback (`ErpImportBulkDataEvent`) is missing

When an Oracle Integration 3 flow relies on the event-based Oracle ERP Cloud Adapter callback (`ErpImportBulkDataEvent`) and the Fusion import reaches a terminal state (`SUCCEEDED`, `WARNING`, or `ERROR`) with no OIC receiver instance created:

1. **Correlate keys**: Record the Fusion job request ID, batch key, and the outbound OIC submission instance ID.
2. **Verify selected import process & event subscription**: Confirm the ERP Adapter import configuration selected the intended import process and enabled event generation for completion.
3. **Check receiver activation & subscription**: Confirm the receiving OIC integration is **Active** and subscribed to the matching ERP connection and `ErpImportBulkDataEvent`.
4. **Inspect ERP event delivery diagnostics & OIC Observability**: Compare a working import + callback pair against the finished import with no receiver instance. Check Fusion event delivery logs/diagnostics for rejected or undelivered events.

## Branch 2: SOAP-based callback is missing

If your integration uses the **SOAP callback mechanism** (`onJobCompletion` / adapter SOAP callback URL) rather than `ErpImportBulkDataEvent`:

- Verify the callback URL, security policy, and Fusion callback certificate/credentials.
- Confirm the SOAP callback endpoint is active and reachable from Oracle Fusion Cloud.

## Branch 3: Callback arrived but failed to update batch status

Sometimes a callback instance **does** appear in OIC Observability, yet the tracking table or original batch still reads `Pending`:

- Compare the Fusion **Request ID**, source **batch key**, and correlation mapping between the submission and callback instances.
- Inspect the first failed downstream step inside the callback instance (such as a status-update API call or DB write).
- **Confirm existing target records in Fusion before retrying**, so you do not duplicate already imported transactions.

## Official Oracle Documentation

- [Oracle file-based import solution](https://docs.oracle.com/en/solutions/import-data-for-enterprise-resource-planning/)
- [Configure ERP Adapter callbacks](https://docs.oracle.com/en/cloud/paas/application-integration/erp-adapter/configure-callbacks.html)
- [Oracle ERP Adapter business event troubleshooting](https://docs.oracle.com/en/cloud/paas/application-integration/erp-adapter/business-event-issues.html)
- [Troubleshoot ERP Adapter SOAP-based callbacks](https://docs.oracle.com/en/cloud/paas/application-integration/erp-adapter/oracle-erp-cloud-callback-not-received.html)
