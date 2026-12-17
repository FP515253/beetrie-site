---
title: "Oracle Fusion Redwood business rule works in preview but not for users"
description: "Check the field, rule conditions, runtime context, and Visual Builder Studio deployment when a Redwood change does not appear."
pubDate: 2026-12-05
module: "Redwood UI"
readTime: "5 min read"
author: "BeeTrie Technical Practice"
tags: ["Redwood UI", "Visual Builder Studio", "Deployment", "Business Rules"]
faq:
  - question: "Why does a Redwood business rule work in Visual Builder Studio preview but not for business users?"
    answer: "Preview shows local workspace edits before deployment. Check that publish and deployment completed to the exact environment URL users open, and verify the rule order, page variant, and record attributes under the user's actual role."
---

1. Identify the project and branch that contain the tested change. Check the publish result and verify that the extension deployed to the environment the user actually opens. Follow the deployment workflow supported by the workspace's mode.
2. If the intended extension is deployed, compare the user, page, region, and record with the preview context. Check which rule matches in that context and whether a separate rule affects the same property.
3. Test the production-like role in the target environment and record the extension version and result.

## Keep preview, build, and deployment evidence separate

- **Preview worked but publish or deployment failed.** Check the publish result and build or deployment log. Verify the first failure and the project or branch that contains the change. A workspace preview can show edits before users receive a deployed extension.
- **Deployment succeeded for a different target.** Compare the environment URL and deployed version with the same page the business user opens. Check the workspace mode and promotion process before assuming that publishing changed another environment.
- **Correct version is deployed and results still differ.** Reproduce with an authorized business role and matching record. Inspect page variant, rule conditions, and conflicting property settings. Compare matching and nonmatching cases after updating the rule.

## Worked environment promotion check (test to target pod)

When a Visual Builder Studio Express rule works in your test pod or preview but fails after deployment to another environment, trace the change step by step:

1. **Trace workspace -> remote branch -> deployment -> runtime**: Match the exact workspace commit for one SCM field to the remote Git branch, confirm the deploy pipeline targeted the intended environment URL, and check the deployed extension version under the target user, page, and record.
2. **Contrast deployment mismatch vs. rule-condition mismatch**:
   - **Deployment mismatch**: The target pod still runs an older extension build or the deploy job pushed to a sibling test pod rather than the user's pod.
   - **Rule-condition mismatch**: The new extension version **is** deployed, but a role, organization, or record attribute differs in the target environment so the rule condition evaluates false (or is overridden by another rule).
3. **Verify in target runtime**: Retest the corrected field behavior with a matching business user and record in the target pod before closing.

## Official Oracle Documentation

- [Publish Visual Builder Studio changes](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/publish-your-changes1.html)
- [Deploy published changes](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/deploy-changes-from-remote-branch---express-mode.html)
- [Runtime rule behavior](https://docs.oracle.com/en/cloud/paas/visual-builder/visualbuilder-extending-adminmode/understand-what-will-be-shown-runtime.html)
