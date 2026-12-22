# BOOMPUFF — Google Play'e ilk yayın rehberi (01.12.2026)

Sıra önemli: **1 → 2 → 3 → 4**. Firebase'in Android ayarı, 1. adımda oluşturulan anahtarın parmak izini istiyor.

---

## 1. Yükleme anahtarı (upload.jks): sizin yapacağınız işlem

Bu anahtar, Play'e yüklenen her sürümün sizden geldiğini kanıtlar.
- **Kaybederseniz** Google'dan anahtar sıfırlama istemeniz gerekir (birkaç gün sürer).
- **Başkasının eline geçerse** sizin adınıza sürüm yükleyebilir.
- Şifreyi Claude'a ya da başka birine **yazmayın**. Yalnızca aşağıdaki komut sorduğunda kendiniz girin.

### 1.1 Anahtarı oluşturun
Windows'ta **PowerShell**'i açın (Başlat → "PowerShell") ve sırayla çalıştırın:

(Bu bilgisayarda betik çalıştırma kapalı olduğu için `keytool` tam yoluyla çağrılıyor.)
```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\BoomPuff-anahtar"
```
```powershell
& "$env:USERPROFILE\bp-toolchain\jdk\jdk-21.0.13+9\bin\keytool.exe" -genkeypair -v -keystore "$env:USERPROFILE\BoomPuff-anahtar\upload.jks" -alias boompuff -keyalg RSA -keysize 2048 -validity 10000
```

Komut şunları soracak:
| Soru | Ne yazmalı |
|---|---|
| Enter keystore password | **Güçlü bir şifre** (en az 12 karakter). Yazarken ekranda görünmez, bu normal. |
| Re-enter new password | Aynı şifre |
| What is your first and last name? | Muhammed Erdem Onat |
| Organizational unit / Organization | BoomPuff (ya da boş bırakıp Enter) |
| City / State / Country code | İliniz / İliniz / **TR** |
| Is CN=… correct? | **yes** |

Sonunda `[Storing …upload.jks]` yazar. Dosya `C:\Users\erdem.onat\BoomPuff-anahtar\upload.jks` konumundadır.

### 1.2 Yedekleyin (zorunlu)
- `upload.jks` dosyasını **en az iki yere** kopyalayın: ör. bir USB bellek ve Google Drive'da kişisel klasör.
- Şifreyi bir **şifre yöneticisine** ya da kâğıda yazıp güvenli bir yere koyun.
- Dosyayı **proje klasörüne ve GitHub'a koymayın**.

### 1.3 Derlemenin anahtarı bulması için
Not Defteri ile `boompuff-v10\android\keystore.properties` adlı bir dosya oluşturun. Bu dosya `.gitignore`'da, GitHub'a gitmez. İçeriği:
```
storeFile=C:/Users/erdem.onat/BoomPuff-anahtar/upload.jks
storePassword=BURAYA_SIFRENIZ
keyAlias=boompuff
keyPassword=BURAYA_SIFRENIZ
```
(İki şifre aynıdır. Yolda ters eğik çizgi değil **düz eğik çizgi** kullanın.)

Bunu yaptıktan sonra Claude'a "anahtar hazır" demeniz yeterli: imzalı AAB'yi Claude üretir, şifreyi görmesi gerekmez.

### 1.4 SHA-1 parmak izi (Firebase için)
```powershell
& "$env:USERPROFILE\bp-toolchain\jdk\jdk-21.0.13+9\bin\keytool.exe" -list -v -keystore "$env:USERPROFILE\BoomPuff-anahtar\upload.jks" -alias boompuff
```
Şifreyi sorar. Çıktıdaki `SHA1: AB:CD:…` satırını kopyalayın. Bu gizli değildir; 2. adımda Firebase'e yapıştıracaksınız.

---

