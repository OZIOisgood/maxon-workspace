# Multi-stage build for zap-mini-app
FROM node:alpine AS build

# Set working directory
WORKDIR /app

# Install pnpm globally
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install

# Copy source
COPY . .

# Build the application
RUN pnpm nx build zap-mini-app

# Production stage with Nginx to serve the Angular app
FROM nginx:alpine

# Copy built application from the build stage to nginx serve directory
COPY --from=build /app/dist/apps/zap-mini-app/browser /usr/share/nginx/html

# Copy nginx configuration
COPY apps/zap-mini-app/nginx.conf /etc/nginx/conf.d/default.conf

# Expose the web port
EXPOSE $ZAP_MINI_APP_PORT

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]