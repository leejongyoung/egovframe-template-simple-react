# Fork collaboration: egovframe-template-simple-react

These instructions apply to `leejongyoung/egovframe-template-simple-react`. This file and the fork
automation are fork-only; `scripts/open_upstream_pr.sh` excludes them from
contributions to `eGovFramework/egovframe-template-simple-react`.

## Branch roles and review

- `main` must remain byte-identical to upstream `main`. Never commit to it.
  `.github/workflows/sync-upstream-main.yml` fast-forwards it daily and on
  manual dispatch. Divergence fails without force-pushing.
- `work` is this fork's default integration branch. Develop upstream-bound
  changes on a topic from `main`; develop fork infrastructure on a topic from
  `work`. Open a fork PR against `work` and review its CI before submission.
- Upstream also has 4.0.x, 4.1.x, 4.2.x, 4.3.x and 5.0.x. This setup does not change or sync
  those branches; inspect their roles before creating any extra tracks.

Upstream's existing workflows target `main`. The separate fork CI targets
`work` PRs and pushes and runs: npm ci, lint, Vite build, and Vitest test:run (Node 22 and 24).
Use that result as the baseline check. For changes outside its tested scope,
add a targeted verification and record the exact command/result in the PR.

## Upstream submissions

Run from a full clone. Start with a fork issue, reference it in the fork PR body, and merge into `work` after review. Preview only the selected PRs (repeat `--pr` to batch):

```sh
scripts/open_upstream_pr.sh work main --pr "$PR" --issue "$ISSUE" --title "$TITLE" --body-file /path/to/body.md
```

Review the diff against the current upstream base, then add `--publish` to create a new submission. The pinned [shared policy](https://github.com/leejongyoung/egovframe-docs/blob/4b1a7b774dd30bb1f3203733e887090ff9a41a4a/scripts/submission_policy.py) excludes fork automation and assistant files. Never publish directly from `work` or update an existing PR head. Only `upstream-submit`, `upstream-submit-<id>` and `upstream-submit/<id>` are submission heads. The [daily monitor](https://github.com/leejongyoung/egovframe-template-simple-react/issues/25) checks our open PR heads and changed paths.
Record cross-branch and tool-version dependencies in PR bodies; creation,
draft/ready state, CI, and merge are separate events. Upstream maintainers
control the merge.

## Issues and roadmap

Use verified evidence in issue bodies, `type:*` and `area:*` labels, a fitting
milestone, and [the fork Project](https://github.com/users/leejongyoung/projects/8).
Keep upstream-provided labels if their issue templates require them. Check a
box only when a specific change implements it. Link full upstream PR URLs,
mark closed/superseded submissions, and close upstream-bound issues once all
work is complete and linked upstream PRs are merged. Fork-only setup issues
may close after their fork PR and verification complete.
