# Hesaplar ve Lig — Firebase kurulumu (adım adım)

Kod hazır. Firebase ayarları boşken oyun eskisi gibi çalışır: giriş ekranında yalnızca **Misafir olarak oyna** etkindir, LİG ekranı "yakında" der. Aşağıdaki adımlardan sonra hesaplar ve lig açılır. Toplam süre ~30–40 dakika. Maliyet: Firebase'in ücretsiz **Spark** planı yeterli (50.000 aktif kullanıcıya kadar giriş ücretsiz; Firestore günde 50.000 okuma / 20.000 yazma).

> Uygulama kimliği şu an `com.boompuff.game`. Android adımları (5. bölüm) bu kimliğe bağlıdır. Kimliği değiştirecekseniz önce onu kesinleştirin.

## 1. Firebase projesi
1. https://console.firebase.google.com → **Proje ekle** → ad: `boompuff` (Google Analytics gerekmez).
2. Sol menü **Build › Authentication › Başlayın** → **Sign-in method**:
   - **E-posta/Şifre** → Etkinleştir → Kaydet.
   - **Google** → Etkinleştir → proje destek e-postasını seçin → Kaydet. Açılan pencerede **Web SDK yapılandırması › Web istemci kimliği**'ni kopyalayın (`…apps.googleusercontent.com`).
