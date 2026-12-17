# syntax=docker/dockerfile:1

# ---- Build stage ----
# The build scripts call `node` and `npm`, so the build runs on the same Node
# image as production, with a pinned Bun installed on top.
FROM node:22-slim AS build
RUN npm install --global bun@1.3.14
WORKDIR /app

COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile

COPY . .
# Public, build-time values (they end up in the browser bundle, so never secrets).
# Coolify passes variables marked "Build Variable" as --build-arg.
ARG VITE_GTM_ID=""
ARG VITE_GA_MEASUREMENT_ID=""
ARG VITE_GOOGLE_SITE_VERIFICATION=""
ENV SERVER_PRESET=node_server
RUN bun run build

# ---- Runtime stage ----
# Nitro's node-server output is self-contained, so the runtime image only
# carries .output on a slim Node runtime — no sources, no node_modules, no secrets.
FROM node:22-slim AS runtime
WORKDIR /app
# HOST=0.0.0.0 inside the container is required: the reverse proxy (Coolify's
# Traefik, Caddy, nginx) reaches the app over the container network.
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000
COPY --from=build --chown=node:node /app/.output ./.output

# Never run the web process as root.
USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", ".output/server/index.mjs"]
