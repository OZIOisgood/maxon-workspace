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
RUN pnpm nx build alpha-app


# --------- Production stage ---------

# Production stage with Nginx to serve the Angular app
FROM nginx:alpine

# Copy built application from the build stage to nginx serve directory
COPY --from=build /app/dist/apps/alpha/alpha-app/browser /usr/share/nginx/html

# Copy nginx configuration
COPY apps/alpha/alpha-app/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE $ALPHA_APP_PORT

# Start Nginx server (passed as command to entrypoint)
CMD ["nginx", "-g", "daemon off;"]