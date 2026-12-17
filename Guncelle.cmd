@echo off
setlocal
cd /d "%~dp0" || exit /b 1
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $body=Get-Content -LiteralPath '.\Guncelle.cmd' | Select-Object -Skip 6; & ([scriptblock]::Create(($body -join [Environment]::NewLine)))"
pause
exit /b
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$root = (Get-Location).Path
$old = Get-Content -Raw -Encoding UTF8 -LiteralPath './manifest.json' | ConvertFrom-Json
if ($old.action.default_popup -ne 'popup.html' -or $old.name -notlike 'Doomsday Spoiler Kalkan*') { throw 'Yanlis klasor.' }
$repo = 'victorMuratDOoom/spoiler-kalkani'
$head = Invoke-RestMethod -Uri "https://api.github.com/repos/$repo/commits/main" -TimeoutSec 30
$sha = $head.sha
if ($sha -notmatch '^[0-9a-f]{40}$') { throw 'GitHub surumu okunamadi.' }
$tmp = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$null = New-Item -ItemType Directory -Path $tmp
try {
  $zip = Join-Path $tmp 'main.zip'
  Invoke-WebRequest -UseBasicParsing -Uri "https://codeload.github.com/$repo/zip/$sha" -OutFile $zip -TimeoutSec 60
  Expand-Archive -LiteralPath $zip -DestinationPath $tmp
  $src = Join-Path $tmp "spoiler-kalkani-$sha"
  $new = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $src 'manifest.json') | ConvertFrom-Json
  if ($new.name -ne $old.name -or $new.manifest_version -ne 3) { throw 'Paket dogrulanamadi.' }
  if ([version]$new.version -le [version]$old.version) { Write-Host "Klasor zaten guncel: $($old.version). Chrome'da yeniden yukleyin."; return }
  $files = @('README.md','content.js','ikon128.png','ikon16.png','ikon48.png','inspect.js','local.html','local.js','model.js','popup.html','popup.js','worker.js','manifest.json')
  $extra = Get-ChildItem -LiteralPath $src -Force | Where-Object { $_.Name -notin ($files + @('Guncelle.cmd','Otomatik.ps1','Otomatik-Kur.cmd','Otomatik-Kaldir.cmd')) }
  if ($extra) { throw 'Paket yapisi degisti. ZIP ile elle guncelleyin.' }
  $backup = Join-Path $tmp 'backup'
  $null = New-Item -ItemType Directory -Path $backup
  foreach ($name in $files) {
    if (!(Test-Path -LiteralPath (Join-Path $src $name) -PathType Leaf)) { throw "Eksik dosya: $name" }
    Copy-Item -LiteralPath (Join-Path $root $name) -Destination $backup
  }
  Write-Host "GitHub $repo : $($old.version) -> $($new.version)"
  if ((Read-Host 'Guncellemek icin E yazip Enter tusuna basin') -ne 'E') { return }
  try {
    foreach ($name in $files) { Copy-Item -LiteralPath (Join-Path $src $name) -Destination $root -Force }
  } catch {
    $keep = $true
    foreach ($name in $files) { Copy-Item -LiteralPath (Join-Path $backup $name) -Destination $root -Force -ErrorAction Continue }
    throw "Guncelleme basarisiz. Yedek: $backup"
  }
  Write-Host "Dosyalar guncellendi. Uzanti menusunden Yeniden yukle'ye basin ve sekmeleri yenileyin."
} finally {
  if (!$keep) { Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue }
}
