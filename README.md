# BookNest – DevOps CI/CD Pipeline (GitHub + Jenkins + Docker)

A complete DevOps project where every push to GitHub is automatically **tested, built and deployed** by Jenkins into **4 Docker containers**.

## Architecture

```
 Developer ──git push──▶ GitHub ──webhook / poll──▶ Jenkins (container 4)
                                                        │
                     Checkout → Tests → Build → Deploy → Health Check
                                                        │
                                                        ▼
                ┌────────── Docker Compose network: booknest-net ──────────┐
   Browser ───▶ │  Nginx (container 1) ──▶ Node.js App (container 2) ──▶ PostgreSQL (container 3) │
  :8000         └──────────────────────────────────────────────────────────┘
```

| # | Container | Image | Role | Port |
|---|-----------|-------|------|------|
| 1 | booknest-nginx | nginx:1.27-alpine | Reverse proxy | 8000 → 80 |
| 2 | booknest-app | node:20-alpine | Express web app + REST API | 3000 (internal) |
| 3 | booknest-db | postgres:16-alpine | Products database | 5432 (internal) |
| 4 | booknest-jenkins | jenkins/jenkins:lts-jdk17 | CI/CD server | 8080 |

## Project structure

```
booknest-devops/
├── Jenkinsfile                 # CI/CD pipeline (6 stages)
├── docker-compose.yml          # App stack: nginx + app + db
├── docker-compose.jenkins.yml  # Jenkins container
├── app/                        # Node.js app, Jest tests, multi-stage Dockerfile
├── db/                         # PostgreSQL image + init.sql (sample data)
├── nginx/                      # Nginx reverse proxy config
└── jenkins/                    # Jenkins image with Docker CLI + plugins
```

## Pipeline stages

1. **Checkout** – pull latest code from GitHub
2. **Environment Check** – print Docker and Compose versions
3. **Unit Tests** – run Jest tests in a Docker build stage
4. **Build Images** – build nginx, app and db images (app tagged with build number)
5. **Deploy** – `docker compose up -d`
6. **Health Check** – call `/api/health` through Nginx

## Requirements

- Docker Desktop (Windows/Mac) or Docker Engine (Linux), running
- Git and a GitHub account

## Quick start

```bash
# 1. Start Jenkins
docker compose -f docker-compose.jenkins.yml up -d --build

# 2. Get the Jenkins admin password
docker exec booknest-jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

Open http://localhost:8080, paste the password, choose **Install suggested plugins**, create an admin user.

Then create a **Pipeline** job → *Pipeline script from SCM* → Git → your repo URL → branch `*/main` → Script Path `Jenkinsfile` → **Build Now**.

App: http://localhost:8000  ·  Health: http://localhost:8000/api/health

See `DevOps_Project_Guide` (Word/PDF) for the full step-by-step guide and screenshot checklist.
