# --------- Production stage ---------

# Production stage with Nginx to serve the Angular app
FROM nginx:alpine

# Copy built application from the build stage to nginx serve directory
COPY --from=development /app/dist/apps/zap-mini-app/browser /usr/share/nginx/html

# Copy nginx configuration
COPY apps/zap-mini-app/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE $ZAP_MINI_APP_PORT

# Start Nginx server (passed as command to entrypoint)
CMD ["nginx", "-g", "daemon off;"]