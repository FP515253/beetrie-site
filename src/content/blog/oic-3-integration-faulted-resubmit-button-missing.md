---
title: "Oracle Integration 3 integration is faulted and the Resubmit button is missing"
description: "Determine whether the instance is recoverable and verify what the target already processed."
pubDate: 2026-10-30
module: "OIC"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "Faulted Instances", "Resubmit", "Error Recovery"]
---

1. Open Observability and locate the instance using its business identifier and time. Inspect the activity stream and the first failed action. Determine whether an earlier invocation already created or updated the downstream document.
2. Check the documented recovery conditions for the instance. Synchronous flows and scheduled flows with scheduled parameters cannot be resubmitted. Eligible asynchronous instances can have a limited recovery window, and the restart point depends on the design.
3. Fix the cause before resubmitting an eligible instance. For other instances, use the approved source retry path only after reconciling the target. Confirm a single business outcome and review linked resubmissions.

## Identify what can actually be retried

- **A recoverable asynchronous instance failed before sending anything.** Fix the data or connection error, confirm the source still represents the intended transaction, and use the eligible instance's Resubmit action. Verify the restart point and resulting target reference in the activity stream.
- **The first target call worked; the second action failed.** For example, the PO exists in Fusion but mailing a downstream status failed. Check where this integration resumes on resubmission and whether re-invoking PO creation is possible. Reconcile using the external business key before retrying.
- **Resubmit is absent for a synchronous call, a nonrecoverable schedule, or an expired instance.** Check the documented recovery eligibility and the original source request. Work with the source owner to resend a controlled event once the target's state is known. Escalate with the original and recovered instance IDs.

## Worked scheduled-batch recovery with scheduled parameters

Scheduled Oracle Integration 3 flows that declare **scheduled parameters** (such as `lastRunTimestamp` or `batchWindowStart`) are **nonrecoverable**—the **Resubmit** action is intentionally unavailable. When a mid-batch fault occurs:

1. **Capture execution context**: Record the original scheduled parameter values, business keys in the batch, and the last target operation that succeeded before the fault.
2. **Reconcile processed vs. pending keys**: Query the target application (or staging audit table) to split the batch into keys that already committed and keys still pending processing.
3. **Run an approved scoped rerun**: Where your integration supports parameter overrides or checkpoint recovery, trigger a scoped rerun passing only the original parameter window/checkpoint or pending key set, and verify a **single outcome** per business key.

## Official Oracle Documentation

- [Monitor integration message processing](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/monitor-message-processing-status-integrations.html)
- [Resubmit failed messages and recovery rules](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/resubmit-failed-messages.html)
