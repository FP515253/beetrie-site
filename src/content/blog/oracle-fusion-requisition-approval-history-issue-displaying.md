---
title: "Oracle Fusion requisition approval history — Issue in displaying history"
description: "Determine whether requisition approval history failed to display, the workflow has yet to start, or a workflow error blocked approval routing."
pubDate: 2026-12-17
module: "Procurement"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Procurement", "Requisitions", "Approval History", "Transaction Console", "26D"]
faq:
  - question: "Does 'Issue in displaying history. Please contact administrator.' always mean the approval workflow failed?"
    answer: "No. The message can appear when the approval history UI fails to render, when the workflow has not finished initializing after submission, or when an approval rule error halted routing."
  - question: "What extra diagnostic information is available in Oracle Fusion 26D?"
    answer: "In 26D, Procurement provides clearer diagnostic messages and an optional Approval error details drawer showing the failing rule set, rule, and cause."
---

**Separate a history-display issue from an unstarted workflow or a workflow routing error before restarting approval.** When users open a requisition and see `"Issue in displaying history. Please contact administrator."`, the symptom alone does not tell you whether the approval engine errored or the UI simply could not load the task history.

For broader stuck-requisition triage (including approved lines missing a purchase order), see our [Pending Approval and PO creation guide](/blog/oracle-fusion-requisition-pending-approval-no-po/).

## Collect baseline evidence from the requisition

1. **Record requisition status and submission time**: Note whether the requisition is `Pending Approval`, `Incomplete`, or `Approved`, and how recently it was submitted.
2. **Capture the exact action**: Document which page or button produced `"Issue in displaying history. Please contact administrator."` (for example, opening the approval tab on a newly submitted requisition vs. an older document).
3. **Check whether tasks exist in BPM / Transaction Console**: Have an authorized administrator search for the requisition number in **Transaction Console** (and BPM Worklist if used) to see if an approval transaction is **Running**, **Completed**, or **Failed**.

## Distinguish the three causes

- **Approval workflow has yet to start or finish initializing**: Immediately after submission, asynchronous workflow creation can lag behind the UI refresh. Confirm in Transaction Console whether the transaction is queued or running before taking corrective action.
- **Approval routing failed on a rule or hierarchy gap**: If Transaction Console shows a **Failed** status, capture the fault details. In **26D**, use the **Approval error details** drawer (when available) to record the exact **rule set**, **rule**, and **cause** (such as a missing supervisor or invalid approval group).
- **Workflow is healthy, but the history display failed**: If an active or completed task exists and approvers can see/act on their notifications normally, the issue is isolated to displaying the history region rather than approval routing.

## Choose recovery vs. display investigation

| Transaction Console State | Meaning | Recommended Action |
| --- | --- | --- |
| **Failed** with rule/hierarchy error | Approval routing halted | Fix the underlying rule or approver setup, then use Transaction Console **Recover** once |
| **In Progress / Running** with active assignee | Workflow is alive; history view failed to render | Do not withdraw or restart; investigate UI/session or Redwood/ADF display context |
| **No transaction created** after extended wait | Submission did not launch workflow | Verify document status and submission logs before re-submitting |

Confirm the tested UI wording in your deployed release before escalating, and verify after recovery that the intended approver receives a single active task.

## Official Oracle Documentation

- [Oracle 26D requisition approval diagnostics](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/ssproc26d/26D-ssproc-wn-f47410.htm)
- [How to recover approval exceptions using Transaction Console](https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/how-you-recover-approval-exceptions-using-transaction-console.html)
