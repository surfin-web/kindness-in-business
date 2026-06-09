#!/usr/bin/env bash
# Deploy script for the Kindness in Business app on the Coolify VPS.
# Builds the Docker image from the current directory and (re)creates the
# container attached to Coolify's Traefik proxy (network "coolify"), so the
# existing Let's Encrypt + routing setup is reused without touching other apps.
set -euo pipefail
cd "$(dirname "$0")"

IMAGE="kindness-app:latest"
NAME="kindness-app"

echo "==> Building image ${IMAGE}"
docker build -t "${IMAGE}" .

echo "==> (Re)creating container ${NAME}"
docker rm -f "${NAME}" >/dev/null 2>&1 || true

# Runtime secrets (SMTP, etc.) live OUTSIDE the synced app dir and outside git,
# so they survive deploys. Loaded into the container only if present.
ENV_FILE="/opt/kindness-secrets/app.env"
ENV_ARGS=()
if [ -f "${ENV_FILE}" ]; then
  ENV_ARGS+=(--env-file "${ENV_FILE}")
  echo "==> Using env file ${ENV_FILE}"
else
  echo "==> WARNING: ${ENV_FILE} not found — contact form email will be disabled"
fi

docker run -d --name "${NAME}" --restart unless-stopped --network coolify \
  -e NODE_ENV=production -e PORT=3000 \
  "${ENV_ARGS[@]}" \
  -l "traefik.enable=true" \
  -l "traefik.http.middlewares.redirect-to-https.redirectscheme.scheme=https" \
  -l "traefik.http.middlewares.gzip.compress=true" \
  -l "traefik.http.routers.http-kindness.entryPoints=http" \
  -l "traefik.http.routers.http-kindness.middlewares=redirect-to-https" \
  -l 'traefik.http.routers.http-kindness.rule=Host(`kindnessinbusiness.co.uk`) || Host(`www.kindnessinbusiness.co.uk`)' \
  -l "traefik.http.routers.http-kindness.service=kindness-svc" \
  -l "traefik.http.routers.https-kindness.entryPoints=https" \
  -l "traefik.http.routers.https-kindness.middlewares=gzip" \
  -l 'traefik.http.routers.https-kindness.rule=Host(`kindnessinbusiness.co.uk`) || Host(`www.kindnessinbusiness.co.uk`)' \
  -l "traefik.http.routers.https-kindness.service=kindness-svc" \
  -l "traefik.http.routers.https-kindness.tls=true" \
  -l "traefik.http.routers.https-kindness.tls.certresolver=letsencrypt" \
  -l "traefik.http.services.kindness-svc.loadbalancer.server.port=3000" \
  "${IMAGE}"

echo "==> Pruning dangling images"
docker image prune -f >/dev/null 2>&1 || true

echo "==> Done. Container status:"
docker ps --filter "name=${NAME}" --format "{{.Names}} | {{.Status}}"
