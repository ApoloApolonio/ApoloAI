param(
    [switch]$Release
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
$DesktopRoot = Join-Path $RepoRoot "packages\desktop"
$FastScript = Join-Path $DesktopRoot "scripts\dev-fast.ps1"

if (-not (Test-Path $DesktopRoot)) {
    throw "Could not find packages\desktop. Run this script from an ApoloAI fork."
}

Push-Location $DesktopRoot
try {
    if ($Release) {
        Write-Host "Starting ApoloAI desktop in release mode ..." -ForegroundColor Cyan
        cargo run -p opencode-desktop --release
    }
    else {
        if (-not (Test-Path $FastScript)) {
            throw "Upstream fast development script not found: $FastScript"
        }
        Write-Host "Starting ApoloAI desktop using the upstream fast dev script ..." -ForegroundColor Cyan
        pwsh -NoProfile -ExecutionPolicy Bypass -File $FastScript
    }

    if ($LASTEXITCODE -ne 0) {
        throw "Desktop process exited with code $LASTEXITCODE"
    }
}
finally {
    Pop-Location
}
