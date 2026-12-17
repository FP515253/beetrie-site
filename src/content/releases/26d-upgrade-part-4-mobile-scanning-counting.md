---
title: "Oracle Inventory Management 26D: Part 4 - Mobile Scanning & Cycle Counting Updates"
description: "Oracle Inventory 26D updates for concatenated barcode scanning, scheduled and manual cycle counts, item descriptions, on-hand visibility, and lot attributes."
pubDate: 2026-12-17
releaseVersion: "26D"
releaseNoteTitle: "Oracle Cloud SCM 26D Quarterly Upgrade"
partNumber: 4
module: "Inventory"
actionRequired: "Opt-In Feature"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["26D Release", "Inventory", "Mobile Scanning", "Cycle Counting", "Redwood UI", "VBS", "Barcode"]
releaseSubnotes:
  - feature: "Concatenated Barcode Location Parsing"
    impact: "Extends concatenated barcode scanning to subinventory and locator fields alongside item, lot, and serial fields when operators follow the expected scan sequence."
    actionRequired: "Opt-In Feature"
  - feature: "Skip Locator Navigation in Scheduled Cycle Counts"
    impact: "Routes locator-controlled scheduled cycle counts directly from subinventory selection to items awaiting count once enabled via a published VBS business rule."
    actionRequired: "Opt-In Feature"
  - feature: "Save and Record Next for Manual Cycle Counts"
    impact: "Retains subinventory and locator context when opening the next manual cycle count entry (physical inventory counting remains outside scope)."
    actionRequired: "Opt-In Feature"
  - feature: "Item Descriptions & On-Hand Visibility on Mobile Counts"
    impact: "Displays item descriptions and applicable revisions on mobile item cards and honors the Show on-hand quantity when counting setting for blind vs. guided counts."
    actionRequired: "Opt-In Feature"
  - feature: "Mobile Lot Attribute Viewing & Capture"
    impact: "Supports viewing existing lot attributes and capturing material status, grade, expiration, maturity, and retest dates when exposed via VBS business rules."
    actionRequired: "Opt-In Feature"
faq:
  - question: "Does Save and Record Next retain location context for physical inventory counts in 26D?"
    answer: "No. Retaining subinventory and locator context via Save and Record Next applies to manual cycle counts; physical inventory counting is outside its scope."
  - question: "How do teams enable Skip Locator Navigation or mobile lot attribute fields in 26D?"
    answer: "Both require exposing and publishing the corresponding configuration through Visual Builder Studio (VBS) business rules in the target environment."
  - question: "Can teams still run blind cycle counts with 26D mobile updates?"
    answer: "Yes. Mobile cycle count entry honors the existing Show on-hand quantity when counting setting in your cycle count configuration, so blind count workflows can keep recorded stock hidden."
---

*Part 3 of the Oracle Inventory Management 26D track · Part 4 of the BeeTrie 26D Upgrade Series.*

A warehouse associate may scan an item, confirm its location, record a count, and repeat the process across many shelves. Each repeated selection or missing piece of information adds work. Oracle Fusion Cloud Inventory Management **26D** introduces several mobile improvements that address those everyday steps.

## Capture more information from one scan

26D extends concatenated barcode support to subinventory and locator information. One configured barcode can populate the applicable item, location, lot, and serial fields in supported mobile transactions. The barcode format must identify the fields, and operators must follow the transaction’s expected scan sequence. This offers a way to reduce repeated scanning while preserving transaction validation. [[1]](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50238.htm)

## Simplify scheduled counts by location

For locator-controlled subinventories, an optimized scheduled cycle count flow can take users from cycle count and subinventory selection directly to the items awaiting count. Each item card still shows its locator. This is particularly useful where locators hold one or a few items. Enabling the flow requires a published Visual Builder Studio business rule. [[2]](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50242.htm)

> **Troubleshooting tip:** If your scheduled mobile count still prompts for locator selection after enabling the rule, see our [26D Skip Locator Navigation VBS diagnostic guide](/blog/oracle-fusion-26d-redwood-mobile-cycle-count-skip-locator-navigation/).

## Continue manual counts without reselecting the location

During manual cycle count entry, **Save and Record Next** records the current count and opens another entry with the subinventory and locator retained. Users can change those values when moving elsewhere. This enhancement applies to manual cycle counts; physical inventory counting is outside its scope. [[3]](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50252.htm)

## Give counters useful item context

Mobile item cards can display item descriptions during physical inventory and cycle counts, helping operators verify an item when its number alone is unclear. Revision information appears where applicable. [[4]](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50247.htm)

Mobile cycle count entry also supports the existing **Show on-hand quantity when counting** setting. Teams that enable it can see recorded stock during entry; teams using blind counts can keep that information hidden through the cycle count configuration. The organization’s counting approach remains the deciding factor. [[5]](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50243.htm)

## Capture lot details at the point of work

Supported mobile flows can show attributes for an existing lot and capture attributes when entering a new lot. Examples include material status, grade, expiration date, maturity date, and retest date. The relevant fields must be exposed through Visual Builder Studio business rules. [[6]](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50236.htm)

## Adoption checklist for test pods

For adoption, start with a representative aisle or counting session:

1. Check real warehouse labels against your concatenated barcode field mappings and scan sequence.
2. Confirm item descriptions and revisions render clearly on mobile count cards.
3. Test scheduled counts (with VBS **Skip Locator Navigation**) and manual counts (**Save and Record Next**) separately.
4. Review on-hand visibility against the intended blind or guided counting procedure.
5. Verify any required VBS lot attribute fields are published to the target pod.

The opportunity in 26D is to make the operator’s next step easier: identify the item, confirm the location, capture the right details, and continue the task.

*Next in the series: inventory attributes and transaction controls, including grade, expiration dates, and electronic records.*

## Official Oracle references

1. [Capture location fields from a configured barcode](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50238.htm)
2. [Simplify scheduled cycle counts in locator-controlled subinventories](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50242.htm)
3. [Continue manual cycle counts with location context retained](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50252.htm)
4. [Show item descriptions during mobile counts](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50247.htm)
5. [Control on-hand visibility during mobile cycle counts](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50243.htm)
6. [View and capture mobile lot attributes](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50236.htm)
