# Stage 1: Build
FROM node:20 AS builder

WORKDIR /app

# Disable telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# --- CRITICAL: Accepting Build Args from deploy-google-cloud.ps1 ---
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Install dependencies using the lockfile
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy source and build
COPY . .
RUN npm run build

# Stage 2: Runtime
FROM node:20-slim

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080
ENV NEXT_TELEMETRY_DISABLED=1

# Copy standalone output (SKIP public as it does not exist in this project)
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 8080

# Run the standalone server
CMD ["node", "server.js"]
