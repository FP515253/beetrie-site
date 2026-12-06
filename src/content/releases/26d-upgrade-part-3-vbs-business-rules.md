---
title: "Oracle SCM 26D Upgrade: Part 3 - VBS Express Rules & Order Page Extension"
description: "Guide to deploying Visual Builder Studio express rules for Redwood Order Management and Inventory pages before legacy Page Composer customizations freeze."
pubDate: 2026-10-29
releaseVersion: "26D"
partNumber: 3
module: "Redwood UI"
actionRequired: "Opt-In Feature"
readTime: "6 min read"
tags: ["Visual Builder Studio", "VBS", "Redwood UI", "26D Release", "Order Management"]
faq:
  - question: "What happens to our Page Composer customizations on migrated pages?"
    answer: "Page Composer customizations do not automatically port to Redwood. You must recreate UI business rules and field visibility within Visual Builder Studio (VBS)."
  - question: "Are VBS express rules supported across all Redwood SCM modules?"
    answer: "Most primary Redwood pages in Inventory, Order Management, and Procurement support express rules, though certain complex child sub-tabs require full VBS workspace extensions."
---

With legacy Page Composer nearing complete obsolescence for modern Oracle Cloud pages, Oracle Cloud SCM **26D** expands the express business rules engine inside **Visual Builder Studio (VBS)**. Functional teams can now enforce dynamic field validation, hide sensitive cost fields from unauthorized warehouse users, and pre-populate default shipping carriers directly in the browser.

In Part 3 of our series, we walk through configuring VBS express rules for Redwood Order Management and Inventory pages without writing custom JavaScript.

## Why Migrate from Classic Page Composer to VBS?

Classic Page Composer sandbox customizations were tied directly to ADF Metadata Services (MDS) layers. In contrast, VBS express rules compile into optimized client-side JSON declarative metadata:

- **Near-Zero Latency**: UI conditions execute instantly in the user's browser without round-tripping to the ADF backend.
- **Git-Backed Version Control**: Every rule is tracked in an enterprise Git repository inside Oracle Developer Cloud Service, complete with pull request reviews.
- **Granular Role Targeting**: Dynamically adjust field visibility based on user job roles or specific inventory organization parameters.

## Configuring a Sample Express Rule

1. From any Redwood Order Entry screen, open the user menu and select **Edit Page in Visual Builder**.
2. Create or select a development workspace attached to your test pod branch.
3. In the left panel, navigate to **Business Rules** -> **Rule Sets**.
4. Define a condition:
   - *If `Customer Type == 'Internal'` then set `Shipping Method` to `Required` and default to `Fleet Delivery`.*
5. Publish the extension draft to your test pod sandbox for end-to-end user acceptance testing.
