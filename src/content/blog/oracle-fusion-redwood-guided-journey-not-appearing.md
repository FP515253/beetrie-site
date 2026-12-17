---
title: "Oracle Fusion Redwood Guided Journey does not appear on a page"
description: "Check the page's support, the journey setup, and where the journey is assigned."
pubDate: 2026-10-15
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Guided Journeys", "Visual Builder Studio", "Setup"]
---

1. Identify the exact Redwood page or flow and verify it supports the relevant guided journey configuration. Confirm the journey and tasks are configured in Setup and Maintenance and that the intended assignment or business rule references them.
2. Compare the intended role and record conditions with the test context. If a page extension controls the assignment, confirm it is deployed in the environment being tested.
3. Verify that the intended user sees the journey and can open the applicable tasks on the expected page.

## Trace the journey from setup through the page context

- **The journey isn't attached to this task.** Confirm the exact page supports it, and verify the configured journey and task assignment. A journey shown on a list page may need a separate supported configuration for an edit page.
- **One role or record sees it and another does not.** Compare the assignment conditions and the data used at runtime. If an extension reads a context value, use cases that populate and omit that value when testing.
- **The banner appears but the task will not open.** Capture the task error and verify the relevant access or linked resource for that user. A visible journey confirms the page association, while opening a task can depend on separate access.

## Official Oracle Documentation

- [Guided Journeys for Redwood pages](https://docs.oracle.com/en/cloud/saas/readiness/scm/24d/plm24d/24D-plm-wn-f35056.htm)
- [SCM Redwood business rules](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/faicf/business-rules.html)
