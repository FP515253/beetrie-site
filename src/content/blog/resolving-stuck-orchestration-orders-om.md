---
title: "Resolving Stuck Orchestration Orders in Oracle Cloud Order Management"
description: "Technical playbook for diagnosing and recovering DOO fulfillment lines trapped in Awaiting Shipping status due to interface orchestration faults."
pubDate: 2026-10-28
module: "Order Management"
readTime: "9 min read"
tags: ["Order Management", "DOO Orchestration", "Shipping Execution", "GOP", "Troubleshooting"]
faq:
  - question: "What causes DOO orchestration tasks to enter 'FAULT' status?"
    answer: "Tasks transition to FAULT when asynchronous integration endpoints (such as OIC pipelines or external 3PL web services) time out, return HTTP 500 errors, or return an unmapped response schema."
  - question: "Is it safe to force line status recovery using the DOO Task Recovery Workbench?"
    answer: "Yes, provided your engineering team has verified that no duplicate physical warehouse shipments occurred and that inventory reservations in INV_RESERVATIONS are reconciled."
---

In enterprise Oracle Cloud SCM deployments, distributed order orchestration (DOO) coordinates complex lifecycles across Pricing, Global Order Promising (GOP), Shipping Execution, and Receivables. However, when downstream 3PL systems delay inventory confirmations or a payload validation fails silently, lines become stranded in **"Awaiting Shipping"** or **"Supply Initiated"** states with no intuitive error displayed on the basic Order Management UI.

This guide provides technical consultants with diagnostic SQL queries, DOO task recovery procedures, and compensation patterns to safely clear orchestration bottlenecks without corrupting inventory reservations.

## Diagnosing the Root Cause

When a sales order line stalls, the UI often displays a generic yellow warning badge or persists in `Awaiting Shipping` despite the 3PL confirming dispatch. To inspect the true task state machine, query the internal orchestration tables:

```sql
SELECT 
    h.order_number,
    l.line_number,
    l.fulfill_line_number,
    l.status_code AS line_status,
    t.task_id,
    t.task_name,
    t.status_code AS task_status,
    t.error_message,
    t.start_date,
    t.completion_date
FROM doo_headers_all h
JOIN doo_fulfill_lines_all l ON h.header_id = l.header_id
JOIN doo_orchestration_steps s ON l.fulfill_line_id = s.fulfill_line_id
JOIN doo_orch_sys_tasks t ON s.step_id = t.step_id
WHERE h.order_number = :P_ORDER_NUMBER
ORDER BY s.step_sequence DESC;
```

Common diagnostic patterns:
- **`TASK_STATUS = 'FAULT'`**: An integration invocation (e.g., OIC calling 3PL shipping web service) failed due to a timeout or invalid response schema.
- **`TASK_STATUS = 'AWAIT_DEP'`**: The task is waiting on a prerequisite step that did not broadcast an event token due to a split line condition.
- **Locked Reservations**: An item line has reservations in `INV_RESERVATIONS` pointing to a subinventory that was subsequently deactivated or cycle-count locked.

## Step-by-Step Task Recovery Protocol

### 1. Replay via DOO Task Recovery Workbench

Before attempting database or backend payload injections, leverage Oracle's native task recovery engine:

1. Navigate to **Order Management Work Area** -> **Fulfillment Lines**.
2. Query the impacted order number and highlight the failed fulfillment line.
3. Select **Actions** -> **Recover Task**.
4. Choose **Retry** if the downstream 3PL endpoint was restored, or **Mark as Complete** if physical fulfillment has already been verified in WMS.
