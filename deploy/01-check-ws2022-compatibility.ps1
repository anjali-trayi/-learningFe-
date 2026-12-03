# Simple Windows Server 2022 compatibility check (read-only)

Write-Host "1. Windows Version:" -ForegroundColor Cyan
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion" |
  Select-Object ProductName, InstallationType, CurrentBuild

Write-Host "2. Containers Feature:" -ForegroundColor Cyan
if (Get-Command Get-WindowsFeature -ErrorAction SilentlyContinue) {
    Get-WindowsFeature Containers | Select-Object Name, InstallState
} else {
    Write-Warning "Not running on Windows Server."
}

Write-Host "3. Docker Desktop (must be False on Windows Server):" -ForegroundColor Cyan
Test-Path "$env:ProgramFiles\Docker\Docker\Docker Desktop.exe"

Write-Host "4. Docker & Compose Status:" -ForegroundColor Cyan
Get-Service docker -ErrorAction SilentlyContinue | Select-Object Name, Status, StartType
Get-Command docker, docker-compose -ErrorAction SilentlyContinue | Select-Object Name, Source

Write-Host "5. Ports 3000 and 4000 in use:" -ForegroundColor Cyan
Get-NetTCPConnection -LocalPort 3000, 4000 -ErrorAction SilentlyContinue |
  Select-Object LocalPort, State
