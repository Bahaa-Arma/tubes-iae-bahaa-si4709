# Build semua Docker images untuk Kubernetes deployment
# Run di root directory project

Write-Host "Building Docker Images for Kubernetes..." -ForegroundColor Cyan

# Backend Services
Write-Host "`nBuilding Backend Services..." -ForegroundColor Yellow

Write-Host "Building user-service..." -ForegroundColor Green
docker build -t user-service:latest ./backend/user-service

Write-Host "Building workout-service..." -ForegroundColor Green
docker build -t workout-service:latest ./backend/workout-service

Write-Host "Building diet-service..." -ForegroundColor Green
docker build -t diet-service:latest ./backend/diet-service

Write-Host "Building schedule-service..." -ForegroundColor Green
docker build -t schedule-service:latest ./backend/schedule-service

Write-Host "Building progress-service..." -ForegroundColor Green
docker build -t progress-service:latest ./backend/progress-service

Write-Host "Building subscription-service..." -ForegroundColor Green
docker build -t subscription-service:latest ./backend/subscription-service

# API Gateway
Write-Host "`nBuilding API Gateway..." -ForegroundColor Yellow
docker build -t api-gateway:latest ./api-gateway

# Frontend
Write-Host "`nBuilding Frontend..." -ForegroundColor Yellow
docker build -t frontend:latest ./frontend

Write-Host "`nAll images built successfully!" -ForegroundColor Green
Write-Host "`nListing all images:" -ForegroundColor Cyan
docker images | Select-String "user-service|workout-service|diet-service|schedule-service|progress-service|subscription-service|api-gateway|frontend"

Write-Host "`nReady for Kubernetes deployment!" -ForegroundColor Green
Write-Host "Run: kubectl apply -f k8s/" -ForegroundColor Yellow
