# BOOMPUFF — uygulama ikonu + mağaza görselleri üretimi (v12.2.2)
# Kaynaklar store/_kaynak/ içinde (yalnızca yerelde): ikon-b.png, kapak-a.png, promo-*.png
# Çalıştır:  powershell -ExecutionPolicy Bypass -File tools\make-store-assets.ps1
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$K = Join-Path $root 'store\_kaynak'

function Load($n) { [System.Drawing.Bitmap]::FromFile((Join-Path $K $n)) }
function NewBmp($w, $h, $alpha = $true) {
  $f = if ($alpha) { [System.Drawing.Imaging.PixelFormat]::Format32bppArgb } else { [System.Drawing.Imaging.PixelFormat]::Format24bppRgb }
  New-Object System.Drawing.Bitmap $w, $h, $f
}
function Gfx($b) { $g = [System.Drawing.Graphics]::FromImage($b); $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'; $g.SmoothingMode = 'AntiAlias'; $g.CompositingQuality = 'HighQuality'; $g }
function Crop($src, $x, $y, $w, $h, $ow, $oh, $alpha = $true) {
  $o = NewBmp $ow $oh $alpha; $g = Gfx $o
  $g.DrawImage($src, (New-Object System.Drawing.Rectangle 0, 0, $ow, $oh), (New-Object System.Drawing.Rectangle $x, $y, $w, $h), 'Pixel'); $g.Dispose(); $o
}
function Resize($src, $s) { Crop $src 0 0 $src.Width $src.Height $s $s }
function Save($b, $path) { $d = Split-Path -Parent $path; if (-not (Test-Path $d)) { New-Item -ItemType Directory -Force $d | Out-Null }; $b.Save($path, [System.Drawing.Imaging.ImageFormat]::Png); Write-Host "  $path ($($b.Width)x$($b.Height))" }
function RoundPath($s, $r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath; $d = $r * 2
  $p.AddArc(0, 0, $d, $d, 180, 90); $p.AddArc($s - $d, 0, $d, $d, 270, 90); $p.AddArc($s - $d, $s - $d, $d, $d, 0, 90); $p.AddArc(0, $s - $d, $d, $d, 90, 90); $p.CloseFigure(); $p
}
function Masked($src, $s, $circle) {
  $o = NewBmp $s $s; $g = Gfx $o
  if ($circle) { $p = New-Object System.Drawing.Drawing2D.GraphicsPath; $p.AddEllipse(0, 0, $s, $s) } else { $p = RoundPath $s ([int]($s * 0.18)) }
  $sc = Resize $src $s
  $tb = New-Object System.Drawing.TextureBrush $sc; $g.FillPath($tb, $p); $tb.Dispose(); $sc.Dispose(); $g.Dispose(); $o
}
# Uyarlanabilir ikon katmanı (108dp): görünen orta 72dp alana resmin tamamı, kenar payı aynalanarak doldurulur
function Layer($src, $s) {
  $inner = [int][Math]::Round($s * 72 / 108); $off = [int][Math]::Round(($s - $inner) / 2)
  $sc = Resize $src $inner; $o = NewBmp $s $s; $g = Gfx $o
  $tiny = Resize $src 12; $g.DrawImage($tiny, -$off, -$off, $s + 2 * $off, $s + 2 * $off); $tiny.Dispose()   # bulanık renk dolgusu
  $g.DrawImage($sc, $off, $off, $inner, $inner); $sc.Dispose(); $g.Dispose(); $o
}

Write-Host 'İkon (kaynak: ikon-b, altın çerçevenin içi)'
$src = Load 'ikon-b.png'
$icon = Crop $src 375 375 1250 1250 1024 1024   # çerçeve köşeleri dışarıda kalır
$src.Dispose()
Save (Resize $icon 512) (Join-Path $root 'store\graphics\play-icon-512.png')
Save (Resize $icon 192) (Join-Path $root 'www\icons\icon-192.png')
Save (Resize $icon 512) (Join-Path $root 'www\icons\icon-512.png')
Save (Resize $icon 512) (Join-Path $root 'www\icons\icon-maskable-512.png')
Save $icon (Join-Path $root 'assets\icon-only.png')
Save (Layer $icon 1024) (Join-Path $root 'assets\icon-background.png')
Save (NewBmp 1024 1024) (Join-Path $root 'assets\icon-foreground.png')

$res = Join-Path $root 'android\app\src\main\res'
$dens = [ordered]@{ ldpi = 36; mdpi = 48; hdpi = 72; xhdpi = 96; xxhdpi = 144; xxxhdpi = 192 }
foreach ($d in $dens.Keys) {
  $s = $dens[$d]; $L = [int][Math]::Round($s * 108 / 48)   # katman 108dp, eski ikon 48dp
  Save (Masked $icon $s $false) "$res\mipmap-$d\ic_launcher.png"
  Save (Masked $icon $s $true) "$res\mipmap-$d\ic_launcher_round.png"
  Save (Layer $icon $L) "$res\mipmap-$d\ic_launcher_background.png"
  Save (NewBmp $L $L) "$res\mipmap-$d\ic_launcher_foreground.png"
}
$icon.Dispose()

Write-Host 'Öne çıkan görsel (kaynak: kapak-a)'
$src = Load 'kapak-a.png'
$fg = Crop $src 0 100 2000 977 1024 500 $false
Save $fg (Join-Path $root 'store\graphics\feature-graphic-1024x500.png'); $fg.Dispose(); $src.Dispose()

Write-Host 'Tanıtım ekran görüntüleri (alttaki "HEMEN ÜCRETSİZ OYNA" + mağaza rozetleri kırpılır)'
$src = Load 'promo-buzul.png'; $b = Crop $src 0 0 1125 1725 1125 1725 $false
Save $b (Join-Path $root 'store\screenshots\tanitim-01-buzul.png'); $b.Dispose(); $src.Dispose()
$src = Load 'promo-liman.png'; $b = Crop $src 0 0 1125 1725 1125 1725 $false
Save $b (Join-Path $root 'store\screenshots\tanitim-02-liman.png'); $b.Dispose(); $src.Dispose()
Write-Host 'Bitti.'
