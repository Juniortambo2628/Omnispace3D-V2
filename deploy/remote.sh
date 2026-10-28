#!/usr/bin/env bash
# Runs ON the cPanel server after rsync (piped over SSH by ci-deploy.yml).
# Usage: bash -s -- <deploy_path> <run_seeder:0|1> <link_public_html:0|1>
set -euo pipefail
cd "$1"
APP_DIR="$(pwd -P)"
SEED="${2:-0}"
LINK="${3:-0}"

# Bluehost's default `php` on the CLI is often older than the domain's PHP; find 8.2+.
PHP=""
for c in /opt/cpanel/ea-php83/root/usr/bin/php /opt/cpanel/ea-php84/root/usr/bin/php /opt/cpanel/ea-php82/root/usr/bin/php \
         /usr/local/bin/ea-php83 /usr/local/bin/php83 "$(command -v php || true)"; do
    if [ -n "$c" ] && [ -x "$c" ] && "$c" -r 'exit(PHP_VERSION_ID >= 80200 ? 0 : 1);' 2>/dev/null; then PHP="$c"; break; fi
done
[ -n "$PHP" ] || { echo "No PHP >= 8.2 CLI found. Set PHP 8.3 in cPanel > MultiPHP Manager." >&2; exit 1; }
echo "Using $($PHP -r 'echo PHP_BINARY, " ", PHP_VERSION;')"

# New .env from CI: keep the server's existing APP_KEY (rotating it logs everyone out
# and breaks encrypted data); generate one only on the very first deploy.
if [ -f .env.incoming ]; then
    KEY="$(grep -E '^APP_KEY=.+' .env 2>/dev/null | head -1 || true)"
    mv .env.incoming .env
    chmod 600 .env
    if [ -n "$KEY" ]; then echo "$KEY" >> .env; else echo "APP_KEY=" >> .env; "$PHP" artisan key:generate --force; fi
fi
[ -f .env ] || { echo "No .env on the server and no DB secrets in GitHub to write one." >&2; exit 1; }

mkdir -p storage/app/public storage/framework/{cache/data,sessions,views} storage/logs bootstrap/cache
chmod -R ug+rwX storage bootstrap/cache

# File-based clears only: the database cache table may not exist until migrate has run.
"$PHP" artisan config:clear
"$PHP" artisan migrate --force
"$PHP" artisan optimize:clear
if [ "$SEED" = "1" ]; then "$PHP" artisan db:seed --class=Database\\Seeders\\ContentSeeder --force; fi
[ -L public/storage ] || "$PHP" artisan storage:link
"$PHP" artisan optimize
"$PHP" artisan filament:optimize
# Primary-domain document root is fixed to ~/public_html on cPanel. Point it at the app's
# public/ via a symlink; the old public_html (Bluehost placeholder) is kept as a dated backup.
if [ "$LINK" = "1" ]; then
    WEB="$HOME/public_html"
    case "$APP_DIR" in "$WEB"|"$WEB"/*) echo "DEPLOY_PATH must be outside public_html." >&2; exit 1;; esac
    if [ -L "$WEB" ]; then
        echo "public_html already links to $(readlink "$WEB")"
    else
        BACKUP="$HOME/public_html_backup_$(date +%Y%m%d%H%M%S)"
        [ -e "$WEB" ] && mv "$WEB" "$BACKUP" && echo "Old public_html moved to $BACKUP"
        # Keep AutoSSL's validation files working.
        [ -d "$BACKUP/.well-known" ] && cp -a "$BACKUP/.well-known" public/ 2>/dev/null || true
        ln -s "$APP_DIR/public" "$WEB"
        echo "public_html -> $APP_DIR/public"
    fi
fi

echo "Deployed $(date -u +%FT%TZ)"
