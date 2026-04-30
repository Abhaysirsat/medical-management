$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$schemaPath = Join-Path $PSScriptRoot 'database\schema.sql'
$envPath = Join-Path $PSScriptRoot '.env'

$mysqlCandidates = @(
  'C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe',
  'C:\Program Files\MySQL\MySQL Workbench 8.0 CE\mysql.exe'
)

$mysqlExe = $mysqlCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $mysqlExe) {
  Write-Host 'mysql.exe was not found. Add MySQL Server bin folder to PATH or install MySQL Server.' -ForegroundColor Red
  exit 1
}

if (-not (Test-Path $schemaPath)) {
  Write-Host "Schema file not found: $schemaPath" -ForegroundColor Red
  exit 1
}

if (-not (Test-Path $envPath)) {
  Copy-Item (Join-Path $PSScriptRoot '.env.example') $envPath
}

$password = Read-Host 'Enter your MySQL root password'
$passwordArg = "-p$password"

Write-Host 'Creating/updating mediconnect database...' -ForegroundColor Cyan
Get-Content $schemaPath | & $mysqlExe -u root $passwordArg

if ($LASTEXITCODE -ne 0) {
  Write-Host 'Database setup failed. Please check your MySQL root password.' -ForegroundColor Red
  exit $LASTEXITCODE
}

$envText = Get-Content $envPath -Raw
if ($envText -match '(?m)^DB_PASSWORD=') {
  $envText = $envText -replace '(?m)^DB_PASSWORD=.*$', "DB_PASSWORD=$password"
} else {
  $envText = $envText.TrimEnd() + "`r`nDB_PASSWORD=$password`r`n"
}

Set-Content -Path $envPath -Value $envText
Write-Host 'Database setup complete. backend\.env has been updated.' -ForegroundColor Green
