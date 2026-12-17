param([Parameter(Mandatory=$true)][ValidateSet('Install','Check','Remove')][string]$Mode)
$ErrorActionPreference = 'Stop'
$state = Join-Path $env:LOCALAPPDATA 'DoomsdaySpoilerKalkani'
$user = [Security.Principal.WindowsIdentity]::GetCurrent()
$taskName = 'DoomsdaySpoilerKalkani-' + $user.User.Value
$scriptFile = Join-Path $state 'Otomatik.ps1'
$config = Join-Path $state 'folder.txt'
$log = Join-Path $state 'update.log'
$repo = 'victorMuratDOoom/spoiler-kalkani'
$files = @('content.js','ikon128.png','ikon16.png','ikon48.png','inspect.js','local.html','local.js','model.js','popup.html','popup.js','worker.js','manifest.json')

function Read-KalkanManifest($path) {
  $data = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $path 'manifest.json') | ConvertFrom-Json
  if ($data.name -notlike 'Doomsday Spoiler Kalkan*' -or $data.manifest_version -ne 3 -or
      $data.action.default_popup -ne 'popup.html' -or $data.version -notmatch '^\d+(\.\d+){1,3}$') {
    throw 'Doomsday Spoiler Kalkani klasoru bulunamadi.'
  }
  return $data
}
function Write-KalkanStatus($message) {
  Write-Host $message
  Set-Content -LiteralPath $log -Encoding UTF8 -Value "$(Get-Date -Format s) $message"
}
function Get-KalkanBlob($path) {
  $bytes = [IO.File]::ReadAllBytes($path)
  $prefix = [Text.Encoding]::ASCII.GetBytes("blob $($bytes.Length)" + [char]0)
  $hash = [Security.Cryptography.SHA1]::Create()
  try { return [BitConverter]::ToString($hash.ComputeHash([byte[]]($prefix + $bytes))).Replace('-','').ToLowerInvariant() }
  finally { $hash.Dispose() }
}
function Update-Kalkan($root) {
  $old = Read-KalkanManifest $root
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $api = "https://api.github.com/repos/$repo"
  $head = Invoke-RestMethod -Uri "$api/commits/main" -TimeoutSec 25
  $sha = $head.sha
  if ($sha -notmatch '^[0-9a-f]{40}$') { throw 'GitHub kaydi okunamadi.' }
  $tree = (Invoke-RestMethod -Uri "$api/git/trees/$($head.commit.tree.sha)" -TimeoutSec 25).tree
  $expected = @{}
  foreach ($entry in $tree) {
    if ($entry.type -eq 'blob' -and $entry.mode -eq '100644') { $expected[$entry.path] = $entry.sha }
  }
  $temp = Join-Path $state ([guid]::NewGuid().ToString())
  $null = New-Item -ItemType Directory -Path $temp
  try {
    foreach ($name in (@('manifest.json') + ($files | Where-Object { $_ -ne 'manifest.json' }))) {
      if (!$expected[$name]) { throw "Eksik dosya: $name" }
      $dest = Join-Path $temp $name
      Invoke-WebRequest -UseBasicParsing -Uri "https://raw.githubusercontent.com/$repo/$sha/$name" -OutFile $dest -TimeoutSec 25
      if ((Get-KalkanBlob $dest) -ne $expected[$name]) { throw "Dosya dogrulanamadi: $name" }
      if ($name -eq 'manifest.json') {
        $new = Read-KalkanManifest $temp
        if ([version]$new.version -le [version]$old.version) { Write-KalkanStatus "Guncel: $($old.version)"; return }
        $before = $old | Select-Object -ExcludeProperty version,description -Property * | ConvertTo-Json -Depth 30 -Compress
        $after = $new | Select-Object -ExcludeProperty version,description -Property * | ConvertTo-Json -Depth 30 -Compress
        if ($before -cne $after) { throw 'Manifest veya izinler degisti. Elle inceleyin.' }
        foreach ($item in $tree) {
          if ($item.path -notin $files -and $item.path -match '\.(js|html|css|wasm|json)$') { throw 'Yeni bilesen var. Elle inceleyin.' }
        }
      }
    }
    $backup = Join-Path $state ('backup-' + $old.version + '-' + [guid]::NewGuid().ToString('N'))
    $null = New-Item -ItemType Directory -Path $backup
    foreach ($name in $files) {
      $path = Join-Path $root $name
      if ((Get-Item -LiteralPath $path).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Baglanti dosyasi desteklenmiyor.' }
      Copy-Item -LiteralPath $path -Destination $backup
    }
    try {
      # Commit the manifest last so interrupted updates can be retried.
      foreach ($name in $files) {
        Copy-Item -LiteralPath (Join-Path $temp $name) -Destination $root -Force
        if ((Get-KalkanBlob (Join-Path $root $name)) -ne $expected[$name]) { throw "Kopya hatasi: $name" }
      }
    } catch {
      foreach ($name in $files) { Copy-Item -LiteralPath (Join-Path $backup $name) -Destination $root -Force -ErrorAction Continue }
      throw "Kopyalama basarisiz. Geri yukleme denendi. Yedek: $backup"
    }
    Write-KalkanStatus "Dosyalar guncellendi: $($new.version). Chrome'u tamamen kapatip acin."
  } finally { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}

if ($Mode -eq 'Remove') {
  if (Get-ScheduledTask -TaskName $taskName -TaskPath '\' -ErrorAction SilentlyContinue) {
    Stop-ScheduledTask -TaskName $taskName -TaskPath '\' -ErrorAction SilentlyContinue
    Unregister-ScheduledTask -TaskName $taskName -TaskPath '\' -Confirm:$false
  }
  Remove-Item -LiteralPath $config,$scriptFile -Force -ErrorAction SilentlyContinue
  Write-Host 'Otomatik kontrol kaldirildi. Uzanti ve yedekler korundu.'
  return
}
if ($Mode -eq 'Install') {
  Add-Type -AssemblyName System.Windows.Forms
  $dialog = New-Object System.Windows.Forms.FolderBrowserDialog
  $dialog.Description = 'Chrome tarafindan kullanilan mevcut uzanti klasorunu secin (manifest.json burada olmali).'
  $dialog.ShowNewFolderButton = $false
  if ($dialog.ShowDialog() -ne [Windows.Forms.DialogResult]::OK) { return }
  $root = $dialog.SelectedPath
  $null = Read-KalkanManifest $root
  foreach ($name in $files) {
    if (!(Test-Path -LiteralPath (Join-Path $root $name) -PathType Leaf)) { throw "Eksik: $name" }
  }
  Write-Host "Hedef: $root"
  Write-Host "Her 6 saatte GitHub $repo kontrol edilir. Yeni kod yerel degisikliklerin uzerine yazilir."
  if ((Read-Host 'Kurmak icin E ve Enter') -ne 'E') { return }
  $null = New-Item -ItemType Directory -Path $state -Force
  Copy-Item -LiteralPath $PSCommandPath -Destination $scriptFile -Force
  Set-Content -LiteralPath $config -Value $root -Encoding UTF8
  $arguments = '-NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy RemoteSigned -File "' + $scriptFile + '" Check'
  $action = New-ScheduledTaskAction -Execute (Join-Path $PSHOME 'powershell.exe') -Argument $arguments
  $trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddHours(6) -RepetitionInterval (New-TimeSpan -Hours 6)
  $principal = New-ScheduledTaskPrincipal -UserId $user.Name -LogonType Interactive -RunLevel Limited
  $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 10) -MultipleInstances IgnoreNew
  $null = Register-ScheduledTask -TaskName $taskName -TaskPath '\' -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Force
  Write-Host 'Gorev kuruldu. Ilk kontrol basliyor.'
}
try {
  $root = (Get-Content -LiteralPath $config -Raw -Encoding UTF8).Trim()
  Update-Kalkan $root
} catch {
  Write-KalkanStatus ("Hata: " + $_.Exception.Message)
  exit 1
}
