#!/bin/sh
set -e

# Substitute environment variables in the template file and output to config.js
envsubst '${ZAP_API_URL}' < /usr/share/nginx/html/config.template.js > /usr/share/nginx/html/config.js

# Execute the original CMD (nginx)
exec "$@"
