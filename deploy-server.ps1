param(
    [string]$DeployPath = "C:\inetpub\wwwroot\anjaliproject"
)

$ErrorActionPreference = "Stop"

Write-Host "Setting up deployment directory at $DeployPath ..."
if (-not (Test-Path $DeployPath)) {
    New-Item -ItemType Directory -Path $DeployPath -Force | Out-Null
}

Copy-Item -Path (Join-Path $PSScriptRoot "docker-compose.prod.yml") -Destination (Join-Path $DeployPath "docker-compose.yml") -Force

$envFile = Join-Path $PSScriptRoot ".env"
if (Test-Path $envFile) {
    Copy-Item -Path $envFile -Destination (Join-Path $DeployPath ".env") -Force
}

Set-Location $DeployPath
Write-Host "Logging into Docker Hub as anjali1851 ..."
docker login -u anjali1851

Write-Host "Pulling latest images ..."
docker compose pull

Write-Host "Starting containers ..."
docker compose up -d

docker compose ps
Write-Host "Deployment complete! Frontend: http://localhost:3000 | Backend: http://localhost:4000"
