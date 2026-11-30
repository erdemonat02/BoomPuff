# BOOMPUFF v12 — Android uygulamasında yerel "Google ile devam et" girişini açar.
# ÖNCE: Firebase konsolundan indirdiğiniz google-services.json dosyasını android\app\ klasörüne koyun (bkz. docs\HESAP-LIG-KURULUM.md).
# Kullanım (proje kökünde):  powershell -ExecutionPolicy Bypass -File tools\enable-google-android.ps1
# Not: google-services.json olmadan bu eklenti uygulamayı açılışta çökertebilir; bu yüzden betik dosyayı kontrol eder.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$gs = Join-Path $root 'android\app\google-services.json'
if (-not (Test-Path $gs)) { Write-Error "android\app\google-services.json bulunamadı. Önce Firebase konsolundan indirip buraya koyun."; exit 1 }
$j = Get-Content $gs -Raw | ConvertFrom-Json
$pkgs = @($j.client | ForEach-Object { $_.client_info.android_client_info.package_name })
if ($pkgs -notcontains 'com.boompuff.game') { Write-Warning "google-services.json içinde com.boompuff.game paketi yok (bulunan: $($pkgs -join ', ')). Uygulama kimliğini kontrol edin." }
. (Join-Path $root 'tools\env.ps1')
Push-Location $root
try {
  npm install @capacitor-firebase/authentication@8.6.0 --save --legacy-peer-deps --no-audit --no-fund
  $vg = Join-Path $root 'android\variables.gradle'; $t = Get-Content $vg -Raw
  if ($t -notmatch 'rgcfaIncludeGoogle') { $t = $t -replace '(ext\s*\{)', "`$1`n    rgcfaIncludeGoogle = true"; [IO.File]::WriteAllText($vg, $t, (New-Object Text.UTF8Encoding $false)) }
  npx cap sync android
  Write-Host "Tamam: Google girişi Android'e eklendi. Şimdi APK/AAB'yi yeniden derleyin (README). Firebase'e SHA-1 parmak izlerini eklemeyi unutmayın."
} finally { Pop-Location }
