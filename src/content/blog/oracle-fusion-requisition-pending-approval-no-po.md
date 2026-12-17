---
title: "Oracle Fusion requisition stuck in Pending Approval or approved without a PO"
description: "Identify whether a requisition is waiting for approval, needs buyer action, or failed automatic purchase order creation."
pubDate: 2026-12-11
module: "Procurement"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Pending Approval", "Transaction Console", "Generate Orders", "26D"]
faq:
  - question: "What should I check when a requisition is Pending Approval with no approver or task?"
    answer: "Distinguish information that has yet to load from a rule evaluation error. On 26D, open Approval error details to capture the rule set, rule, and cause before routing to Transaction Console recovery."
  - question: "Why would an Approved requisition header have a line without a PO?"
    answer: "Individual lines can be returned or withdrawn while the header remains Approved, or an approved line intended for automatic creation may lack a buyer, supplier site, eligible agreement, or Generate Orders run."
---

**Check the affected line and determine whether approval is still in progress or purchasing has yet to create the order.** Each stage has different evidence and a different owner.

1. **Find the affected requisition line.** Compare the header and line statuses and check whether the line already references a purchasing document.
2. **For Pending Approval, identify the current task.** Open the available approval details. If a task is assigned and waiting, confirm the routing and follow the organization's approval process. If no approver received a task or the workflow shows an error, use the Pending Approval link to inspect Action Details and capture the approval error.
3. **Route workflow failures to the administrator.** Have an authorized administrator review the transaction in Transaction Console and use its documented recovery after correcting the issue. Verify that the correct approver receives the task or that the approval advances as expected.
4. **For Approved without a PO, check the purchasing path.** Confirm whether the line is expected to be processed by a buyer or created automatically. For automatic creation, inspect the buyer, supplier and site, item purchasing eligibility, source agreement, and agreement settings. For grouped orders, check the applicable Generate Orders run. If the line requires negotiation or buyer action, send it to the appropriate purchasing queue.
5. **Verify the downstream outcome.** Confirm the purchase order line is linked to the requisition line and check its own approval and communication status where applicable. If a purchase order already exists, use its document history to investigate.

## Compare the approval task with the requisition line

- **Pending Approval with an assigned approver.** Read the most recent action and who received the current task. If the approver is unavailable, follow the team's documented delegation or reassignment process. The pending status alone gives no reason to restart approval.
- **Pending Approval with no task or no approver.** Distinguish information that has yet to load from a rule evaluation error. Where available on 26D, open **Approval error details** and capture the rule set, rule, and cause. An eligible approver missing from a hierarchy and a rule with invalid configuration go to different owners. If users see `"Issue in displaying history. Please contact administrator."`, follow our [approval history diagnostic guide](/blog/oracle-fusion-requisition-approval-history-issue-displaying/).
- **Header Approved, one line has no PO.** Check the status on that line, which can be returned or withdrawn while the header stays Approved. If the line is approved and available to a buyer, investigate sourcing and automation only if the line was intended for automatic creation.
- **Approved line has an agreement and no document.** Confirm the assigned buyer, supplier site, and automatic generation option. If grouped requisition processing applies, look up the specific **Generate Orders** run. Use the purchasing document reference on the line as evidence of success.

**Capture for escalation.** Requisition and line number, business unit, line status, action history or workflow error, expected buyer or sourcing path, and any existing purchase order reference.

## Official Oracle Documentation

- [Oracle 26D approval error details](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/ssproc26d/26D-ssproc-wn-f47410.htm)
- [Oracle pending approval guidance](https://docs.oracle.com/en/cloud/saas/procurement/25d/oaprc/what-can-i-do-if-my-requisition-remains-in-pending-approval-status-for-a-long-time.html)
- [Transaction Console recovery](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/how-you-recover-approval-exceptions-using-transaction-console.html)
- [Automatic PO troubleshooting](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/why-my-requisition-wasn-t-automatically-converted-into-a.html)
