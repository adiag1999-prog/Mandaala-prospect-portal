FROM oven/bun:1 AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Generate Prisma client and Shogo SDK
FROM deps AS generate
COPY prisma ./prisma
COPY prisma.config.ts ./prisma.config.ts
COPY shogo.config.json ./shogo.config.json
COPY tsconfig.json ./tsconfig.json
RUN bun x prisma generate
RUN bun run generate || true

# Build frontend
FROM generate AS build
COPY index.html ./
COPY src ./src
COPY vite.config.ts ./
COPY postcss.config.mjs ./
COPY components.json ./
RUN bun run build

# Production
FROM base AS production
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY prisma ./prisma
COPY prisma.config.ts ./prisma.config.ts
COPY shogo.config.json ./shogo.config.json
COPY tsconfig.json ./
COPY server.tsx ./
COPY custom-routes.ts ./
COPY index.html ./
COPY vite.config.ts ./
COPY postcss.config.mjs ./
COPY components.json ./

# Copy source files needed at runtime
COPY src/lib ./src/lib

# Copy generated files
COPY --from=generate /app/src/generated ./src/generated
COPY --from=generate /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=generate /app/prisma/dev.db ./prisma/dev.db

# Copy built frontend
COPY --from=build /app/dist ./dist

EXPOSE 3001
ENV NODE_ENV=production
ENV PORT=3001

CMD ["bun", "run", "start"]
