# Starts the GPU side of the PrisX AI Platform on this machine, each in its own window:
#   1. mpr serve (Maiperatorinator sonata worktree) on 127.0.0.1:18777, with the origin secret
#   2. the Cloudflare tunnel mpr-origin (its public hostname is set in ~/.cloudflared/mpr-origin.yml) -> 127.0.0.1:18777
# While both run, charts submitted on platform.prisx.tech are generated here. Close either window
# to stop; jobs submitted while they are down fail and are refunded automatically.
#
# Usage (PowerShell):  & "C:\Users\owenl\C\Projects\PrisXPlatform\scripts\start-origin.ps1"
param([string]$RlhfSongsDir = "C:\Users\owenl\C\Projects\Maiperatorinator\full-local")

$ErrorActionPreference = "Stop"
$platform = Split-Path -Parent $PSScriptRoot
$sonata = "C:\Users\owenl\C\Projects\Maiperatorinator-sonata"
$python = "C:\Users\owenl\C\Projects\Maiperatorinator\.venv\Scripts\python.exe"
$tunnelConfig = Join-Path $env:USERPROFILE ".cloudflared\mpr-origin.yml"

# The secret the Worker sends (ORIGIN_SECRET), read from the git-ignored production secrets file.
$secretLine = Select-String -Path (Join-Path $platform "secrets\production.env") -Pattern '^ORIGIN_SECRET=' | Select-Object -First 1
if (-not $secretLine) { throw "ORIGIN_SECRET not found in secrets\production.env" }
$secret = $secretLine.Line.Substring("ORIGIN_SECRET=".Length).Trim()

# Python from the repo's .venv runs at Low integrity on this machine and cannot write to %TEMP%,
# so temporary files go inside the repo.
$tmp = Join-Path $sonata "state\tmp"
New-Item -ItemType Directory -Force $tmp | Out-Null

$serve = @"
`$env:PYTHONPATH = 'src'
`$env:HF_HUB_OFFLINE = '1'
`$env:HF_HUB_CACHE = 'C:/Users/owenl/C/Projects/Maiperatorinator/state/hf-cache'
`$env:TMP = '$tmp'
`$env:TEMP = '$tmp'
`$env:MPR_ORIGIN_SECRET = '$secret'
`$env:MPR_RLHF_SONGS_DIR = '$RlhfSongsDir'
Set-Location '$sonata'
`$host.UI.RawUI.WindowTitle = 'mpr serve (PrisX origin)'
& '$python' -X utf8 -m maiperatorinator.cli mpr serve --port 18777
"@
Start-Process pwsh -ArgumentList "-NoExit", "-Command", $serve

$tunnel = @"
`$host.UI.RawUI.WindowTitle = 'cloudflared mpr-origin'
cloudflared tunnel --config '$tunnelConfig' run mpr-origin
"@
Start-Process pwsh -ArgumentList "-NoExit", "-Command", $tunnel

Write-Host "Started mpr serve and the mpr-origin tunnel in two new windows."
Write-Host "Check: https://platform.prisx.tech (Playground) once both windows show they are running."
