# deploy.ps1 - Build the site and upload it to HostGator over FTP via WinSCP.
#
# Usage:
#   npm run deploy            (preferred - runs this script)
#   .\deploy.ps1              (run directly)
#   .\deploy.ps1 -SkipBuild   (upload existing dist/ without rebuilding)
#
# Credentials come from deploy.config.json (host/user/remotePath) and the
# password from the FTP_PASSWORD env var, or you'll be prompted securely.

param(
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

# --- Locate WinSCP -----------------------------------------------------------
$winscpCandidates = @(
    "$env:LOCALAPPDATA\Programs\WinSCP\WinSCPnet.dll",
    "$env:ProgramFiles\WinSCP\WinSCPnet.dll",
    "${env:ProgramFiles(x86)}\WinSCP\WinSCPnet.dll"
)
$winscpDll = $winscpCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $winscpDll) {
    throw "WinSCPnet.dll not found. Install WinSCP (winget install WinSCP.WinSCP)."
}

# --- Load config -------------------------------------------------------------
$configPath = Join-Path $root "deploy.config.json"
if (-not (Test-Path $configPath)) {
    throw "Missing deploy.config.json. Copy deploy.config.example.json and fill it in."
}
$config = Get-Content $configPath -Raw | ConvertFrom-Json

# --- Get password ------------------------------------------------------------
if ($env:FTP_PASSWORD) {
    $password = $env:FTP_PASSWORD
} else {
    $secure = Read-Host "FTP password for $($config.user)@$($config.host)" -AsSecureString
    $password = [System.Net.NetworkCredential]::new("", $secure).Password
}
if ([string]::IsNullOrWhiteSpace($password)) { throw "No password provided." }

# --- Build -------------------------------------------------------------------
if (-not $SkipBuild) {
    Write-Host "Building production bundle..." -ForegroundColor Cyan
    npm run build
    if ($LASTEXITCODE -ne 0) { throw "Build failed." }
}

$distPath = Join-Path $root "dist"
if (-not (Test-Path (Join-Path $distPath "index.html"))) {
    throw "dist/index.html not found - did the build succeed?"
}

# --- Upload ------------------------------------------------------------------
Add-Type -Path $winscpDll

$sessionOptions = New-Object WinSCP.SessionOptions
$sessionOptions.HostName = $config.host
$sessionOptions.UserName = $config.user
$sessionOptions.Password = $password
if ($config.protocol -eq "ftps") {
    $sessionOptions.Protocol = [WinSCP.Protocol]::Ftp
    $sessionOptions.FtpSecure = [WinSCP.FtpSecure]::Explicit
    $sessionOptions.GiveUpSecurityAndAcceptAnyTlsHostCertificate = $true
} else {
    $sessionOptions.Protocol = [WinSCP.Protocol]::Ftp
}
if ($config.port) { $sessionOptions.PortNumber = [int]$config.port }

$session = New-Object WinSCP.Session
try {
    Write-Host "Connecting to $($config.host)..." -ForegroundColor Cyan
    $session.Open($sessionOptions)

    Write-Host "Mirroring dist/ -> $($config.remotePath) ..." -ForegroundColor Cyan
    # Mode Remote = make the server match local. removeFiles=$true deletes
    # remote files that no longer exist locally (true mirror).
    $result = $session.SynchronizeDirectories(
        [WinSCP.SynchronizationMode]::Remote,
        $distPath,
        $config.remotePath,
        $true)   # removeFiles
    $result.Check()

    foreach ($t in $result.Uploads)   { Write-Host "  + $($t.FileName)" -ForegroundColor Green }
    foreach ($r in $result.Removals)  { Write-Host "  - $($r.FileName)" -ForegroundColor DarkYellow }

    Write-Host "`nDeploy complete." -ForegroundColor Green
    Write-Host "Visit https://$($config.siteUrl) (hard-refresh with Ctrl+Shift+R)." -ForegroundColor Green
}
finally {
    $session.Dispose()
}
