param(
    [string]$Destination = (Join-Path (Get-Location) "ApoloAI"),
    [string]$UpstreamBranch = "dev"
)

$ErrorActionPreference = "Stop"

function Require-Command([string]$Name, [string]$InstallHint) {
    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "$Name was not found. $InstallHint"
    }
}

Require-Command "git" "Install Git for Windows and reopen PowerShell."

$Destination = [System.IO.Path]::GetFullPath($Destination)
if (Test-Path $Destination) {
    $existing = Get-ChildItem -LiteralPath $Destination -Force | Select-Object -First 1
    if ($null -ne $existing) {
        throw "Destination already exists and is not empty: $Destination"
    }
}
else {
    New-Item -ItemType Directory -Path $Destination -Force | Out-Null
    Remove-Item -LiteralPath $Destination -Force
}

Write-Host "Cloning OpenCode ($UpstreamBranch) into $Destination ..." -ForegroundColor Cyan
git clone --filter=blob:none --single-branch --branch $UpstreamBranch --origin upstream https://github.com/anomalyco/opencode.git $Destination
if ($LASTEXITCODE -ne 0) { throw "git clone failed with exit code $LASTEXITCODE" }

git -C $Destination switch --create apoloai/main
if ($LASTEXITCODE -ne 0) { throw "Could not create branch apoloai/main" }

$OverlayRoot = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path (Join-Path $OverlayRoot "README.md"))) {
    throw "Overlay folder not found: $OverlayRoot. Keep the scripts and overlay folder together."
}

Write-Host "Applying ApoloAI starter files ..." -ForegroundColor Cyan
Copy-Item -Path (Join-Path $OverlayRoot "*") -Destination $Destination -Recurse -Force

$MetadataDir = Join-Path $Destination ".apoloai"
New-Item -ItemType Directory -Path $MetadataDir -Force | Out-Null
$Baseline = git -C $Destination rev-parse HEAD
@(
    "upstream_repository=https://github.com/anomalyco/opencode.git"
    "upstream_branch=$UpstreamBranch"
    "upstream_commit=$Baseline"
    "apoloai_branch=apoloai/main"
) | Set-Content -LiteralPath (Join-Path $MetadataDir "upstream-baseline.txt") -Encoding utf8

Write-Host "`nApoloAI workspace prepared." -ForegroundColor Green
Write-Host "Location: $Destination"
Write-Host "Branch:   apoloai/main"
Write-Host "Remote:   upstream"
Write-Host "Baseline: $Baseline"
Write-Host "`nNext steps:"
Write-Host "  Set-Location `"$Destination`""
Write-Host "  bun install"
Write-Host "  .\scripts\dev-apoloai.ps1"
Write-Host "`nNo commit was created. Review the changes before committing them."
