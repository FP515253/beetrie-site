---
title: "Oracle Integration 3 mapper drops child rows or sends blank fields"
description: "Inspect the runtime payload and test with multiple child rows to verify the mapping."
pubDate: 2026-10-24
module: "OIC"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "XSLT Mapper", "Data Mapping", "Repeating Elements"]
---

1. Compare source and mapped output at the failed action using sanitized data. Verify the field path, namespace, optional elements, repeating parent context, and target loop. A sample containing one row can miss an incorrect mapping of repeating children.
2. Test zero, one, and multiple children, and include an optional field that is absent. Check the output format and values against the target contract.
3. Verify accepted row counts and values in an authorized test integration before promoting the mapping.

## Compare actual source and mapped payloads

- **First child row survives and the rest disappear.** Use a payload with two different child IDs under one parent, then two parents with children. Check the target repeating element and whether the source loop is scoped to the correct parent. Compare counts and parent/child relationships after mapping.
- **A field is blank only for one version of the input.** Compare the real node path, namespace, optional ancestor, and type with the schema imported into the mapper. Check an absent value separately from a zero or an empty string.
- **Mapping output contains the value but Fusion ignores it.** Inspect the target contract, expected representation and allowed fields for that operation. If validation rejects the value, capture the response and investigate the target field, not the source loop.

## Official Oracle Documentation

- [Map data in Oracle Integration](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/map-data.html)
