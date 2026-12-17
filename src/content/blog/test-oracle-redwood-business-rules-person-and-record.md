---
title: "Test Oracle Redwood business rules with the person and record that trigger them"
description: "Use two realistic contexts to verify that an extension affects the intended business flow."
pubDate: 2026-10-21
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Visual Builder Studio", "Business Rules", "QA Testing"]
---

A team makes a warehouse field required in one business context. The preview looks right, but users in a different context see unexpected behavior. Retest with an example that should match the rule and one that should fall outside it. Use the same page, role, and action the users perform.

Keep a short record of the field, conditions, intended runtime behavior, and deployed extension version. When another rule changes, reuse those two test cases to see whether the expected behavior still holds.

## Example acceptance check

In a test record that meets the rule, verify that the intended field is visible, required, or read-only as designed. Open a second record that falls outside the condition. Confirm both records still save through their respective workflows before promoting the extension.

## Official Oracle Documentation

- [Configure rules in the rule set editor](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/configure-layout-express-mode.html)
- [Understand what is shown at runtime](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/understand-what-will-be-shown-runtime.html)
