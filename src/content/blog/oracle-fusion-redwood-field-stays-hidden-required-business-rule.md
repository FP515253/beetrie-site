---
title: "Oracle Fusion Redwood field stays hidden or required after a business rule change"
description: "Confirm the field is exposed for configuration and trace which rule applies at runtime."
pubDate: 2026-10-18
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Visual Builder Studio", "Rule Set Editor", "Field Properties"]
---

1. Open the correct page, region, and field in Visual Builder Studio. Check whether the field's visibility, required, or read-only property is exposed for the page. Review the rule condition and field property.
2. Test the same record type and role as the affected user. Inspect matching rules and their order using the runtime behavior guidance. Check whether the rule applies to the intended create or edit context.
3. Verify the behavior for both a matching and a nonmatching user or record. If save still fails, capture the validation message and check application rules and access.

## Inspect the rule that has the last word for this field

- **The same field appears on several pages or regions.** Select the exact create, edit, or detail context and verify the property is exposed there. Where a feature documents changing Hidden to Visible, test it on a record and action to which that field applies.
- **Two rules match with conflicting properties.** Use the Rule Set Editor's runtime guidance. Oracle describes evaluation from the bottom with the topmost matching override taking precedence when rules set the same property. Review the same field under the affected role and record attributes before changing the rule order.
- **The field looks optional but save still requires it.** Capture the exact validation and check whether it comes from an application policy, a business object, or a separate field. Verify the backend requirement together with the UI hint before changing how the field is shown.

## Official Oracle Documentation

- [Configure rules in the rule set editor](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/configure-layout-express-mode.html)
- [Understand runtime rule behavior](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/understand-what-will-be-shown-runtime.html)
