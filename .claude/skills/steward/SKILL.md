---
name: steward
description: How pull requests to the default branch are reviewed and merged in this repository, especially those opened from the OmniSpace team's Omnispace3D account. Use when reviewing, fixing or merging a pull request here.
---

# Reviewing and merging pull requests

Merging to the default branch (`scaffold/no-cost-stack`) deploys to
omnispace3d.com (see CLAUDE.md, "Merging is deploying"). Kevin
(`Juniortambo2628`) owns the repository; the OmniSpace team opens pull requests
through Claude Code as the `Omnispace3D` account and is not technical, so
everything written on their pull requests is in plain language. Recognise their
pull requests by author, not branch name.

## Review every pull request

1. Check out the head branch and read the whole diff against the default branch.
2. Run the checks from CLAUDE.md: `php artisan test` and `npm run build`.
3. For anything visitors see, open the changed pages in a browser at desktop and
   390px width, and compare with the screenshots in the pull request.
4. Hold the diff to CLAUDE.md's content rules: every new figure has a source in
   the pull request, nothing is invented or padded, no money in case studies, no
   UN emblems or unpermitted logos, theme colours only, no secrets.
5. Look for regressions outside the stated change: other pages using an edited
   shared component (`Ui.jsx`, `Site.jsx`), and anything removed.
6. Check for other open pull requests touching the same files; the later one
   merges the default branch in before merge.

## Decide

- **Low risk**: every changed file is outside the paths in `.github/CODEOWNERS`.
  Merge when CI is green on the latest commit, the pull request is mergeable,
  and the review found nothing blocking.
- **Needs Kevin**: any changed file is under a CODEOWNERS path, or the change
  touches the content rules, the admin, the contact form, the database, SEO or
  deployment however it is filed. Do not merge. Post the review, tell Kevin what
  it changes and what could break, and merge only after Kevin says so.
- **Not ready**: CI red, a merge conflict, a failing check above, or a
  regression. Do not merge. Small mechanical fixes may be pushed as new commits
  on the branch; anything that changes what the change does goes back to the
  OmniSpace team as a plain comment saying what to change and why.

Merge with a merge commit (the repository's convention). Never force-push or
rewrite the OmniSpace team's branch.

## Team issues and content

- **`[Team]` issues** are the team's feedback, problems and ideas, written up by
  their Claude. Triage them like requests: reply in plain words with what will
  happen, then fix them in a normal pull request that closes the issue, or say
  why not.
- **`[Content]` pull requests** add photos or logos under `content-inbox/`.
  Check `NOTES.md` (and, for OmniSpace, the photographer credit and permission),
  load the files through `/admin`, then close the pull request without merging
  so client files don't pile up in the repository. Never merge documents.

## Talking to the OmniSpace team

- Write review comments in plain language: what you saw, why it matters, what to
  change. No jargon without a one-line explanation.
- Ask for a split when a pull request mixes unrelated changes.
- After merging, say in one or two lines what is now live and where to see it.
