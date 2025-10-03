# syntax=docker/dockerfile:1

# Provide a default placeholder so builds succeed; override with --build-arg DATABASE_URL=...
ARG DATABASE_URL="postgres://postgres:postgres@localhost:5432/postgres"

# Stage 1: install dependencies (dev + prod)
FROM node:20-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --include=optional

# Stage 2: build application (needs DATABASE_URL for bundling server code)
FROM node:20-alpine AS build
WORKDIR /app
ENV NODE_ENV=production
ARG DATABASE_URL
ENV DATABASE_URL=${DATABASE_URL}

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Stage 3: create minimal runtime image
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ARG DATABASE_URL
ENV DATABASE_URL=${DATABASE_URL}
ENV PORT=5000

RUN addgroup -S app && adduser -S app -G app
USER app

COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY --from=build /app/dist ./dist

EXPOSE 5000

CMD ["node", "dist/index.js"]
