# --------- Production stage ---------

FROM n8nio/n8n:latest

# Set working directory
WORKDIR /data

# Set environment variables
ENV NODE_ENV=production
ENV N8N_HOST=0.0.0.0
ENV N8N_PROTOCOL=https
ENV N8N_LOG_LEVEL=info

# The base image's entrypoint is already correct, no need to override CMD
