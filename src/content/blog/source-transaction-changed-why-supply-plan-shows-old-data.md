---
title: "The source transaction changed, so why does my supply plan still show old data?"
description: "Trace a changed source transaction through collections and plan refresh options."
pubDate: 2026-10-06
module: "Supply Planning"
readTime: "4 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "Data Collections", "Plan Refresh", "Planning"]
---

A buyer updates a PO delivery date, reruns the plan, and sees the old date. Check where the new date first disappears. The PO page, planning collections, and plan output show different stages of data processing.

First verify that the updated transaction was collected from the right source and organization. Then check the run's refresh option. Oracle documents a run option that retains existing plan inputs, a selective refresh for supported data, and a full refresh with the latest collected data. A successful run can therefore use earlier inputs when its refresh settings tell it to do so.

When support teams report a stale plan, capture three times in the same time zone. Record when the source transaction changed, when the relevant collection ran, and when the plan ran. Add the refresh setting and the changed field. That usually gives the planner a more precise starting point than running the plan again.

## Sample timeline

A buyer changes a receipt date after the 08:00 collection. The 09:00 plan run still shows the old date. Check when the new receipt date entered the planning data, then which refresh option the plan used. Reconcile the source, collected, and planned dates before running a new scenario.

## Official Oracle Documentation

- [Oracle planning collections](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/fasop/overview-of-data-collections-for-supply-chain-planning.html)
- [Oracle plan run and refresh options](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/fausp/run-a-supply-plan-or-an-integrated-plan.html)
