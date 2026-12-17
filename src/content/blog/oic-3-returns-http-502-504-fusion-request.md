---
title: "Oracle Integration 3 returns HTTP 502 or 504 on a Fusion request"
description: "Find whether a synchronous call exceeded an integration limit, an upstream gateway timed out, or the target failed after receiving the request."
pubDate: 2026-10-23
module: "OIC"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["OIC", "HTTP 502", "HTTP 504", "Timeout", "Async Pattern"]
---

**A timeout can leave the final business outcome unknown to the caller.** Record the exact status and returned error, time spent, integration instance, and external business identifier. Determine which layer returned the response.

- **The integration still shows an active or aborted instance.** Inspect the first slow invoke and compare elapsed time with the current service limit for the integration type. Oracle documents a synchronous duration limit and the associated HTTP 502 behavior. For work that legitimately takes longer, assess an asynchronous pattern with status tracking rather than increasing unrelated settings.
- **A gateway returns 504 while the integration continues.** Compare the caller or gateway timing with the OIC activity stream and target job. A gateway can reach its own timeout before target completion. Verify the actual gateway configuration and downstream outcome.
- **A target call returned a failure immediately.** Check the underlying service response and distinguish validation, authorization, endpoint availability, and transport failures. Compare a controlled request with known-good input in the same environment to isolate the failing action.
- **The caller timed out and the target created the record.** Reconcile by the source business key before retrying. If target work is still running, use its request status or the integration's correlation flow. A second create can duplicate the business event.

**Verify the result.** Capture the same request and target document references when testing a correction. Confirm the caller sees a meaningful outcome and a repeated source event follows the expected duplicate-handling policy.

## Official Oracle Documentation

- [Oracle Integration duration and timeout limits](https://docs.oracle.com/en/cloud/paas/application-integration/oracle-integration-oci/component-integrations.html)
- [OCI Load Balancer HTTP troubleshooting](https://docs.oracle.com/en-us/iaas/Content/Balance/Reference/troubleshooting_http.htm)
