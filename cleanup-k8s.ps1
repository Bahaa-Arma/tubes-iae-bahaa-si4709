# Cleanup Kubernetes deployment
# Run di root directory project

Write-Host "🧹 Cleaning up Kubernetes deployment..." -ForegroundColor Cyan

Write-Host "`nDeleting all resources in gym-planner namespace..." -ForegroundColor Yellow
kubectl delete namespace gym-planner

Write-Host "`n✅ Cleanup completed!" -ForegroundColor Green
Write-Host "All resources have been removed from the cluster." -ForegroundColor Green
