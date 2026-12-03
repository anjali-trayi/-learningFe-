# Build and deploy MarketPulse containers on Windows Server 2022
param(
    [string]$AllowedUbuntuIP = ""
)

$ErrorActionPreference = "Stop"
$feRoot = Split-Path -Parent $PSScriptRoot
$beEnv  = Join-Path (Split-Path -Parent $feRoot) "learningBE\.env"
$feEnv  = Join-Path $feRoot ".env"

# Step 1: Verify backend .env is configured
if (-not (Test-Path $beEnv)) {
    throw "Missing $beEnv. Copy learningBE\.env.example to learningBE\.env and update DB settings."
}
if (Select-String -Path $beEnv -Pattern "your_mysql_|CHANGE_ME_" -Quiet) {
    throw "Update DB_HOST, DB_USER, and DB_PASSWORD in $beEnv first."
}

# Step 2: Restrict .env file permissions to Administrators and SYSTEM
icacls $beEnv /inheritance:r /grant:r "Administrators:F" "SYSTEM:F" | Out-Null
if (Test-Path $feEnv) {
    icacls $feEnv /inheritance:r /grant:r "Administrators:F" "SYSTEM:F" | Out-Null
}

# Step 3: Open Windows Firewall ports 3000 (frontend) and 4000 (backend)
foreach ($port in @(3000, 4000)) {
    $rule = "MarketPulse-TCP-$port"
    if (-not (Get-NetFirewallRule -DisplayName $rule -ErrorAction SilentlyContinue)) {
        if ($AllowedUbuntuIP) {
            New-NetFirewallRule -DisplayName $rule -Direction Inbound -Protocol TCP -LocalPort $port -RemoteAddress $AllowedUbuntuIP -Action Allow | Out-Null
        } else {
            New-NetFirewallRule -DisplayName $rule -Direction Inbound -Protocol TCP -LocalPort $port -Action Allow | Out-Null
        }
    }
}

# Step 4: Build and start containers with Docker Compose
$composeFile = Join-Path $PSScriptRoot "docker-compose.fullstack.windows.yml"
$composeExe  = "$env:ProgramFiles\docker\docker-compose.exe"
if (-not (Test-Path $composeExe)) { $composeExe = "docker-compose" }

if (Test-Path $feEnv) {
    & $composeExe -f $composeFile --env-file $feEnv up -d --build
} else {
    & $composeExe -f $composeFile up -d --build
}

# Step 5: Verify running containers and health endpoints
docker ps --filter "name=marketpulse-"
Start-Sleep -Seconds 5
Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:4000/api/health" | Select-Object StatusCode, Content
Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:3000" | Select-Object StatusCode
