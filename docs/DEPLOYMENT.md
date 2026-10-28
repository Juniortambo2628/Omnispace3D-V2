# Deploying omnispace3d.com to Bluehost (cPanel)

The pipeline is GitHub Actions to cPanel over SSH (`.github/workflows/ci-deploy.yml`). It runs on every push to `main`, or by hand under **Actions › CI / Deploy › Run workflow**, from any branch.

CI builds `vendor/` and `public/build/`, so the server needs neither Composer nor Node. `deploy/remote.sh` then runs on the server and handles the `.env`, migrations, caches and the `public_html` link.

## Layout on the server

```
~/omnispace3d/            ← DEPLOY_PATH (the Laravel app; never web-reachable)
~/public_html  →  ~/omnispace3d/public      (symlink: the primary domain's document root)
~/public_html_backup_<date>/                (the old Bluehost placeholder, kept)
```

cPanel locks the **primary domain's** document root to `public_html`. The Domains screen has no option to change it, so the deploy replaces `public_html` with a symlink instead. You opt into this once with **link_public_html**, and the old folder is moved to a dated backup, not deleted.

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
4. **GitHub secrets** (repo › Settings › Secrets and variables › Actions › *Secrets*):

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

- **Merging to `main` deploys.** The deploy uploads files, migrates, rebuilds caches and smoke-tests the homepage.
- **Content is never overwritten.** Uploads live in `storage/app/public`, which the upload excludes, and the seeder only runs when ticked.
- **Launching the full site:** set the variable `LAUNCH_FULL_SITE=true` and re-run the workflow.
- **Rolling back:** re-run the workflow on an earlier commit. To restore the old placeholder, run `rm ~/public_html && mv ~/public_html_backup_<date> ~/public_html`.
