# ==============================================================
#  СБОРКА САЙТА (запускается сама из publish_site.ps1)
#   1) штамп версии в шапке главной index.html, туда же рисунки из art.js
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
$idxPath = Join-Path $PSScriptRoot "index.html"
$idx = [System.IO.File]::ReadAllText($idxPath, $utf8)
$idx = [regex]::Replace($idx, '(?<=id="bstamp"[^>]*>)[^<]*', $stamp)
$art = [System.IO.File]::ReadAllText((Join-Path $PSScriptRoot "art.js"), $utf8).TrimEnd()
$a = $idx.IndexOf("/*ART*/"); $b = $idx.IndexOf("/*ART-END*/")
if ($a -lt 0 -or $b -lt $a) { throw "в index.html нет меток ART" }
$idx = $idx.Substring(0, $a) + "/*ART*/`n" + $art + "`n" + $idx.Substring($b)
[System.IO.File]::WriteAllText($idxPath, $idx, $utf8)
Write-Host "  штамп:  $stamp" -ForegroundColor DarkGray

# ---------- 2. версия кэша ----------
$swPath = Join-Path $PSScriptRoot "sw.js"
$sw = [System.IO.File]::ReadAllText($swPath, $utf8)
$sw = [regex]::Replace($sw, '(?<=const VERSION = ")[^"]*', $ver)
[System.IO.File]::WriteAllText($swPath, $sw, $utf8)
Write-Host "  кэш:    $ver" -ForegroundColor DarkGray
