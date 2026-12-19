#!/usr/bin/env bash
# ==============================================================================
# One-time setup of omnispace3d.com on the OKJT Hestia VPS (fallback host while
# the Bluehost account is suspended). Run once as ROOT:
#
#   curl -fsSL https://raw.githubusercontent.com/Juniortambo2628/Omnispace3D-V2/scaffold/no-cost-stack/deploy/vps-bootstrap.sh | bash
#
# It does every server-side step of the OKJT deploy-kit's "Adding a project" list:
#   1. adds the web domain (with www) in Hestia
#   2. creates the database and its user with a generated password
#   3. runs deploy-kit/server/new-site.sh (release folders, public_html symlink)
#   4. writes the production .env to private/omnispace/shared/.env (chmod 600),
#      so no .env secret is needed in GitHub
#   5. installs a temporary cron job that waits for the DNS to point here, then
#      issues the Let's Encrypt certificate, forces HTTPS and removes itself
#
# Safe to re-run: existing pieces, including the .env and its passwords, are kept.
# `bash vps-bootstrap.sh ssl` runs step 5's check by hand.
# ==============================================================================
set -euo pipefail
DOMAIN=omnispace3d.com
APP=omnispace
HUSER=dev
DB=omnispace                       # Hestia names it ${HUSER}_omnispace
KIT_RAW=https://raw.githubusercontent.com/Juniortambo2628/OKJT/main/deploy-kit/server/new-site.sh
CRON=/etc/cron.d/omnispace-ssl
LOG=/var/log/omnispace-bootstrap.log

[[ $EUID -eq 0 ]] || { echo "Run as root."; exit 1; }
export PATH="$PATH:/usr/local/hestia/bin"
D="/home/$HUSER/web/$DOMAIN"
SHARED="$D/private/$APP/shared"
say() { echo "[$(date -u +%H:%M:%S)] $*"; }

server_ip() { v-list-sys-ips plain | awk 'NR==1{print $1}'; }

dns_points_here() {
  local ip want; want="$(server_ip)"
  for host in "$DOMAIN" "www.$DOMAIN"; do
    ip="$(getent ahostsv4 "$host" | awk 'NR==1{print $1}')"
    [[ "$ip" == "$want" ]] || { say "$host -> ${ip:-nothing} (want $want)"; return 1; }
  done
}

ssl() {
  local crt="/home/$HUSER/conf/web/$DOMAIN/ssl/$DOMAIN.crt"
  if [[ -f "$crt" ]] && openssl x509 -in "$crt" -noout -issuer 2>/dev/null | grep -q "Let's Encrypt"; then
    say "Certificate already in place."; rm -f "$CRON"; return 0
  fi
  dns_points_here || { say "DNS not pointing here yet; will retry."; return 0; }
  say "DNS points here. Issuing Let's Encrypt for $DOMAIN and www.$DOMAIN"
  v-add-letsencrypt-domain "$HUSER" "$DOMAIN" "www.$DOMAIN"
  v-add-web-domain-ssl-force "$HUSER" "$DOMAIN" || true
  rm -f "$CRON"
  say "HTTPS is on. Cron job removed."
}

if [[ "${1:-}" == ssl ]]; then ssl; exit 0; fi

# 1. Web domain -----------------------------------------------------------------
if v-list-web-domain "$HUSER" "$DOMAIN" >/dev/null 2>&1; then
  say "Web domain $DOMAIN already exists."
else
  say "Adding web domain $DOMAIN (alias www.$DOMAIN)"
  v-add-web-domain "$HUSER" "$DOMAIN" "" yes "www.$DOMAIN"
fi

# 2. Database -------------------------------------------------------------------
DB_NAME="${HUSER}_${DB}"
if v-list-database "$HUSER" "$DB_NAME" >/dev/null 2>&1; then
  say "Database $DB_NAME already exists."
  NEW_DB_PASS=""
else
  NEW_DB_PASS="$(openssl rand -base64 30 | tr -dc 'A-Za-z0-9' | head -c 32)"
  say "Creating database $DB_NAME"
  v-add-database "$HUSER" "$DB" "$DB" "$NEW_DB_PASS"
fi

# 3. Release folders and web root (deploy-kit) -------------------------------------
NS=/root/new-site.sh
[[ -f "$NS" ]] || { say "Fetching new-site.sh from the OKJT deploy-kit"; curl -fsSL "$KIT_RAW" -o "$NS"; }
bash "$NS" laravel "$DOMAIN" "$APP" "$HUSER"

# 4. Production .env --------------------------------------------------------------
if [[ -s "$SHARED/.env" ]]; then
  say "$SHARED/.env already exists; leaving it as it is."
else
  [[ -n "$NEW_DB_PASS" ]] || { echo "The database exists but there is no .env with its password. Reset it with: v-change-database-password $HUSER $DB_NAME <new>, then put it in $SHARED/.env"; exit 1; }
  say "Writing $SHARED/.env"
  umask 077
  cat > "$SHARED/.env" <<ENV
APP_NAME="OmniSpace 3D"
APP_ENV=production
APP_KEY=base64:$(openssl rand -base64 32)
APP_DEBUG=false
APP_URL=https://$DOMAIN
APP_LOCALE=en
APP_FALLBACK_LOCALE=en

LOG_CHANNEL=daily
LOG_LEVEL=warning

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=$DB_NAME
DB_USERNAME=$DB_NAME
DB_PASSWORD="$NEW_DB_PASS"

SESSION_DRIVER=database
SESSION_LIFETIME=120
CACHE_STORE=database
QUEUE_CONNECTION=sync
FILESYSTEM_DISK=local

# The VPS's own mail server. Add the VPS IP to the domain's SPF record.
MAIL_MAILER=sendmail
MAIL_FROM_ADDRESS=noreply@$DOMAIN
MAIL_FROM_NAME="OmniSpace 3D"
MAIL_TO=info@$DOMAIN

LAUNCH_FULL_SITE=false
GA4_ID=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET=
ENV
  chown "$HUSER:$HUSER" "$SHARED/.env"; chmod 600 "$SHARED/.env"
fi

# 5. HTTPS once DNS has moved ---------------------------------------------------------
SELF=/root/omnispace-vps-bootstrap.sh
[[ -f "${BASH_SOURCE[0]:-}" ]] && cp -f "${BASH_SOURCE[0]}" "$SELF" || curl -fsSL "https://raw.githubusercontent.com/Juniortambo2628/Omnispace3D-V2/scaffold/no-cost-stack/deploy/vps-bootstrap.sh" -o "$SELF"
echo "*/10 * * * * root bash $SELF ssl >> $LOG 2>&1" > "$CRON"
chmod 644 "$CRON"
ssl

cat <<DONE

Server side is ready for $DOMAIN (server IP $(server_ip)).
Next:
  1. PowerShell on your PC (OKJT clone): .\\deploy-kit\\local\\set-vps-secrets.ps1 -Repos Juniortambo2628/Omnispace3D-V2
  2. GitHub: Actions > Deploy to VPS (fallback) > Run workflow, with "seed" ticked.
  3. Bluehost DNS: @ A record -> $(server_ip); SPF: add +ip4:$(server_ip). Keep MX.
HTTPS then turns itself on within 10 minutes of the DNS change (log: $LOG).
DONE
