# --------- Production stage ---------

FROM n8nio/n8n:latest

# Set working directory
WORKDIR /data

# Set environment variables
ENV NODE_ENV=production
ENV N8N_HOST=0.0.0.0
ENV N8N_PROTOCOL=https
ENV N8N_LOG_LEVEL=info

# Expose the N8N port
EXPOSE $N8N_PORT

# Start N8N
CMD ["n8n"]
