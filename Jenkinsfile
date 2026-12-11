pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = 'booknest'
    }

    triggers {
        // Build automatically when GitHub sends a webhook...
        githubPush()
        // ...or, if no webhook (local PC without public URL), check GitHub every 2 minutes
        pollSCM('H/2 * * * *')
    }

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Pulling latest code from GitHub...'
                checkout scm
                sh 'git log -1 --pretty=format:"Commit: %h - %s (%an)"'
            }
        }

        stage('Environment Check') {
            steps {
                sh 'docker --version'
                sh 'docker compose version'
            }
        }

        stage('Unit Tests') {
            steps {
                echo 'Running Jest tests inside a Docker container...'
                sh 'docker build --target test -t booknest-app-test:${BUILD_NUMBER} ./app'
            }
        }

        stage('Build Images') {
            steps {
                echo "Building Docker images for build #${BUILD_NUMBER}..."
                sh 'docker compose build'
                sh 'docker images | grep booknest'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying containers with Docker Compose...'
                sh 'docker compose up -d --remove-orphans'
                sh 'docker compose ps'
            }
        }

        stage('Health Check') {
            steps {
                echo 'Checking that the app responds through Nginx...'
                sh '''
                    for i in $(seq 1 15); do
                      if docker exec booknest-nginx wget -qO- http://localhost/api/health; then
                        echo ""
                        echo "Health check PASSED"
                        exit 0
                      fi
                      echo "Waiting for app... ($i/15)"
                      sleep 4
                    done
                    echo "Health check FAILED"
                    docker compose logs --tail=50 app
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo "SUCCESS: Build #${BUILD_NUMBER} deployed. Open http://localhost:8000"
        }
        failure {
            echo "FAILED: Build #${BUILD_NUMBER}. Check the console output above."
        }
        always {
            sh 'docker image rm booknest-app-test:${BUILD_NUMBER} || true'
            sh 'docker image prune -f || true'
        }
    }
}
