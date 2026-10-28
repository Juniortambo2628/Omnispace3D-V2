#!/usr/bin/env bash
# Runs ON the cPanel server after rsync (piped over SSH by ci-deploy.yml).
# Usage: bash -s -- <deploy_path> <seed:0|1|copy> <link_public_html:0|1>  (1 = ContentSeeder, copy = CaseCopySeeder only)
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
if [ "$SEED" = "copy" ]; then "$PHP" artisan db:seed --class=Database\\Seeders\\CaseCopySeeder --force; fi
[ -L public/storage ] || "$PHP" artisan storage:link
"$PHP" artisan optimize
"$PHP" artisan filament:optimize
# omnispace3d.com's document root is ~/public_html, which on this account ALSO holds the
# document roots of many other addon domains and subdomains. So never replace public_html:
# link the app's public/ into it and route only the omnispace3d.com host there, via a marked
# block at the top of public_html/.htaccess. Every other domain is untouched.
if [ "$LINK" = "1" ]; then
    WEB="$HOME/public_html"
    case "$APP_DIR" in "$WEB"|"$WEB"/*) echo "DEPLOY_PATH must be outside public_html." >&2; exit 1;; esac
    if [ -L "$WEB" ] || [ ! -d "$WEB" ]; then
        echo "public_html is not a real directory; restore it before linking (see docs/DEPLOYMENT.md)." >&2; exit 1
    fi
    ln -sfn "$APP_DIR/public" "$WEB/omnispace3d-app"
    if ! grep -q '# BEGIN OmniSpace3D app' "$WEB/.htaccess" 2>/dev/null; then
        [ -f "$WEB/.htaccess" ] && cp "$WEB/.htaccess" "$WEB/.htaccess.before-omnispace3d-app"
        {
            printf '%s\n' \
                '# BEGIN OmniSpace3D app (serves omnispace3d.com from the Laravel app)' \
                '<IfModule mod_rewrite.c>' \
                'RewriteEngine On' \
                'RewriteCond %{HTTP_HOST} ^(www\.)?omnispace3d\.com$ [NC]' \
                'RewriteCond %{REQUEST_URI} !^/omnispace3d-app/' \
                'RewriteCond %{REQUEST_URI} !^/\.well-known/' \
                'RewriteRule ^(.*)$ /omnispace3d-app/$1 [L]' \
                '</IfModule>' \
                '# END OmniSpace3D app'
            [ -f "$WEB/.htaccess.before-omnispace3d-app" ] && cat "$WEB/.htaccess.before-omnispace3d-app"
        } > "$WEB/.htaccess.new" && mv "$WEB/.htaccess.new" "$WEB/.htaccess"
        echo "Routed omnispace3d.com -> $APP_DIR/public (other domains unchanged)"
    else
        echo "omnispace3d.com routing already in place"
    fi
fi

echo "Deployed $(date -u +%FT%TZ)"
