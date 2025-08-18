# --------- Build stage ---------

FROM node:alpine AS build

# Set working directory
WORKDIR /app

# Install pnpm globally
RUN npm install -g pnpm

# Copy package files from workspace root
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install

# Copy source from workspace root
COPY . .

# Generate Prisma client
RUN pnpx prisma generate --schema=apps/alpha/alpha-api/prisma/schema.prisma

# Build the application
RUN pnpm nx build alpha-api

# --------- Production stage ---------

# Production stage
FROM node:alpine

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install pnpm globally in production image
RUN npm install -g pnpm

# Install production dependencies only
RUN pnpm install --prod

# Copy Prisma client from custom output location
COPY --from=build /app/node_modules/@prisma/alpha-client /node_modules/@prisma/alpha-client

# Copy built application from the build stage
COPY --from=build /app/dist/apps/alpha/alpha-api ./dist

# Set environment variables
ENV NODE_ENV production

# Expose the API port
EXPOSE $ALPHA_API_PORT

# Start the application
CMD ["node", "dist/main.js"]