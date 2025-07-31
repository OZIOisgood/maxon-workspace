# N8N Service

This directory contains the N8N workflow automation service deployment configuration.

## Overview

N8N is a workflow automation tool that allows you to connect different services and automate tasks. This deployment uses the official N8N Docker image and deploys it to Google Cloud Run.

## Configuration

The N8N service is configured with the following environment variables:

- `N8N_PORT`: The port on which N8N runs (default: 5678)
- `DB_TYPE`: Database type (postgresdb)
- `DB_POSTGRESDB_DATABASE`: PostgreSQL database connection string
- `N8N_ENCRYPTION_KEY`: Encryption key for sensitive data
- `WEBHOOK_URL`: Base URL for webhooks
- `GENERIC_TIMEZONE`: Timezone setting (UTC)
- `N8N_METRICS`: Enable metrics collection

## Deployment

The service is automatically built and deployed via GitLab CI/CD pipeline:

1. **Build Stage**: Creates Docker image from the official N8N image
2. **Infrastructure Stage**: Deploys to Google Cloud Run via Terraform
3. **Domain Mapping**: Maps custom domain to the Cloud Run service

## Access

Once deployed, N8N will be available at: `https://n8n.m4xon.com`

## Database

N8N requires a PostgreSQL database for storing workflow data, executions, and user information. Make sure to configure the `MX_N8N_DB_URL` environment variable with the appropriate connection string.

## Security

- The service uses an encryption key for securing sensitive workflow data
- IAM policies are configured to allow public access (adjust as needed for your security requirements)
- Consider setting up authentication in N8N for production use
