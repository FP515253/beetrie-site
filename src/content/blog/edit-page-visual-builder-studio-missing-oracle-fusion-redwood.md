---
title: "Edit Page in Visual Builder Studio is missing from Oracle Fusion Redwood"
description: "Check page extensibility and Visual Builder Studio access for the user and environment."
pubDate: 2026-10-19
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Visual Builder Studio", "Extensibility", "Workspaces"]
---

1. Confirm that the feature supports the type of extension required on that page. Use the page's product documentation to identify the relevant entry point and any privileges. Check whether the user can access Visual Builder Studio and the proper project or workspace.
2. Compare with a known extendable page in the same environment. If access works there, investigate support and scope for the original page. If access fails in both places, engage the administrator responsible for Visual Builder Studio provisioning and role assignment.
3. Verify that the intended page opens for editing in the correct project and environment.

## Use one known extendable page to isolate the issue

- **The menu entry is absent on every tested page.** Confirm the account can use Visual Builder Studio in the intended environment and has the access needed to reach its project or workspace. Compare with an authorized extension administrator.
- **The entry appears elsewhere but is missing on this page.** Check the exact task, whether it is Redwood, and what extension entry point the module exposes. A supported design surface can offer only selected properties for the region.
- **The editor launches but can't open the workspace.** Capture the environment, project, and exact access or open error. Verify the project membership and environment association before recreating the workspace.

## Official Oracle Documentation

- [Access Visual Builder Studio](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/access-visual-builder-studio.html)
- [SCM business rules and extension context](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/faicf/business-rules.html)
