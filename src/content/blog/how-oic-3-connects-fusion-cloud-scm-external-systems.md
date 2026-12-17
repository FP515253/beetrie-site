---
title: "How Oracle Integration 3 connects Fusion Cloud SCM to external systems"
description: "Understand the trigger, connection, mapping, and monitoring steps in an SCM integration."
pubDate: 2026-11-01
module: "OIC"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "Oracle Integration 3", "Observability", "Mapping"]
---

Oracle Integration 3, commonly called OIC, connects applications through integrations. An integration starts from a trigger or schedule, transforms data where required, and invokes another service through a configured connection. A warehouse integration might receive a shipment confirmation, map its partner references to the target format, and submit it to Fusion.

Choose a business identifier such as the partner shipment or batch reference so support teams can find the right instance. In Observability, use that identifier to find the instance and its activity stream, then verify the final business document in the target system.

## Example to try

For one business transaction in a test environment, record the source key, OIC instance ID, and resulting Fusion request or document ID. Use those three values to trace a failed action. Matching the IDs is a more reliable confirmation than using the integration completion icon alone.

## Official Oracle Documentation

- [Monitor integration message processing](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/monitor-message-processing-status-integrations.html)
- [Map data in Oracle Integration](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/map-data.html)
