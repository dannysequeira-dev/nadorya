$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
function Run-Checked {
    param([string]$Executable, [string[]]$Arguments)
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Executable failed with exit code $LASTEXITCODE" }
}
foreach ($tool in @("node", "pnpm", "cargo", "uv")) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) { throw "Missing $tool. See README.md." }
}
Run-Checked "node" @("scripts/check-structure.mjs")
Run-Checked "pnpm" @("install", "--frozen-lockfile")
Run-Checked "cargo" @("fetch", "--locked")
Run-Checked "uv" @("sync", "--locked", "--all-packages")
Run-Checked "node" @("scripts/sync-branding.mjs")
Write-Host "NADORYA foundation is ready. Follow README.md to run and verify it."
