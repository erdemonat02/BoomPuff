# BOOMPUFF v12.2 — mağaza/profil görselleri: www/assets/shop/_kaynak/cut.html (Gemini fuşya paketlerinden şeffaf kesim) → PNG
#  www/assets/shop/fr_<çerçeve>.png  300×340 (avatar yuvası: sol 25%, üst 27.94%, 150×150 px)
#  www/assets/shop/ic_<ikon>.png     150×150
# Sunucu çalışırken (http://localhost:8787):  powershell -ExecutionPolicy Bypass -File tools\make-shop-assets.ps1
param([string]$Base = 'http://localhost:8787')
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$browser = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$sheet = Join-Path $env:TEMP 'bp-shop-sheet.png'; $tmp = Join-Path $env:TEMP ("bp-shop-" + [guid]::NewGuid())
if (Test-Path -LiteralPath $sheet) { Remove-Item -LiteralPath (Resolve-Path -LiteralPath $sheet).ProviderPath }
& $browser --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 "--user-data-dir=$tmp" --window-size=1600,700 --virtual-time-budget=10000 "--screenshot=$sheet" "$Base/assets/shop/_kaynak/cut.html" 2>$null | Out-Null
$img = [Drawing.Image]::FromFile($sheet)
$out = "$root\www\assets\shop"; New-Item -ItemType Directory -Force $out | Out-Null
function Save-Crop($x, $y, $w, $h, $path) {
  $bmp = New-Object Drawing.Bitmap $w, $h, ([Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [Drawing.Graphics]::FromImage($bmp); $g.CompositingMode = 'SourceCopy'
  $g.DrawImage($img, (New-Object Drawing.Rectangle 0, 0, $w, $h), (New-Object Drawing.Rectangle $x, $y, $w, $h), [Drawing.GraphicsUnit]::Pixel)
  $g.Dispose(); $bmp.Save($path, [Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose() }
$fr = 'gold', 'tropic', 'fire', 'ice', 'royal'
for ($i = 0; $i -lt 5; $i++) { Save-Crop ($i * 320) 0 300 340 "$out\fr_$($fr[$i]).png" }
$ic = 'target', 'bolt', 'coin', 'dress', 'gem', 'gembag', 'gemchest', 'goldbag', 'goldchest', 'snow'
for ($i = 0; $i -lt 10; $i++) { Save-Crop ($i * 160) 360 160 160 "$out\ic_$($ic[$i]).png" }
$img.Dispose()
Get-ChildItem $out -Filter *.png | Measure-Object -Property Length -Sum | % { "mağaza görselleri: $($_.Count) dosya, $([Math]::Round($_.Sum/1KB)) KB" }
