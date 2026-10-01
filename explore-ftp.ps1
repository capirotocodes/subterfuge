# explore-ftp.ps1 - Connect and map the remote folder tree so we can find the
# real document root. Read-only: lists directories, uploads nothing.

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

$winscpDll = @(
    "$env:LOCALAPPDATA\Programs\WinSCP\WinSCPnet.dll",
    "$env:ProgramFiles\WinSCP\WinSCPnet.dll",
    "${env:ProgramFiles(x86)}\WinSCP\WinSCPnet.dll"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

$config = Get-Content (Join-Path $root "deploy.config.json") -Raw | ConvertFrom-Json

if ($env:FTP_PASSWORD) { $password = $env:FTP_PASSWORD }
else {
    $secure = Read-Host "FTP password for $($config.user)@$($config.host)" -AsSecureString
    $password = [System.Net.NetworkCredential]::new("", $secure).Password
}

Add-Type -Path $winscpDll
$opt = New-Object WinSCP.SessionOptions
$opt.Protocol = [WinSCP.Protocol]::Ftp
$opt.HostName = $config.host
$opt.UserName = $config.user
$opt.Password = $password
if ($config.protocol -eq "ftps") {
    $opt.FtpSecure = [WinSCP.FtpSecure]::Explicit
    $opt.GiveUpSecurityAndAcceptAnyTlsHostCertificate = $true
}
if ($config.port) { $opt.PortNumber = [int]$config.port }

$session = New-Object WinSCP.Session
try {
    $session.Open($opt)
    Write-Host "Connected. Home/root path the account lands in: '$($session.HomePath)'" -ForegroundColor Cyan

    function Show-Dir($path, $depth) {
        if ($depth -gt 3) { return }
        try { $items = $session.ListDirectory($path).Files } catch { return }
        foreach ($f in $items) {
            if ($f.Name -eq "." -or $f.Name -eq "..") { continue }
            $full = ($path.TrimEnd("/") + "/" + $f.Name)
            $tag = if ($f.IsDirectory) { "[DIR] " } else { "      " }
            $mark = if ($f.Name -eq "index.html") { "   <-- index.html HERE" } else { "" }
            Write-Host ("{0}{1}{2}{3}" -f ("  " * $depth), $tag, $full, $mark)
            if ($f.IsDirectory) { Show-Dir $full ($depth + 1) }
        }
    }

    Write-Host "`n--- Remote tree (from '/') ---" -ForegroundColor Yellow
    Show-Dir "/" 0
}
finally {
    $session.Dispose()
}
