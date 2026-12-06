---
title: "Oracle SCM 26D Upgrade: Part 1 - Mandatory Redwood Pick Wave Transition"
description: "Technical audit of mandatory Redwood Pick Wave workbench migration, ORA_INV_PICKING_REDWOOD_ENABLED profile options, and custom role REST privilege diffs."
pubDate: 2026-10-15
releaseVersion: "26D"
partNumber: 1
module: "Inventory"
actionRequired: "Mandatory Action"
readTime: "7 min read"
tags: ["Redwood UI", "26D Release", "Inventory", "Pick Wave", "Privileges"]
faq:
  - question: "Can we postpone the Redwood Pick Wave transition in Oracle 26D?"
    answer: "No. Release 26D permanently retires classic Responsive ADF pick wave pages, making the Redwood Pick Wave workbench mandatory across all production pods."
  - question: "Which profile option controls the Redwood Pick Wave workbench?"
    answer: "The profile option ORA_INV_PICKING_REDWOOD_ENABLED defaults to 'Y' in 26D and cannot be toggled back to 'N' once the update completes."
  - question: "What duty roles are required to access Redwood Pick Wave release?"
    answer: "Users must be granted the aggregate privilege 'INV_MANAGE_PICK_WAVE_REDWOOD_PRIV' and the corresponding REST resource endpoints."
---

With Oracle Cloud SCM release **26D**, Oracle accelerates the retirement of several legacy Responsive ADF UI screens in favor of the high-performance Oracle Redwood design system. For enterprise operations managing high-volume warehouse pick waves, lot-controlled inventory movements, and sales order fulfillment, this transition is not merely cosmetic—it impacts business rules, security privileges, and personalizations implemented via Visual Builder Studio (VBS).

In Part 1 of our 5-part readiness series, we cover the specific profile options, security privilege mappings, and non-production regression steps your technical team must execute before 26D arrives in your production environment.

## Key Redwood Replacements in Scope for 26D

The following key functional areas transition to Redwood as either default or enforced:

1. **Pick Wave Release & Dispatch Console (`INV`)**:
   - Replaces the multi-tab Responsive Pick Wave console with the unified Redwood Pick Wave Workbench.
   - Profile Option: `ORA_INV_PICKING_REDWOOD_ENABLED` (Default shifts from `N` to `Y`).
2. **Order Management Header & Line Action Center (`FOM`)**:
   - Modernized customer order entry with real-time Global Order Promising (GOP) supply allocation feedback.
   - Profile Option: `ORA_FOM_ORDER_ENTRY_REDWOOD_ENABLED`.
3. **Item Subinventory Transfers & Cycle Count Approvals**:
   - Mobile-optimized tablet view with integrated barcode parsing and immediate subinventory lot balance validation.

## 1. Security Privilege & Duty Role Alignment

A frequent point of friction in test pods during early 26D drops is missing aggregate privileges. Redwood pages frequently query new microservice REST endpoints (`/fscmRestApi/resources/11.13.18.05/...`) rather than traditional ADF View Objects.

Ensure your custom Inventory Specialist and Order Manager job roles contain the updated REST privileges:

```sql
-- Audit roles missing the 26D Redwood Picking Execution Privilege
SELECT r.role_name, r.role_common_name, p.privilege_name
FROM fnd_roles_vl r
JOIN fnd_role_privileges rp ON r.role_id = rp.role_id
JOIN fnd_privileges_vl p ON rp.privilege_id = p.privilege_id
WHERE p.privilege_name IN (
    'INV_VIEW_INVENTORY_RESERVATIONS_REST_PRIV',
    'INV_MANAGE_PICK_WAVE_REDWOOD_PRIV',
    'FOM_CREATE_ORDER_REDWOOD_PRIV'
)
ORDER BY r.role_name;
```

If your enterprise relies on customized roles rather than seed roles, these privileges must be manually incorporated into your custom duty hierarchies.
