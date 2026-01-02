# Deploy aplikasi ke Kubernetes
# Run di root directory project

Write-Host "☸️  Deploying to Kubernetes..." -ForegroundColor Cyan

# Create namespace
Write-Host "`n📁 Creating namespace..." -ForegroundColor Yellow
kubectl apply -f k8s/namespace.yaml

# Deploy PostgreSQL
Write-Host "`n🐘 Deploying PostgreSQL..." -ForegroundColor Yellow
kubectl apply -f k8s/postgres.yaml

Write-Host "Waiting for PostgreSQL to be ready..." -ForegroundColor Green
kubectl wait --for=condition=ready pod -l app=postgres -n gym-planner --timeout=300s

# Deploy Backend Services
Write-Host "`n📦 Deploying Backend Services..." -ForegroundColor Yellow

Write-Host "Deploying user-service..." -ForegroundColor Green
kubectl apply -f k8s/user-service.yaml

Write-Host "Deploying workout-service..." -ForegroundColor Green
kubectl apply -f k8s/workout-service.yaml

Write-Host "Deploying diet-service..." -ForegroundColor Green
kubectl apply -f k8s/diet-service.yaml

Write-Host "Deploying schedule-service..." -ForegroundColor Green
kubectl apply -f k8s/schedule-service.yaml

Write-Host "Deploying progress-service..." -ForegroundColor Green
kubectl apply -f k8s/progress-service.yaml

Write-Host "Deploying subscription-service..." -ForegroundColor Green
kubectl apply -f k8s/subscription-service.yaml

# Deploy API Gateway
Write-Host "`n🚪 Deploying API Gateway..." -ForegroundColor Yellow
kubectl apply -f k8s/api-gateway.yaml

# Deploy Frontend
Write-Host "`n🎨 Deploying Frontend..." -ForegroundColor Yellow
kubectl apply -f k8s/frontend.yaml

# Setup Ingress
Write-Host "`n🌐 Setting up Ingress..." -ForegroundColor Yellow
kubectl apply -f k8s/ingress.yaml

Write-Host "`n✅ Deployment completed!" -ForegroundColor Green

# Show status
Write-Host "`n📊 Current Status:" -ForegroundColor Cyan
kubectl get pods -n gym-planner
kubectl get services -n gym-planner

Write-Host "`n🎯 To access the application:" -ForegroundColor Yellow
Write-Host "kubectl port-forward svc/frontend 8080:80 -n gym-planner" -ForegroundColor Green
Write-Host "Then open: http://localhost:8080" -ForegroundColor Green
