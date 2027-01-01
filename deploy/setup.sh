#!/usr/bin/env bash
# One-time setup on Ubuntu, next to other sites if there are any. Run as root:
#   bash setup.sh
# It adds a user, a service and an nginx site. It does not change other sites.
set -euo pipefail

repository="https://github.com/shascreation92-beep/portfolio.git"
root=/srv/nexven-seo

[ "$(id -u)" = 0 ] || { echo "Run this as root."; exit 1; }
if ss -ltnH "( sport = :3100 or sport = :3101 )" | grep -q .; then
  systemctl is-active --quiet nexven-seo || { echo "Port 3100 or 3101 is in use by another program."; exit 1; }
fi
major="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)"
[ "$major" -ge 22 ] && [ -x /usr/bin/node ] || { echo "Install Node.js 22 or newer at /usr/bin/node first."; exit 1; }

apt-get update -q
apt-get install -y -q nginx git curl certbot python3-certbot-nginx

id nexven >/dev/null 2>&1 || useradd --system --create-home --home-dir /var/lib/nexven-seo --shell /usr/sbin/nologin nexven
install -d -o nexven -g nexven -m 700 /var/lib/nexven-seo/leads
install -d "$root" "$root/releases"
[ -d "$root/source/.git" ] || git clone --quiet "$repository" "$root/source"

here="$(cd "$(dirname "$0")" && pwd)"
if [ ! -f /etc/nexven-seo.env ]; then
  install -m 600 "$here/../.env.example" /etc/nexven-seo.env
  sed -i 's/^SITE_ENV=.*/SITE_ENV=production/' /etc/nexven-seo.env
fi
install -m 644 "$here/nexven-seo.service" /etc/systemd/system/nexven-seo.service
systemctl daemon-reload
systemctl enable --quiet nexven-seo

if [ ! -f /etc/nginx/sites-available/nexven-seo ]; then
  install -m 644 "$here/nginx.conf" /etc/nginx/sites-available/nexven-seo
  ln -s ../sites-available/nexven-seo /etc/nginx/sites-enabled/nexven-seo
fi
nginx -t
systemctl reload nginx

cat <<'NEXT'

Setup is done. Next:
1. Fill in the mail settings: nano /etc/nexven-seo.env
2. Put the site online: /srv/nexven-seo/source/deploy/deploy.sh
3. Once the domain points to this server: certbot --nginx -d nexvenseo.com -d www.nexvenseo.com
4. Turn on HTTP/2, so browsers load files side by side:
   sed -i '/443 ssl http2/!s/443 ssl/443 ssl http2/' /etc/nginx/sites-available/nexven-seo && nginx -t && systemctl reload nginx
NEXT
