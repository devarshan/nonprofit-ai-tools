---
icm_layer: L2
stage: 04_publish
---

# 04 Publish

## Purpose

Commit and push reviewed changes to GitHub, and deploy the site when the user requests a deployment.

## Inputs

- The run's passing `03-check.md`, or equivalent recorded checks for a documentation-only change.
- `git status --short`, `git diff`, and `git diff --cached`.
- [Conventions](../_shared/conventions.md).
- [Deployment](../_shared/deployment.md), when deploying.

## Process

1. Confirm that the user asked for the specific publishing action. Stop if they did not.
2. Fetch the remote branch and compare it with local `main`. If the remote has new commits, integrate them without rewriting history and rerun checks.
3. Review every file to be published. Exclude ignored files, build output, credentials, and private run data.
4. Publish to `devarshan/nonprofit-ai-tools` on `main`, unless the user names another branch.
   - With the GitHub plugin, use `push_files` to send all changed text files in one commit. Include the complete content of each file. Then synchronize the local branch with a fast-forward pull.
   - With Git, stage the intended files, commit with a message explaining why the change was made, and run `git push origin main`.
   - Use Git when the change includes binary files or deletions that the selected plugin operation cannot represent.
5. Verify the remote commit and confirm that local and remote branches agree.
6. Deploy only if the user requested it, following [deployment](../_shared/deployment.md).
7. Update [icm/status.md](../status.md). Include documentation updates in the same commit when possible. Avoid recording a commit's own hash in that commit.

## Outputs

- A GitHub commit, when pushing was requested.
- A deployment, only when deploying was requested.
- `icm/runs/<run-id>/04-publish.md`, or a final message to the user, with the resulting links.

## Check

Confirm the remote branch contains the intended files. If deployed, confirm the live pages show the change. Write `04-check.md` if the run keeps a publishing record.

A person must approve any publishing action that was not included in their original request.
