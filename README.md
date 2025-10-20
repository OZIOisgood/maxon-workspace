# Maxon Workspace

> **Note:** This repository is a mirror of the original project hosted at [https://gitlab.com/maxon-studios/maxon-workspace](https://gitlab.com/maxon-studios/maxon-workspace)

A production-ready **Nx monorepo template** designed for rapid web application delivery, featuring full-stack TypeScript applications with modern DevOps practices.

## 🚀 Overview

Maxon Workspace is an enterprise-grade template that enables teams to **bootstrap new services in minutes instead of days**. It provides a complete foundation for building scalable web applications with consistent infrastructure, CI/CD pipelines, and development workflows.

## ✨ Key Features

### 🏗️ **Nx Monorepo Architecture**
- **Shared libraries**: Reusable components, utilities, and type definitions
- **Code generators**: Automated scaffolding for new apps and libraries
- **Dependency graph**: Intelligent build optimization and caching
- **Consistent tooling**: Unified linting, testing, and build processes

### 🎯 **Full-Stack TypeScript**
- **Frontend**: Angular 19 with Material Design, NgRx Toolkit for state management
- **Backend**: NestJS with authentication, validation, and modular architecture
- **Database**: Prisma ORM with PostgreSQL, automated migrations
- **Types**: End-to-end type safety with shared interfaces

### 🔧 **Development Experience**
- **Hot reload**: Fast development with live reloading
- **Code generation**: Nx schematics for rapid scaffolding
- **Linting & Formatting**: ESLint + Prettier with consistent rules
- **Modern tooling**: Latest Angular, NestJS, and TypeScript versions

### 🐳 **Containerization & Deployment**
- **Docker**: Multi-stage builds optimized for production
- **Cloud Run**: GCP serverless deployment with auto-scaling
- **Infrastructure as Code**: Terraform modules for consistent environments
- **Environment management**: Separate configurations for dev/staging/prod

### 🚀 **CI/CD Pipeline**
- **GitLab CI**: Automated build, test, and deployment workflows
- **Quality gates**: Linting, testing, and security checks
- **Container registry**: Automated image building and pushing
- **Progressive deployment**: Staging → Production with approval gates

## 📁 Project Structure

```
maxon-workspace/
├── apps/                    # Applications
│   ├── alpha/
│   │   ├── alpha-api/      # NestJS backend
│   │   └── alpha-app/      # Angular frontend
│   └── beta/               # Additional app example
├── libs/                   # Shared libraries
│   ├── alpha/
│   │   ├── api/           # Backend shared code
│   │   └── web/           # Frontend shared code
├── infra/                  # Terraform infrastructure
├── ci/                     # CI/CD configurations
└── docker-compose.yml      # Local development stack
```

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Angular 19, Angular Material, NgRx Toolkit, SCSS |
| **Backend** | NestJS, Prisma, PostgreSQL, JWT Authentication |
| **DevOps** | Nx, Docker, GitLab CI, Terraform |
| **Cloud** | Google Cloud Platform, Cloud Run, Cloud SQL |
| **Languages** | TypeScript, SQL |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm
- Docker & Docker Compose
- Terraform (for infrastructure)

### Local Development

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd maxon-workspace
   pnpm install
   ```

2. **Start local database**
   ```bash
   docker-compose up -d postgres
   ```

3. **Run database migrations**
   ```bash
   npx nx run alpha-api:prisma:migrate
   ```

4. **Start development servers**
   ```bash
   # Backend
   npx nx serve alpha-api
   
   # Frontend (in another terminal)
   npx nx serve alpha-app
   ```

5. **Access applications**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3333

### Creating New Applications

Generate a new full-stack application:

```bash
# Generate new app structure
npx nx g @nx/nest:app my-new-api
npx nx g @nx/angular:app my-new-app

# Generate shared libraries
npx nx g @nx/js:lib shared/types --directory=libs
```

## 🏗️ Infrastructure

### Local Development
```bash
docker-compose up -d  # Starts PostgreSQL, Redis, etc.
```

### Cloud Deployment
```bash
cd infra/
terraform init
terraform plan
terraform apply
```

### Environment Variables
Copy `.env.example` to `.env` and configure:
- Database URLs
- JWT secrets
- Cloud provider credentials

## 🔄 CI/CD Pipeline

The GitLab CI pipeline automatically:

1. **Build**: Compiles all affected applications and libraries
2. **Test**: Runs unit tests and linting
3. **Package**: Builds Docker images
4. **Deploy**: Deploys to staging environment
5. **Production**: Manual approval gate for production deployment

## 📊 Benefits

- **⚡ Rapid Development**: New services up and running in minutes
- **🔒 Best Practices**: Security, testing, and code quality built-in
- **📈 Scalable**: Handles growth from prototype to enterprise
- **🔧 Maintainable**: Consistent patterns and shared tooling
- **🚀 Production Ready**: Full DevOps pipeline included

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ by the Maxon Studios team**
