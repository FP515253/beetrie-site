---
title: "Oracle Fusion Redwood page or quick action is missing"
description: "Verify feature uptake, access, and the navigation entry for the specific task and release."
pubDate: 2026-10-20
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Quick Actions", "Opt-In", "Privileges", "26D"]
---

1. Identify the module, environment, release, and exact Redwood task. Open that feature's readiness notes to check its enablement or uptake instructions. Confirm any documented prerequisite, profile value, or opt-in for that feature.
2. Compare the affected user's role, page privilege, and organization access with a working user using authorized role information. Confirm the actual navigation path for the Redwood task.
3. Verify the page using a representative business role after the applicable change. Capture the release, task, and effective access if the page remains unavailable.

## Identify whether this is navigation, enablement, or access

- **The classic task is available, but no Redwood action appears.** Find the exact feature and release and verify its documented navigation and enablement. A rule for an existing Redwood page operates inside the page. It cannot make a page eligible for access by itself.
- **Several colleagues can open the action, but one role cannot.** Compare effective job or duty roles, page privileges, and data or organization access for the same task. Capture which action is absent and whether the user can reach the page through the documented navigation.
- **The page opens but a specific action is missing.** Test an eligible record and its current status. Compare the same action on a working record with the same role before changing role grants. A known record that behaves differently can expose a state or configuration distinction.

## Official Oracle Documentation

- [Inventory 26D actions and considerations](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-t78271.htm)
- [SCM Redwood business rules](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/faicf/business-rules.html)
