param(
  [string]$BackendDir = "backend",
  [string]$FrontendDir = "frontend"
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $root $BackendDir
$frontendPath = Join-Path $root $FrontendDir

Write-Host "Starting backend from $backendPath ..."
Start-Process -FilePath "powershell" -WorkingDirectory $backendPath -WindowStyle Normal -ArgumentList "-NoProfile","-Command","npm run dev"

Write-Host "Starting frontend from $frontendPath ..."
Start-Process -FilePath "powershell" -WorkingDirectory $frontendPath -WindowStyle Normal -ArgumentList "-NoProfile","-Command","npm run dev"