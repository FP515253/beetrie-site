---
title: "Oracle Integration 3 connectivity agent is unavailable or cannot reach a target"
description: "Separate agent registration and Oracle Integration connectivity from reachability to the target service."
pubDate: 2026-10-27
module: "OIC"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "Connectivity Agent", "Agent Group", "Networking"]
---

1. Review the intended agent group in Observability and check whether its agents are available. Verify the integration connection uses that group, and confirm the expected host and agent process with the administrator.
2. If the agent is unavailable, review its logs and documented proxy, certificate, and network requirements. If it is online, test access to the intended private endpoint from the agent host through the approved diagnostic route.
3. Run the connection test and a representative transaction after recovery. Save the agent group, status, timestamps, and sanitized error.

## Separate registration, connectivity, and target access

- **Every agent in the group is unavailable.** Ask the agent administrator to check host and service state, recent changes to runtime prerequisites, and connectivity to Oracle Integration. Review the logs for the first registration, certificate, or proxy error.
- **One agent is unavailable but the group has healthy agents.** Compare recent configuration and network changes on the affected host. Verify which group the integration connection uses and whether the symptom occurs only on a particular host.
- **The agent is online and the invoke gets a timeout.** Test approved connectivity to the same target from the agent host. Check DNS, network path and certificate evidence for that destination. If the target answers with an authentication error, move to connection credentials and permissions instead of diagnosing agent registration.

## Official Oracle Documentation

- [Monitor agents](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/monitor-agents.html)
- [Troubleshoot the connectivity agent](https://docs.oracle.com/en/cloud/paas/application-integration/integrations-user/troubleshoot-connectivity-agent.html)