3. **Authentication › Settings › Yetkili alan adları** → **Alan adı ekle** → `boompuff.onrender.com` (sizin Render adresiniz).
4. **Build › Firestore Database › Veritabanı oluştur** → konum `eur3 (europe-west)` → **Üretim modunda başlat**.
   - **Kurallar** sekmesine projedeki `firestore.rules` dosyasının içeriğini yapıştırın → **Yayınla**. (İstemciler Firestore'a doğrudan erişemez; her şeyi sunucu yazar.)

## 2. Oyun tarafı (herkese açık ayarlar)
**Proje ayarları (⚙️) › Genel › Uygulamalarınız › Web (`</>`)** → takma ad `boompuff-web` → Kaydet. Gösterilen `firebaseConfig` içinden:

`www/firebase-config.js` dosyasını doldurun:
```js
window.BOOMPUFF_FIREBASE = {
  apiKey: 'AIza…',                       // firebaseConfig.apiKey
  authDomain: 'boompuff-xxxx.firebaseapp.com',
  projectId: 'boompuff-xxxx',
  googleWebClientId: '…apps.googleusercontent.com', // 1.2'deki web istemci kimliği
  emulator: ''                            // BOŞ kalmalı
};
```
Bu değerler gizli değildir (Firebase web yapılandırması herkese açık olacak şekilde tasarlanmıştır).

## 3. Sunucu tarafı (GİZLİ anahtar)
1. **Proje ayarları › Hizmet hesapları › Yeni özel anahtar oluştur** → bir `.json` dosyası iner.
2. **Bu dosyayı GitHub'a koymayın** (depo `*service-account*.json` adlarını zaten dışarıda bırakıyor ama en güvenlisi proje klasörünün dışında tutmak).
3. Render → `boompuff` servisi → **Environment** → **Add Environment Variable**:
   - Key: `FIREBASE_SA_JSON`
   - Value: JSON dosyasının **tüm içeriği** (Not Defteri ile açıp kopyalayın).
4. Kaydedin; Render yeniden başlatır. Kontrol: `https://boompuff.onrender.com/api/league` → `"ok":true` dönmeli (`not_configured` değil).

## 4. Yasal metinler
`www/gizlilik.html`, `www/hizmet-sartlari.html`, `www/hesap-sil.html` içindeki **[GELİŞTİRİCİ ADI]** ve **[İLETİŞİM E-POSTASI]** yerlerini doldurun. Yayından sonra adresler:
- Gizlilik: `https://boompuff.onrender.com/gizlilik.html` → Play Console'a ve Google OAuth onay ekranına girilecek.
- Hesap silme: `https://boompuff.onrender.com/hesap-sil.html` → Play Console › Veri güvenliği › "Veri silme" bağlantısı.

Google girişi için **Google Cloud Console › APIs & Services › OAuth consent screen**: uygulama adı (BOOMPUFF), destek e-postası, gizlilik politikası adresi. Yayın durumunu **In production** yapın (Testing'de yalnızca eklenen test kullanıcıları girebilir).

## 5. Android'de "Google ile devam et"
Android'de e-posta ile hesap bu adımlar olmadan da çalışır. Google düğmesi için:
1. **Proje ayarları › Uygulamalarınız › Android** → paket adı `com.boompuff.game` → **SHA-1 parmak izlerini** ekleyin:
   - Debug (telefonda test APK'sı):
     ```
     . .\tools\env.ps1; keytool -list -v -keystore "$env:USERPROFILE\.android\debug.keystore" -alias androiddebugkey -storepass android
     ```
   - Yükleme anahtarı (`upload.jks`, oluşturduysanız): `keytool -list -v -keystore <yol>\upload.jks -alias boompuff`
   - Play'e ilk yüklemeden sonra: Play Console › Kurulum › **Uygulama imzalama** › "Uygulama imzalama anahtarı sertifikası" SHA-1 → bunu da ekleyin (mağazadan inen sürüm bununla imzalanır).
2. **google-services.json**'u indirip `android\app\` içine koyun.
3. Proje kökünde:
   ```
   powershell -ExecutionPolicy Bypass -File tools\enable-google-android.ps1
   ```
4. APK/AAB'yi yeniden derleyin (README'deki B: sürücüsü yöntemiyle).

> Uyarı: `google-services.json` olmadan bu eklentiyi eklemek uygulamayı açılışta çökertebilir; betik bu yüzden dosyayı kontrol eder.

## 6. Lig kuralları (özet)
- Yalnızca **online** maçlar, yalnızca **giriş yapmış** ve **"Sıralamada görün" açık** oyuncular.
- Bir maçın sayılması için odada **en az 2 farklı giriş yapmış hesap** olmalı ve maç **en az 45 sn** sürmeli. Bir hesap 60 sn'de en fazla 1 maç kazanır.
- **Genel puan:** galibiyet +30, mağlubiyet +5, seri bonusu (2. galibiyetten itibaren +5, en fazla +25), verilen hasar/10 (en fazla +30). Maç başına hasar en fazla 2000 sayılır.
- Sekmeler: **Genel**, **Hasar** (ay içi toplam), **Galibiyet Serisi** (ayın en uzun serisi). İlk 50 gösterilir; dışındaysan `⋮` ve kendi sıran.
- **Aylık ödül (Genel):** 1. → 💎300 + 🪙5000 · 2–3. → 💎200 + 🪙3000 · 4–10. → 💎100 + 🪙1500 · 11–20. → 💎50 + 🪙800. Ay değişince ilk lig isteğinde önceki ay kapanır; oyuncu oyuna girince "ÖDÜLÜ AL" penceresi çıkar. Miktarlar `server/league.js` → `TIERS`.
- Bilinen sınır: maç fiziğini oda sahibinin cihazı çalıştırdığı için, oyunu değiştiren bir oda sahibi sonuçları etkileyebilir. Sınırlar (2 hesap, süre, hasar tavanı, hız sınırı) bunu zorlaştırır ama tamamen engellemez.

## 7. Geçici misafir düğmesi
`www/firebase-config.js` → `window.BOOMPUFF_GUEST = false;` yapınca giriş ekranındaki **Misafir olarak oyna** kalkar (hesap zorunlu olur).

## 8. Play Console — Veri güvenliği formu (güncellenmiş)
Hesap sistemiyle birlikte "veri toplanmıyor" yanıtı artık **geçersiz**:
- **Kişisel bilgiler › E-posta adresi**: Toplanıyor · Amaç: Hesap yönetimi · Zorunlu değil (misafir oynanabilir).
- **Kişisel bilgiler › Ad** (Google adı / oyuncu adı): Toplanıyor · Hesap yönetimi, Uygulama işlevselliği.
- **Kişisel bilgiler › Kullanıcı kimlikleri**: Toplanıyor · Hesap yönetimi.
- **Uygulama etkinliği › Diğer kullanıcı tarafından oluşturulan içerik** (sohbet) ve **Uygulama içi işlemler** (lig istatistikleri): Toplanıyor · Uygulama işlevselliği.
- **Satın alma geçmişi** (IAP açılırsa): Toplanıyor · Uygulama işlevselliği.
- Aktarımda şifreleniyor: **Evet** · Kullanıcı silme isteyebilir: **Evet** (uygulama içi + `hesap-sil.html`). Veriler üçüncü taraflarla **paylaşılmıyor** (Firebase/Render hizmet sağlayıcıdır).

## 9. Yerel test (geliştirici)
Firebase emülatörü (gerçek proje gerekmez): `firebase emulators:start --only auth,firestore --project demo-boompuff` (auth 9099, firestore 8085), sunucu `.claude/launch.json` → **boompuff-emu** (port 8788). Tarayıcıda yalnızca localhost'ta: `localStorage.bp_fb_test = '{"emulator":"127.0.0.1:9099","projectId":"demo-boompuff","apiKey":"demo"}'`.