## 2. Firebase kurulumu (hesaplar + lig)
Ayrıntılı adımlar: **`docs/HESAP-LIG-KURULUM.md`** (yaklaşık 30–40 dk). Kısa sıra:
1. Firebase projesi → Authentication (E-posta/Şifre + Google) → yetkili alan adı `boompuff.onrender.com` → Firestore + kurallar.
2. Web uygulaması ekle → çıkan `apiKey / authDomain / projectId` ve Google **Web istemci kimliği** değerlerini Claude'a verin. Bunlar gizli değildir; Claude `www/firebase-config.js`'e yazar.
3. Hizmet hesabı anahtarı (.json) → **Render › Environment › `FIREBASE_SA_JSON`**. Bu **gizlidir**: Claude'a vermeyin, doğrudan Render'a siz yapıştırın.
4. Android uygulaması ekle: paket adı `com.boompuff.game`, SHA-1 = 1.4'teki değer → `google-services.json`'u indirip `boompuff-v10\android\app\` içine koyun. Claude `tools/enable-google-android.ps1`'i çalıştırır.
5. Google Cloud Console › OAuth onay ekranı: uygulama adı BOOMPUFF, e-posta boompuffgame@gmail.com, gizlilik adresi → **In production**.
6. Play'e ilk yüklemeden sonra: Play Console › Uygulama imzalama › "Uygulama imzalama anahtarı" SHA-1'ini de Firebase Android uygulamasına ekleyin. Bu yapılmazsa **mağazadan inen sürümde Google ile giriş çalışmaz**.

---

## 3. Play Console hesabı

**Öneri: kendi hesabınızı açın** (tek seferlik 25 $).
- Uygulama, para ve vergi, hesap sahibinin ödeme profiline bağlanır. Arkadaşınızın hesabında yayınlarsanız uygulama hukuken onun hesabındadır ve ödemeler ona gider. Mağazada geliştirici olarak onun adı görünür. Sonradan taşımak mümkün ama zahmetli.
- Kişisel hesap açarken **kimlik doğrulaması** gerekir (nüfus cüzdanı, birkaç gün sürebilir) ve telefonla Play Console uygulamasından cihaz doğrulaması istenir.
- Yeni kişisel hesaplarda: herkese açık yayından önce **en az 12 test kullanıcısıyla 14 gün kapalı test** şartı var. Arkadaşınızın hesabı Kasım 2023'ten önce açıldıysa bu şart onda olmayabilir. Hız avantajı budur, ama sahiplik sorunu kalır.
- Kişisel hesap yerine **kuruluş hesabı** (şirket/şahıs şirketi, D-U-N-S numarası) açılırsa 14 günlük test şartı yoktur. Ancak D-U-N-S almak birkaç hafta sürebilir.

**Pratik plan:**
- **Yarın:** kendi hesabınızı açın ve kimlik doğrulamasını başlatın. Doğrulama gelince uygulamayı oluşturup AAB'yi **Kapalı test**e yükleyin.
- 12 arkadaşınızın Gmail adresini test listesine ekleyin. Hepsinin "test kullanıcısı ol" bağlantısını kabul edip uygulamayı kurması gerekiyor.
- 14 gün sonra **Üretim (herkese açık)** erişimi başvurusunu yapın.

---

## 4. Play Console'da uygulamayı oluşturma ve yükleme
1. **Uygulama oluştur** → ad: BOOMPUFF · dil: Türkçe · **Oyun** · **Ücretsiz** → beyanları onaylayın.
2. **Uygulama içeriği** formları: yanıtlar `store/play-console-formlar.md`.
3. **Ana mağaza girişi:** metinler ve görseller `store/play-store-listing.md`. Ekran görüntüleri: `store/screenshots/play-01 … play-07`.
4. **Test › Kapalı test › Yeni sürüm:** Play App Signing'i kabul edin ("Google tarafından oluşturulan anahtarı kullan"). `dist/boompuff-12.2.4-release.aab` dosyasını yükleyin. Sürüm notu: "İlk sürüm".
5. **Test kullanıcıları:** e-posta listesi oluşturun → katılım bağlantısını arkadaşlarınıza gönderin.

---

## Sorular ve cevaplar

**Uygulama kimliği (`com.boompuff.game`) nedir, nerede kullanılır?**
Uygulamanın dünyadaki benzersiz kimliğidir. Kullanıcı neredeyse hiç görmez, yalnızca mağaza adresinde geçer: `play.google.com/store/apps/details?id=com.boompuff.game`. Play bu kimlikle uygulamayı tanır, güncellemeleri eşleştirir. Firebase (Google ile giriş) ve satın almalar da bu kimliğe bağlanır. İlk yüklemeden sonra **asla değişmez**.
Alternatif olarak kendi adınızla (`com.erdemonat.boompuff`) ya da ileride alacağınız alan adıyla (`com.boompuff.app`) da olabilir; çalışma açısından fark yok. `com.boompuff.game` iyi bir seçim. Play'de başkası almışsa yükleme sırasında hata verir, o zaman değiştiririz.

**Gerçek parayla satış ilk günden açık olabilir mi?**
Tek başına "hesabı satın almalara açmak" yetmiyor:
1. Play Console'da **ödeme (merchant) profili** açılmalı (vergi bilgileri, banka hesabı).
2. Uygulama içi ürünler Play Console'da oluşturulmalı. Bu **ancak satın alma izni içeren bir sürüm yüklendikten sonra** mümkün. Yani ilk yüklemede ürün tanımlanamaz.
3. Uygulamaya Google Play Billing eklentisi (`cordova-plugin-purchase`) eklenip yeniden derlenmeli.
4. Sunucuya satın alma doğrulaması için Google hizmet hesabı anahtarı eklenmeli (`server/iap.js` hazır).
5. Önemli tasarım konusu: altın ve elmas şu an **cihazda** tutuluyor. Para verip elmas alan kişi telefonu değiştirince ya da uygulamayı silince elmasları kaybeder. Bu, şikâyet ve iade talebi demektir. Ödemeleri açmadan önce bakiyenin **hesapta (sunucuda)** tutulması gerekiyor.

Bu yüzden ödemeler ilk sürümde gizli. Kapalı test sürecinde (14 gün) bu altyapı tamamlanıp **ikinci sürümde** açılabilir.
