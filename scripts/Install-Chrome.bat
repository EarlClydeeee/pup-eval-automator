<# : batch launcher
@echo off
setlocal
powershell -NoProfile -ExecutionPolicy Bypass -Command "Invoke-Expression ([IO.File]::ReadAllText('%~f0'))"
echo.
pause
exit /b
#>

# Set EAG_ZIP_PATH to install from a local zip instead of the latest GitHub release.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$zipUrl = 'https://github.com/EarlClydeeee/pup-eval-automator/releases/latest/download/evaluation-auto-grader-chrome.zip'
$installDir = Join-Path $env:LOCALAPPDATA 'EvaluationAutoGrader'
$tempZip = Join-Path $env:TEMP 'evaluation-auto-grader-chrome.zip'

Write-Host ''
Write-Host 'Evaluation Auto-Grader installer' -ForegroundColor Cyan
Write-Host '--------------------------------'

try {
  if ($env:EAG_ZIP_PATH) {
    Write-Host "Using local package: $env:EAG_ZIP_PATH"
    Copy-Item -LiteralPath $env:EAG_ZIP_PATH -Destination $tempZip -Force
  } else {
    Write-Host 'Downloading latest version...'
    Invoke-WebRequest -Uri $zipUrl -OutFile $tempZip -UseBasicParsing
  }

  if (Test-Path -LiteralPath $installDir) {
    Remove-Item -LiteralPath $installDir -Recurse -Force
  }
  Expand-Archive -LiteralPath $tempZip -DestinationPath $installDir -Force
  Remove-Item -LiteralPath $tempZip -Force
} catch {
  Write-Host ''
  Write-Host "Install failed: $($_.Exception.Message)" -ForegroundColor Red
  Write-Host 'Check your internet connection and try again.'
  return
}

Set-Clipboard -Value $installDir
Write-Host "Installed to: $installDir" -ForegroundColor Green
Write-Host '(This folder path is now copied to your clipboard.)'

$browsers = @(
  @{ Name = 'Chrome'; Url = 'chrome://extensions'; Paths = @(
      "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
      "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
      "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") },
  @{ Name = 'Brave'; Url = 'brave://extensions'; Paths = @(
      "$env:ProgramFiles\BraveSoftware\Brave-Browser\Application\brave.exe",
      "${env:ProgramFiles(x86)}\BraveSoftware\Brave-Browser\Application\brave.exe",
      "$env:LOCALAPPDATA\BraveSoftware\Brave-Browser\Application\brave.exe") }
)

$found = $null
foreach ($b in $browsers) {
  $exe = $b.Paths | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
  if ($exe) { $found = $b; Start-Process -FilePath $exe -ArgumentList $b.Url; break }
}

Write-Host ''
if ($found) {
  Write-Host "Opened the $($found.Name) extensions page." -ForegroundColor Green
} else {
  Write-Host 'Chrome or Brave was not found. Open your browser and go to chrome://extensions' -ForegroundColor Yellow
}

Write-Host ''
Write-Host 'FIRST TIME - finish in 3 steps:' -ForegroundColor Cyan
Write-Host '  1. Turn on "Developer mode" (top-right of the extensions page).'
Write-Host '  2. Choose "Load unpacked".'
Write-Host '  3. Paste the path (Ctrl+V) into the folder box, then choose "Select Folder".'
Write-Host ''
Write-Host 'UPDATING - already installed?' -ForegroundColor Cyan
Write-Host '  Select the reload icon on the Evaluation Auto-Grader card. Done.'
Write-Host ''
Write-Host 'Do not delete or move the install folder, or the extension stops working.'
