# Install supported container runtime + Docker Compose on Windows Server 2022
# Usage: .\deploy\02-install-runtime-ws2022.ps1 -Runtime DockerCE   (or -Runtime MCR)
param(
    [ValidateSet("DockerCE", "MCR")]
    [string]$Runtime = "DockerCE"
)

$ErrorActionPreference = "Stop"

# Step 1: Enable Windows Containers feature for DockerCE (no automatic reboot)
if ($Runtime -eq "DockerCE") {
    $feature = Get-WindowsFeature -Name Containers
    if (-not $feature.Installed) {
        $res = Install-WindowsFeature -Name Containers
        if ($res.RestartNeeded -eq "Yes") {
            Write-Warning "Reboot required before installing Docker. Run 'Restart-Computer' after approval."
            exit 0
        }
    }
}

# Step 2: Install Docker Engine CE or Mirantis Container Runtime
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    if ($Runtime -eq "DockerCE") {
        Invoke-WebRequest -UseBasicParsing "https://raw.githubusercontent.com/microsoft/Windows-Containers/Main/helpful_tools/Install-DockerCE/install-docker-ce.ps1" -OutFile "$env:TEMP\install-docker.ps1"
        & "$env:TEMP\install-docker.ps1" -NoRestart
    } else {
        Invoke-WebRequest -UseBasicParsing "https://get.mirantis.com/install.ps1" -OutFile "$env:TEMP\install-mcr.ps1"
        & "$env:TEMP\install-mcr.ps1"
    }
}

# Step 3: Set Docker service to auto-start on boot
Set-Service -Name docker -StartupType Automatic
Start-Service docker

# Step 4: Install Docker Compose standalone binary
$dockerDir = "$env:ProgramFiles\docker"
New-Item -ItemType Directory -Force -Path $dockerDir | Out-Null

$composeExe = "$dockerDir\docker-compose.exe"
if (-not (Test-Path $composeExe)) {
    Invoke-WebRequest -UseBasicParsing "https://github.com/docker/compose/releases/download/v2.32.4/docker-compose-windows-x86_64.exe" -OutFile $composeExe
}

# Add C:\Program Files\docker to Machine PATH
$machinePath = [Environment]::GetEnvironmentVariable("PATH", "Machine")
if ($machinePath -notlike "*$dockerDir*") {
    [Environment]::SetEnvironmentVariable("PATH", "$dockerDir;$machinePath", "Machine")
}

docker version
& $composeExe version
