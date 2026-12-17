# Windows installer for the Kaigong Cloud client.
# Requires Python 3.9+ on PATH. Installs under %LOCALAPPDATA%\kaigong-cloud.
param(
    [switch]$Codex,
    [switch]$Cursor,
    [switch]$Opencode,
    [switch]$Agents
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$prefix = Join-Path $env:LOCALAPPDATA "kaigong-cloud"
$lib = Join-Path $prefix "lib"
$bin = Join-Path $prefix "bin"
$skill = Join-Path $env:USERPROFILE ".agents\skills\kaigong-cloud"

$python = Get-Command python3 -ErrorAction SilentlyContinue
if (-not $python) { $python = Get-Command python -ErrorAction SilentlyContinue }
if (-not $python) { throw "Python 3.9+ not found on PATH" }
& $python.Source -c "import sys; assert sys.version_info >= (3,9), 'Python >= 3.9 required'"
if ($LASTEXITCODE -ne 0) { throw "Python >= 3.9 required" }

New-Item -ItemType Directory -Force -Path $lib, $bin, $skill | Out-Null
foreach ($name in "kaigong.py", "core.py", "cloud.py", "agent_runner.py", "upgrade.py", "release.pub") {
    Copy-Item (Join-Path $root "client\$name") (Join-Path $lib $name) -Force
}
Copy-Item (Join-Path $root "skills\kaigong-cloud\SKILL.md") (Join-Path $skill "SKILL.md") -Force

$cmd = Join-Path $bin "kaigong.cmd"
@"
@echo off
"$($python.Source)" -E -s "$lib\kaigong.py" %*
"@ | Set-Content -Path $cmd -Encoding ASCII
Write-Output "Client installed: $cmd"

function Register-Json($path, $kind) {
    if (-not (Test-Path $path)) { New-Item -ItemType Directory -Force -Path (Split-Path -Parent $path) | Out-Null }
    $data = @{}
    if (Test-Path $path) {
        try { $data = Get-Content $path -Raw | ConvertFrom-Json -AsHashtable } catch { $data = @{} }
    }
    if (-not $data.ContainsKey($kind)) { $data[$kind] = @{} }
    $data[$kind]["kaigong-cloud"] = @{ command = $cmd; args = @("mcp"); type = "local"; enabled = $true }
    $data | ConvertTo-Json -Depth 10 | Set-Content -Path $path -Encoding UTF8
    Write-Output "Registered in $path"
}

$wantCodex = $Codex -or $Agents
$wantCursor = $Cursor -or $Agents
$wantOpencode = $Opencode -or $Agents

if ($wantCodex) {
    if (Get-Command codex -ErrorAction SilentlyContinue) {
        codex mcp add kaigong-cloud -- $cmd mcp 2>$null
        Write-Output "Registered in Codex"
    } else {
        Write-Output "Codex not found, skipped. Run: codex mcp add kaigong-cloud -- $cmd mcp"
    }
}
if ($wantCursor) {
    Register-Json (Join-Path $env:USERPROFILE ".cursor\mcp.json") "mcpServers"
}
if ($wantOpencode) {
    $config = if ($env:XDG_CONFIG_HOME) { $env:XDG_CONFIG_HOME } else { Join-Path $env:USERPROFILE ".config" }
    Register-Json (Join-Path $config "opencode\opencode.json") "mcp"
}
if (-not ($wantCodex -or $wantCursor -or $wantOpencode)) {
    Write-Output "Next: kaigong init https://kaigong.mrtecn.com"
}
