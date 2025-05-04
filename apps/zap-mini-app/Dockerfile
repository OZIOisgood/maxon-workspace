# --------- Development stage ---------

FROM node:alpine AS development

# Set working directory
WORKDIR /app

# Install pnpm globally
RUN npm install -g pnpm

# Install gettext for envsubst in development
RUN apk add --no-cache gettext

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install

# Copy source (including config.template.js)
COPY . .

# Copy the entrypoint script
COPY apps/zap-mini-app/entrypoint.sh /entrypoint.sh
# Make it executable
RUN chmod +x /entrypoint.sh

# Set the development entrypoint
ENTRYPOINT ["/entrypoint.sh"]

RUN pnpm nx build zap-mini-app

# --------- Production stage ---------

# Production stage with Nginx to serve the Angular app
FROM nginx:alpine

# Install gettext for envsubst
RUN apk add --no-cache gettext

# Copy built application from the build stage to nginx serve directory
COPY --from=development /app/dist/apps/zap-mini-app/browser /usr/share/nginx/html

# Copy nginx configuration
COPY apps/zap-mini-app/nginx.conf /etc/nginx/conf.d/default.conf

# Copy the config template and entrypoint script
COPY apps/zap-mini-app/config.template.js /usr/share/nginx/html/config.template.js
COPY apps/zap-mini-app/entrypoint.sh /entrypoint.sh

# Make entrypoint script executable
RUN chmod +x /entrypoint.sh

EXPOSE $ZAP_MINI_APP_PORT

# Set the entrypoint
ENTRYPOINT ["/entrypoint.sh"]

# Start Nginx server (passed as command to entrypoint)
CMD ["nginx", "-g", "daemon off;"]