# ==============================================================
#  СБОРКА САЙТА (запускается сама из publish_site.ps1)
#   1) штамп версии в шапке лаборатории lab\index.html
#   2) VERSION в sw.js  -> кэш инвалидируется сам
#  Карточка соцсетей og.png готовая, при сборке не меняется
#  Ноль внешних зависимостей: только .NET, который уже есть в Windows.
# ==============================================================
$ErrorActionPreference = "Stop"
if (-not $PSScriptRoot) { Write-Host "Запустите файл, а не вставляйте текст." -ForegroundColor Yellow; exit 1 }
Set-Location $PSScriptRoot

$now   = Get-Date
$stamp = "v" + $now.ToString("dd.MM HH:mm") + " МСК"
$ver   = $now.ToString("dd.MM-HHmm")
$utf8  = New-Object System.Text.UTF8Encoding($false)

# ---------- 1. штамп в шапке ----------
$idxPath = Join-Path $PSScriptRoot "lab\index.html"
$idx = [System.IO.File]::ReadAllText($idxPath, $utf8)
$idx = [regex]::Replace($idx, '(?<=id="bstamp"[^>]*>)[^<]*', $stamp)
[System.IO.File]::WriteAllText($idxPath, $idx, $utf8)
Write-Host "  штамп:  $stamp" -ForegroundColor DarkGray

# ---------- 2. версия кэша ----------
$swPath = Join-Path $PSScriptRoot "sw.js"
$sw = [System.IO.File]::ReadAllText($swPath, $utf8)
$sw = [regex]::Replace($sw, '(?<=const VERSION = ")[^"]*', $ver)
[System.IO.File]::WriteAllText($swPath, $sw, $utf8)
Write-Host "  кэш:    $ver" -ForegroundColor DarkGray
