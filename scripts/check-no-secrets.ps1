$ErrorActionPreference = "Stop"

$patterns = @(
  'postgresql://[^\s"''`]+:[^\s"''`]+@',
  'SMTP_PASS\s*=\s*[^\s#]+',
  'ADMIN_API_KEY\s*=\s*[a-f0-9]{32,}',
  'DATABASE_URL\s*=\s*postgresql://(?!USER:)',
  'ak_[A-Za-z0-9_]{8,}',
  'sk-[A-Za-z0-9]{10,}',
  'napi_[A-Za-z0-9]{10,}'
)

$allowed = @(
  '.env.example',
  'scripts/check-no-secrets.ps1'
)

function Test-AllowedPath([string]$Path) {
  foreach ($item in $allowed) {
    if ($Path -like "*$item") { return $true }
  }
  return $false
}

Push-Location $PSScriptRoot\..

$files = if (Test-Path .git) {
  git ls-files -co --exclude-standard
} else {
  git ls-files --others --exclude-standard
}

$hits = @()
foreach ($file in $files) {
  if (Test-AllowedPath $file) { continue }
  if (-not (Test-Path $file)) { continue }

  $content = Get-Content -Raw -Path $file -ErrorAction SilentlyContinue
  if (-not $content) { continue }

  foreach ($pattern in $patterns) {
    if ($content -match $pattern) {
      $hits += [pscustomobject]@{ File = $file; Pattern = $pattern }
    }
  }
}

Pop-Location

if ($hits.Count -gt 0) {
  Write-Host "Secret scan failed:" -ForegroundColor Red
  $hits | Format-Table -AutoSize
  exit 1
}

Write-Host "Secret scan passed." -ForegroundColor Green
