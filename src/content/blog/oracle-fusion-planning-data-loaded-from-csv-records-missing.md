---
title: "Oracle Fusion planning data loaded from CSV but records are missing"
description: "Check the planning data load and entity errors before rerunning the plan."
pubDate: 2026-10-02
module: "Supply Planning"
readTime: "6 min read"
author: "BeeTrie Technical Practice"
tags: ["Supply Planning", "CSV Load", "Data Collections", "Extract Data Load Errors", "Collection Cycle ID"]
---

## Where to find the Collection Cycle ID after a file load error

When **Load Planning Data from Files** finishes with `Warning` or `Error` and rows are missing, **Extract Data Load Errors** requires the **Collection Cycle ID**—which corresponds to the **refresh number** in the failing child entity log.

| Step | Process / Screen | What to Capture |
| --- | --- | --- |
| **1. Parent Request** | **Load Planning Data from Files** (e.g., Request ID `481201`) | Confirm status (`Warning` / `Error`) and expand child processes |
| **2. Child Entity Log** | **Load Entity** child process (e.g., `481205` for Supply / Demand) | Read the log output for the **refresh number** (e.g., `90412`) |
| **3. Error Extraction** | **Extract Data Load Errors** | Enter `90412` as the **Collection Cycle ID** and inspect the rejected CSV row |
| **4. Verification** | **Plan Inputs / Collected Data** -> **Run Plan** | Verify the corrected row appears in collected data and in the refreshed plan run |

1. Match the file and batch to the planning source system, organization, and entity. Review the load request hierarchy and check whether the file was processed and rows were accepted. Use Oracle's data-load error output as applicable.
2. Confirm referenced entities such as items or organizations exist and are loaded in the required sequence. Compare a missing row with a working row using source codes, dates, and required fields.
3. Correct the input and rerun the appropriate scoped load. Check the collected data for the expected record, then use a plan refresh that incorporates the change.

## Follow the load and each entity outcome

- **The file was loaded, but entity processing reports Warning or Error.** Review the **Load Planning Data from Files** child process logs. Oracle's **Extract Data Load Errors** process uses the collection cycle ID, obtained from the entity log's refresh number. Capture rejected rows and their actual reasons before reloading.
- **Rows reference an item or organization that the source lacks.** Confirm the source codes, loaded entities, collection sequence, and required reference data. For example, a valid item name assigned to a different organization may fail to match the row's combination.
- **Rows appear in collected data and remain missing from the plan.** Check plan inclusion and refresh. Compare item, organization, dates, and quantities in the source data and target plan. A new load addresses missing collected records; a plan running with old inputs needs the appropriate refresh.

## Official Oracle Documentation

- [Load planning data from flat files](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/faspc/load-planning-data-from-flat-files.html)
- [Extract data load errors](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/faspc/extract-data-load-errors.html)
- [Verify the Load Planning Data from Files process](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faubm/verify-the-load-planning-data-from-files-process.html)
- [Planning data collections](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/fasop/overview-of-data-collections-for-supply-chain-planning.html)
