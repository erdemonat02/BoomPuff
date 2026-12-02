# BOOMPUFF — Devam notu (yeni sohbet için)

**Durum (02.12.2026):** sürüm **12.2.6** — tanıtım sayfası `www/hakkinda.html` + güçlendirilmiş gizlilik politikası (Google OAuth marka doğrulaması için). Kullanıcıda: OAuth ana sayfa URL'sini hakkinda.html yapmak, Search Console HTML dosyası doğrulaması, Render uykusu (UptimeRobot önerildi), 24 saat sonra yeniden doğrulama. erdemonat01 Firebase projesine Owner eklendi (proje başka bir kişisel Gmail'de açılmıştı).
**Önceki:** sürüm **12.2.5** — Firebase (`boompuff-1db23`) istemci ayarları girildi; kalan Firebase adımları ve Play kimlik onayı bekleniyor (CHANGELOG-v11 → 12.2.5). Kullanıcı ilk sürümden itibaren uygulama içi satın alma istiyor ve Play'de satıcı (tacir) beyan etti → sıradaki büyük iş: bakiyeyi hesaba (Firestore) taşıma + Play Billing (kullanıcı onayı bekleniyor).
**Önceki:** sürüm **12.2.4** — Google Play hazırlığı. Rehber: `docs/PLAY-YAYIN-REHBERI.md`; formlar: `store/play-console-formlar.md`; mağaza metni + görüntüler: `store/play-store-listing.md`, `store/screenshots/play-0*.png`. Kullanıcı kararları: uygulama kimliği `com.boompuff.game` (açıklandı, onay bekliyor), Firebase kurulacak (B seçeneği), hedef kitle 13+, kendi Play hesabını açması önerildi (arkadaşının hesabı yerine), gerçek para sekmeleri IAP açılana kadar gizli. Sıradaki: kullanıcı upload.jks + `android/keystore.properties` → imzalı AAB; Firebase değerleri → `firebase-config.js` + `google-services.json` → `tools/enable-google-android.ps1`. Öne çıkan grafik oyun içi karakterlerle yenilendi (timsah kaldırıldı); Gemini tanıtım görselleri Play'e yüklenmeyecek.
**Önceki:** sürüm **12.2.3**: güvenlik incelemesi; bozuk adresle sunucu çökmesi düzeltildi, `LICENSE` + telif notları eklendi. Kullanıcıda: GitHub deposunun Public/Private durumu, TÜRKPATENT marka başvurusu. Açık riskler (lig sonucu oda sahibinden, IP başına bağlantı sınırı yok) CHANGELOG-v11 → 12.2.3.
**Önceki:** sürüm **12.2.2**: yeni uygulama ikonu (MVP taçlı Maymun) ve mağaza görselleri (`store/graphics`, `store/screenshots/tanitim-*`, üretim: `tools/make-store-assets.ps1`). Gemini görselleri 20 (Gardırop) ve 21 (Arkadaşlarınla Savaş), oyunda olmayan özellikler gösterdiği için mağazaya konmadı.
**Önceki:** sürüm **12.2.1** (davet butonu yazısı, eğitim metni, sekme kaydırma) · 12.2.0 — arkadaş sistemi (arkadaş kodu, çevrimiçi/lobide/oyunda/çevrimdışı, davet; sunucuda `fstat/flook/fadd/finv`), yeni Arkadaşlarınla Oyna, yeni Mağaza, görsel profil çerçeveleri (`assets/shop/`, üretim: `tools/make-shop-assets.ps1`). Ayrıntı CHANGELOG-v11 → 12.2.0. Sunucu değiştiği için push sonrası Render kurulumu gerekli.
**Önceki:** sürüm **12.1.2** (gardırop kart taşması + profil (+) mağaza düzeltmesi; 12.1.1: Nasıl Oynanır konu menüsü, yeni OYUNA KATIL, gardırop düzeltmeleri, yüksek kostüm fiyatları). Öncesi **12.1.0** — telefon testi notları: yeni gardırop / maç sonu / ilk karakter / seviye atlama ekranları, günlük şans çarkı, video galeriye (yerel eklenti `BpMediaPlugin`), Türkçe harf yazı tipi düzeltmesi. Ayrıntı CHANGELOG-v11 → 12.1.0. Kullanıcı APK'yı iş telefonuna (Samsung) kuruyor; olmazsa babasının Android telefonu.
**Önceki (30.11.2026):** sürüm **12.0.0** — hesaplar (Firebase Auth) + aylık LİG. Kurulum kullanıcıda: `docs/HESAP-LIG-KURULUM.md` (Firebase projesi, `www/firebase-config.js`, Render `FIREBASE_SA_JSON`, Android için `google-services.json` + `tools/enable-google-android.ps1`). Ayar yokken oyun misafir modunda çalışır. "Misafir olarak oyna" geçici (`BOOMPUFF_GUEST`). Apple girişi iOS'ta eklenecek.
**Önceki:** sürüm **11.10.0**. Ayrıntılar CHANGELOG-v11'de (11.3–11.10). 11.10: ikmal sandığı, kafa atma, harita olayları, günün haritası ×2, en iyi atış videosu. Uygulama kimliği (`com.boompuff.game`) kesinleşmedi — ilk Play yüklemesinden önce kullanıcıya tekrar sorulacak. Yükleme anahtarı (upload.jks) henüz oluşturulmadı; kullanıcı kendisi oluşturacak. 11.9: takılı yön hatası, sıvı uyarısı, mini kompas, kolay ◀ ▶ ZIPLA kontrolü, şimşek/portal kamerası, tek sonuç ekranı (MVP tacı), tünel zıplaması. Android imza ayarı `android/keystore.properties` üzerinden (build.gradle).
- Yayın akışı: `boompuff-v10` → `C:\Users\erdem.onat\Desktop\BoomPuff` deposuna kopyala → commit → kullanıcı GitHub Desktop'tan push eder → Render kurar. Her sürümde `server/package.json` sürümü artırılıyor, böylece Render kurulumu kesin tetikleniyor.
- Gemini ham görselleri `www/assets/*/_kaynak/` içinde, yalnızca yerelde.
- 11.4.0: resimli ana menü (Gemini arka planları, karakter taş kaidede, sağda geniş butonlar, taş yuvarlak butonlar).
- 11.3.0: Görevler/Başarımlar ve Profil Tropik tasarım, ÖDÜLÜ AL akışı, sis görüş dairesi, silah kartı düzeltmesi.
- Ayrıntılar CHANGELOG-v11'de.
- 11.3.0 yerel depoda commit edildi (75c6090); gönderim (push) kullanıcıda. v10.1–10.6 "Kapsamlı Oyun Geliştirme" + v11 "Yeni Ana Menü / Karakter / Mağaza / Sohbet / 200 HP / Skorbord" tamamlandı.

