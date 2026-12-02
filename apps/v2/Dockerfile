# syntax=docker/dockerfile:1
FROM node:26-bookworm-slim AS build
WORKDIR /workspace
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm install --global pnpm@10.28.2
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/v2/package.json apps/v2/package.json
COPY apps/profolio-v1/package.json apps/profolio-v1/package.json
COPY packages/base-components/package.json packages/base-components/package.json
COPY packages/sketch-components/package.json packages/sketch-components/package.json
COPY packages/profolio-v1-style/package.json packages/profolio-v1-style/package.json
RUN pnpm --filter v2... install --frozen-lockfile
COPY apps/v2 apps/v2
COPY packages/base-components packages/base-components
COPY packages/sketch-components packages/sketch-components
RUN mkdir -p apps/v2/public && pnpm --filter v2 build

FROM node:26-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /workspace/apps/v2/.next/standalone ./
COPY --from=build --chown=node:node /workspace/apps/v2/.next/static ./apps/v2/.next/static
COPY --from=build --chown=node:node /workspace/apps/v2/public ./apps/v2/public
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=5s --start-period=15s --retries=6 CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "apps/v2/server.js"]
