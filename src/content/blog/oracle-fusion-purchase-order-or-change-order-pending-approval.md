---
title: "Oracle Fusion purchase order or change order is pending approval"
description: "Use document history and the active change order to distinguish an assigned approval from an approval exception."
pubDate: 2026-11-13
module: "Procurement"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Purchase Orders", "Change Order", "Approval History"]
---

1. Find the PO and identify whether the original purchase order or a later change is in approval. Open the corresponding document history or approval details and note the last action, approver, and timestamp.
2. When a workflow task exists, confirm it reached the correct participant. If the approver cannot be resolved or a task failed, give the procurement administrator the document reference and workflow error so they can inspect the appropriate transaction.
3. After the decision, verify the approved version and supplier communication status where the business process requires it.

## Read the status of the correct document version

- **Initial PO approval is in progress.** Open approval history for the current document. Check the current approver and last action, then determine whether there is an assigned task or an exception. The requester may only see the resulting purchasing status.
- **Original PO is Open but a change is Pending Approval.** Inspect the active change order and its approval history. Compare the changed schedule or price to the approved baseline before telling Receiving or a supplier which version applies.
- **Approval finished but the supplier has not received the PO.** Verify the approved version and its communication history. An approval completion and a successfully dispatched supplier document are separate milestones.

## Official Oracle Documentation

- [Purchase order statuses](https://docs.oracle.com/en/cloud/saas/procurement/25d/oaprc/purchase-order-statuses.html)
- [Purchasing document history](https://docs.oracle.com/en/cloud/saas/procurement/25c/oaprc/document-history-for-purchasing-documents.html)
- [Find the current document or change-order approver](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/how-can-i-find-the-approver-with-whom-the-document-or-an-active.html)
