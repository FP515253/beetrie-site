---
title: "How Redwood pages and Visual Builder Studio business rules work in Oracle Fusion SCM"
description: "Learn how delivered Redwood experiences, page extensions, and task access fit together."
pubDate: 2026-10-22
module: "Redwood UI"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Visual Builder Studio", "Business Rules", "26D"]
---

Redwood is the user experience used by many Oracle Fusion Cloud SCM tasks. On supported pages, administrators can use Visual Builder Studio to configure the fields and regions made available by the application, including properties such as visibility and required status where the page supports them.

Start with the exact task and check the documentation for your release. Confirm the delivered page and role access, then identify the smallest supported extension for the business requirement. For instance, a mobile inventory team can check the 26D notes for which lot fields can be exposed.

## Example to try

Check that an operator and an extension administrator can each open the intended page for their role. Then test one attribute on a supported mobile flow with a matching item and a different item. Confirm whether the field appears at runtime after publishing to the intended test environment.

## Official Oracle Documentation

- [SCM Redwood business rules](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/faicf/business-rules.html)
- [26D mobile lot attribute configuration](https://docs.oracle.com/en/cloud/saas/readiness/scm/26d/inv26d/26D-inventory-wn-f50236.htm)
