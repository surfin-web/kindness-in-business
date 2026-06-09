# syntax=docker/dockerfile:1

# ---- Build stage ----
# Use Bun to match bun.lock and reproduce the project's install/build.
FROM oven/bun:1 AS build
WORKDIR /app

# Install dependencies first (better layer caching).
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile

# Build a standalone Node server using the Nitro `node_server` preset.
# SERVER_PRESET force-enables Nitro (see vite.config.ts) and emits .output/server/index.mjs.
COPY . .
ENV SERVER_PRESET=node_server
RUN bun run build

# ---- Runtime stage ----
# Nitro's node-server output is self-contained (bundles deps + public assets),
# so the runtime image only needs the .output directory on a plain Node runtime.
FROM node:22-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=build /app/.output ./.output
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
