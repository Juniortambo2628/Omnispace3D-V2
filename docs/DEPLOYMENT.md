# Deploying omnispace3d.com to Bluehost (cPanel)

The pipeline is GitHub Actions to cPanel over SSH (`.github/workflows/ci-deploy.yml`). It runs on every push to the default branch (`scaffold/no-cost-stack`) or `main`, which includes merging a pull request, or by hand under **Actions › CI / Deploy › Run workflow**, from any branch.

CI builds `vendor/` and `public/build/`, so the server needs neither Composer nor Node. `deploy/remote.sh` then runs on the server and handles the `.env`, migrations, caches and the `public_html` link.

## Layout on the server

```
~/<DEPLOY_PATH>/                          ← the Laravel app (never web-reachable)
~/public_html/                            ← omnispace3d.com's document root, AND the document roots of
                                            the other sites hosted on this account. NEVER move or replace it.
~/public_html/omnispace3d-app  →  <DEPLOY_PATH>/public      (symlink)
~/public_html/.htaccess                   ← top block "BEGIN/END OmniSpace3D app" routes only the
                                            omnispace3d.com / www host into omnispace3d-app/
```

cPanel locks the primary domain's document root to `public_html`, and on this account that folder is shared with other sites. So the app is linked in as `omnispace3d-app/`, and only the `omnispace3d.com` host is rewritten to it. The **link_public_html** option sets this up (idempotent), keeps the previous `.htaccess` as `.htaccess.before-omnispace3d-app`, and refuses to run if `public_html` isn't a real directory.

> Incident, 28 Oct 2026: the first version of this step replaced `public_html` with a symlink and took down every addon domain hosted inside it, until `public_html` was restored. Don't reintroduce that approach.

## One-time setup

1. **PHP:** cPanel › MultiPHP Manager › set `omnispace3d.com` to **PHP 8.3**. `remote.sh` finds a PHP 8.2+ command-line binary on its own.
2. **Database:** cPanel › MySQL Databases.
   - Create a database, for example `<cpaneluser>_omni`.
   - Create a user with a strong password.
   - Add the user to the database with **All Privileges**.
3. **Mail (domain mail is on Google Workspace):**
   - Every enquiry is saved and listed in `/admin › Enquiries`, so email is a notification only.
   - With no `MAIL_PASSWORD`, the site sends through the server's own mail (from `noreply@omnispace3d.com`).
   - cPanel › **Email Routing** › `omnispace3d.com` › **Remote Mail Exchanger**. This hands mail for `@omnispace3d.com` to Google instead of a non-existent local mailbox.
   - DNS: the domain's SPF record must also allow Bluehost, e.g. `v=spf1 include:_spf.google.com include:bluehost.com ~all`.
   - Optional, later: a Workspace admin creates an **App Password** for `info@omnispace3d.com`. Add it as the `MAIL_PASSWORD` secret and the site switches to Google SMTP.
4. **GitHub secrets** go in the **`production` environment** (repo › Settings › Environments › `production` › *Environment secrets*), not repository secrets. Under *Deployment branches and tags*, allow only the default branch. A workflow edited on any other branch then can't read them, which matters once collaborators can push branches (see "Working with the OmniSpace team" below):

   | Secret | Value |
   |---|---|
   | `SSH_HOST`, `SSH_USER`, `SSH_PORT`, `SSH_KEY`, `DEPLOY_PATH` | already set |
   | `DB_DATABASE` | e.g. `<cpaneluser>_omni` (with the cPanel prefix) |
   | `DB_USERNAME` | e.g. `<cpaneluser>_omniuser` |
   | `DB_PASSWORD` | the database user's password |
   | `MAIL_PASSWORD` | optional: Google Workspace App Password for `info@omnispace3d.com` |
   | `TURNSTILE_SECRET` | optional: Cloudflare Turnstile secret key |

5. **GitHub variables** (same page, *Variables* tab). All are optional; the defaults are shown.

   | Variable | Default |
   |---|---|
   | `APP_URL` | `https://omnispace3d.com` |
   | `LAUNCH_FULL_SITE` | `false` (interim mode: Home, Contact and Privacy only) |
   | `MAIL_HOST` / `MAIL_USERNAME` / `MAIL_TO` | `smtp.gmail.com` / `info@omnispace3d.com` / `info@omnispace3d.com` |
   | `GA4_ID`, `TURNSTILE_SITE_KEY` | empty |

6. **First deploy:** Actions › CI / Deploy › Run workflow. Pick the branch and tick **both** boxes: *run_seeder* and *link_public_html*.
   After launch, never tick *run_seeder* again: it resets stats, service copy and Site Settings. To load new draft case copy, tick *seed_case_copy* instead. It fills only blank case fields.
   - Set `DEPLOY_PATH` as an **absolute** path (leading `/`, e.g. `/home/<cpaneluser>/omnispace3d-app`). A relative value is resolved against the home folder.
7. **Admin login:** in cPanel › Terminal, run:
   ```
   cd ~/omnispace3d && /opt/cpanel/ea-php83/root/usr/bin/php artisan make:filament-user
   ```
   Then sign in at `https://omnispace3d.com/admin`.

## The `.env`

- It's rendered from `deploy/env.production.template` with the secrets and variables above, uploaded as `.env.incoming` (permission 600), then swapped in by `remote.sh`.
- **`APP_KEY` is generated once on the server and kept on every later deploy.** It never lives in GitHub, and rotating it would log everyone out.
- If `DB_PASSWORD` isn't set as a secret, the render step is skipped and a hand-made `~/omnispace3d/.env` stays untouched.

## Day to day

- **Merging a PR into the default branch (or `main`) deploys.** The deploy uploads files, migrates, rebuilds caches and smoke-tests the homepage.
- **Content is never overwritten.** Uploads live in `storage/app/public`, which the upload excludes, and the seeder only runs when ticked.
- **Launching the full site:** set the variable `LAUNCH_FULL_SITE=true` and re-run the workflow.
- **Rolling back:** re-run the workflow on an earlier commit. To take omnispace3d.com back to the old site, delete the `BEGIN/END OmniSpace3D app` block from `~/public_html/.htaccess`. Other domains are never affected.

## Working with the OmniSpace team

The OmniSpace team works through Claude Code signed in to GitHub as the `Omnispace3D` account, added as a collaborator with write access. Their Claude follows `CLAUDE.md`: it works on a branch and opens a pull request, and Kevin reviews and merges (`.claude/skills/steward/SKILL.md`).

What enforces that, set once by Kevin (repo › Settings):

- **Rules › Rulesets:** a branch ruleset on the default branch that requires a pull request with 1 approval and review from Code Owners, requires the `test` status check to pass, and blocks force pushes and deletion. Kevin is on the bypass list so he can merge his own changes. Rulesets on a private repository need GitHub Pro; on a public one they are free.
- **`.github/CODEOWNERS`:** code, config, workflows, the database, `CLAUDE.md` and `.claude/` need Kevin's approval. Wording and styling of the public pages need only CI.
- **Environments › `production`:** holds the deploy secrets, limited to the default branch (step 4 above).