| Grup | Sürüm | İçerik | Ayrıntı |
|---|---|---|---|
| 1–6 | 10.1–10.6 | Sunucu adresi, joystick, portallar, Ölüm Maçı, Takım Savaşı, i18n … | docs/CHANGELOG-v10.1 … v10.6 |
| v11 | 11.0 | Tropik Macera ana menü, 4 yeni karakter (Baykuş/Yılan/Boğa/Ejderha), 30 seviye açılma, elmas + mağaza, Google Play doğrulama altyapısı, bekleme odası + maç içi sohbet ve küfür filtresi, joystick sağ/sol, 200 HP + Ayı 240, yeni skorbord ve gerçek maç istatistikleri | docs/CHANGELOG-v11.md |

**Yapılmayanlar / bekleyenler**
- GitHub'a gönderim kullanıcıda. Yeni dosyalar: `www/chat-filter.js`, `server/catalog.js`, `server/iap.js`, `docs/CHANGELOG-v11.md` (+ v10.6'dan `www/i18n.js`).
- Gerçek ödeme: Google Play kimlik bilgileri, ürünler, `cordova-plugin-purchase`, kalıcı ödeme kaydı (bkz. CHANGELOG-v11 "Bekleyen dış yapılandırma").
- Hesap/veritabanı yok: altın/elmas/envanter cihazda (istemci değiştirebilir). Sunucu doğrulamalı ekonomi için hesap + veritabanı gerekiyor (kullanıcı "şimdilik cihazda" dedi).
- Android APK/AAB yeniden üretilmedi. Gerçek telefon kontrolleri (joystick sağ hissi, sohbet klavyesi, 4+ kişilik takım skorbordu).

**Mimari özet:** tek dosya oyun `www/index.html` (+ `i18n.js`, `chat-filter.js`), oda sunucusu `server/server.js` (Node + ws, Render) + `/api/catalog`, `/api/iap/verify`. Online maçta fiziği oda sahibi hesaplar; yeni güçler (zehir, itme, rüzgâr, yarıçap) ve istatistikler de oda sahibinde; istatistikler `ev:{k:'over',st}` ile istemcilere gider. Sohbet sunucuda filtrelenip odaya yayılır.

**Yerel test:** Node `C:\Users\erdem.onat\bp-toolchain\node\node-v22.23.5-win-x64\node.exe` (PATH'te yok). `.claude/launch.json` → "boompuff" (http://localhost:8787).

**Çalışma kuralları:** çalışan online sistemi bozma; yalnızca hedefli test; ağır kütüphane yok; mobil öncelikli; yeni tasarım fikirleri için önce onay; her iş sonunda Türkçe rapor.
