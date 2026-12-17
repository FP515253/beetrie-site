---
title: "Oracle Integration 3 scheduled integration is active but not running"
description: "Verify that the schedule exists, is enabled, and is configured for the intended time and version."
pubDate: 2026-10-26
module: "OIC"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "Scheduled Integrations", "Concurrency", "Observability"]
---

1. Check the active integration version and its schedule, including start and end dates, time zone, recurrence, and parameter values. Compare the expected trigger time with the displayed next run and schedule status.
2. Review Observability for a started instance. If an instance ran, investigate its first fault or why it found no work. If no instance started and the schedule should have fired, capture the schedule settings and time with time zone.
3. After resolving the schedule, verify the next scheduled instance and its business output. Account for any backlog before starting a manual run.

## Separate scheduling from what happens inside a run

- **Next run is blank or unexpectedly later.** Compare the active integration version and schedule state. Confirm the start, end, recurrence, and time zone. After a version change, verify which version actually owns the enabled schedule.
- **Expected time passed and an earlier instance is still running.** Review the current instance and schedule status. Oracle documents scheduled integration concurrency limits. Capture the overlapping run and next trigger before initiating a manual run.
- **Instances exist but no files or transactions were processed.** Open the actual scheduled instance and inspect parameters, file selection, and conditional branches. This is a run-content issue even if the user experiences it as a missed schedule.

## Official Oracle Documentation

- [Oracle Integration scheduling limits](https://docs.oracle.com/en/cloud/paas/application-integration/oracle-integration-oci/component-integrations.html)
- [Create schedule integrations](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/create-scheduled-integrations.html)
- [Monitor message processing](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/monitor-message-processing-status-integrations.html)
