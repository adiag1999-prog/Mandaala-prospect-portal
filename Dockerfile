FROM oven/bun:1

WORKDIR /app

# Install dependencies
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Copy all source and config files
COPY . .

# Generate Prisma client
RUN bun x prisma generate

# Initialize SQLite database with schema
RUN bun x prisma db push --accept-data-loss || true

# Build frontend
RUN bun run build

EXPOSE 3001
ENV NODE_ENV=production
ENV PORT=3001

CMD ["bun", "run", "start"]
