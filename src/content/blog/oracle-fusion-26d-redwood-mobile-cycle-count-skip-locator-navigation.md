---
title: "Redwood mobile cycle count still asks for locator after Skip Locator Navigation"
description: "Diagnose why a 26D scheduled mobile cycle count still prompts for locator selection after enabling Skip Locator Navigation in Visual Builder Studio."
pubDate: 2026-12-17
module: "Redwood UI"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "26D", "Cycle Counting", "Visual Builder Studio", "Skip Locator Navigation"]
faq:
  - question: "Does Skip Locator Navigation hide the locator completely from mobile cycle counts?"
    answer: "No. It skips the intermediate locator selection screen in scheduled cycle counts for locator-controlled subinventories, while each item card continues to display its locator."
  - question: "Why would a scheduled mobile count still show the locator screen after I set the rule?"
    answer: "Common causes include editing the wrong rule set (outside Subinv Select), testing in preview without publishing/deploying to the target environment, or testing a manual count instead of a scheduled count."
---

**Verify that your `Skip Locator Navigation` business rule is configured on the `Subinv Select` step, published, and deployed to the exact environment users open.** In Oracle Fusion Cloud **26D**, enabling `Skip Locator Navigation` streamlines scheduled mobile cycle counts in locator-controlled subinventories by jumping directly from subinventory selection to the items awaiting count.

For general troubleshooting when VBS changes work in preview but not in a live pod, see our [Redwood preview vs. runtime deployment guide](/blog/oracle-redwood-business-rule-not-working/) and [person-and-record testing checklist](/blog/test-oracle-redwood-business-rules-person-and-record/).

## Reproduce with a controlled scheduled count

1. Pick a **locator-controlled subinventory** with active scheduled cycle count sequences (note that manual cycle count entry uses a different flow).
2. Capture the current mobile flow from cycle count selection -> subinventory selection -> next screen.
3. Confirm the **target environment URL** and extension version active on the user's mobile session.

## Isolate rule scope vs. deployment

1. **Check the `Subinv Select` rule**: Open Visual Builder Studio for the mobile cycle count page and confirm **Skip Locator Navigation** is enabled on the **Subinv Select** rule rather than a different page step or an overridden default rule.
2. **Verify branch, publish, and deployment status**: Confirm your workspace changes were published to the remote branch and deployed cleanly to the target pod (not just previewed in a local VBS workspace).
3. **Rule condition & priority conflicts**: Check if another business rule on the same rule set evaluates earlier and leaves the navigation flag disabled for that user role, organization, or subinventory context.

## Confirm expected 26D runtime behavior

Once the published extension is active in the target environment:

- Selecting the cycle count and **subinventory** navigates **directly to the list of items to count** without stopping at a separate locator selection page.
- Each item card **still displays its locator** so operators can verify the shelf location while entering counts.
- Capture before-and-after screenshots in your test pod across both a locator-controlled subinventory and a non-locator-controlled subinventory before promoting to production.

## Official Oracle Documentation

- [Oracle 26D scheduled cycle count configuration](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50242.htm)
- [Understand what will be shown at runtime in Visual Builder Studio](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/understand-what-will-be-shown-runtime.html)
