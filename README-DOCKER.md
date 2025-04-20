# Docker Setup for Maxon Workspace

This document outlines how to use Docker containers for local development, CI/CD pipelines, and production deployment.

## Local Development

### Prerequisites

- Docker and Docker Compose
- [Tilt](https://tilt.dev/) (for local development)
- pnpm

### Setup

1. **Create your .env file:**

   ```bash
   cp .env.example .env
   # Edit .env with your desired values
   ```

2. **Start the development environment:**

   ```bash
   tilt up
   ```

   This will start all services defined in `docker-compose.yml` including:

   - zap-api (NestJS application)
   - zap-mini-app (Angular application)
   - zap-db (PostgreSQL database)

3. **Access your applications:**
   - zap-api: [http://localhost:3000/api](http://localhost:3000/api) (or the port you defined)
   - zap-mini-app: [http://localhost:4200](http://localhost:4200) (or the port you defined)

## CI/CD Pipeline

The GitLab CI pipeline is configured to:

1. Build and test the applications
2. Build Docker images for each app
3. Push the images to the Google Container Registry (GCR)
4. Deploy infrastructure with Terraform/OpenTofu (when applicable)
5. Handle semantic versioning and GitLab releases

### Available Docker Images

For each app, the pipeline creates two tags:

- `latest` - Always points to the most recent build
- `[VERSION]` - The specific version from semantic versioning (e.g., `1.2.3`)

**Image URLs:**

- API: `gcr.io/${GCP_PROJECT_ID}/zap-api`
- Mini App: `gcr.io/${GCP_PROJECT_ID}/zap-mini-app`

## Production Deployment

To deploy the containers to production:

1. **Pull the specific version you want to deploy:**

   ```bash
   docker pull gcr.io/${GCP_PROJECT_ID}/zap-api:1.2.3
   docker pull gcr.io/${GCP_PROJECT_ID}/zap-mini-app:1.2.3
   ```

2. **Run with environment variables:**

   ```bash
   # API container
   docker run -d \
     --name zap-api \
     -p 3000:3000 \
     -e ZAP_API_PORT=3000 \
     -e DATABASE_URL=... \
     gcr.io/${GCP_PROJECT_ID}/zap-api:1.2.3

   # Mini App container
   docker run -d \
     --name zap-mini-app \
     -p 80:80 \
     gcr.io/${GCP_PROJECT_ID}/zap-mini-app:1.2.3
   ```

   Or use Docker Compose for production with an appropriate docker-compose.prod.yml file.

## Container Details

### zap-api (NestJS)

- **Base Image:** Node.js Alpine
- **Exposed Port:** Defined by ZAP_API_PORT environment variable
- **Entrypoint:** Node.js application

### zap-mini-app (Angular)

- **Base Image:** Nginx Alpine
- **Exposed Port:** 80
- **Entrypoint:** Nginx server

## Environment Variables

### zap-api

- `ZAP_API_PORT`: Port on which the API will run
- Other application-specific variables

### zap-mini-app

- Served as static content, environment variables must be injected at build time or via API calls.

### zap-db

- `ZAP_DB_NAME`: Database name
- `ZAP_DB_USER`: Database user
- `ZAP_DB_PASSWORD`: Database password
- `ZAP_DB_PORT`: Database port
