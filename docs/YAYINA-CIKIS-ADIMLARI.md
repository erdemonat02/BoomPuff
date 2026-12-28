# BOOMPUFF: Google Play'e çıkış adımları (12.8.1, 28.12.2026)

Sıra önemli. Yanında **(sen)** yazanları yalnızca hesap sahibi yapabilir.

## 1. Sunucuyu güncelle (sen)
GitHub Desktop › **Push origin**. Render birkaç dakikada 12.8.1'a geçer. Hesaba kayıt özelliği bundan sonra çalışır.

## 2. Telefonda dene (sen)
- `dist/boompuff-12.8.1-reklam-deneme.apk`: Google'ın deneme reklamlarıyla. Çark › ücretsiz hakkı kullan › REKLAM İZLE ×2 › 1 hak gelmeli. **Play'e yüklenmez.**
- `dist/boompuff-12.8.1-release.apk`: asıl sürüm; reklam kimlikleri henüz girilmediği için reklam düğmesi yok.
- Hesapla giriş yap, bir maç oyna, uygulamayı silip yeniden kur, aynı hesapla gir: seviye ve altın geri gelmeli.

## 3. Kapalı teste yükle (sen)
Play Console › Test ve yayınlama › Kapalı test › yeni sürüm › `dist/boompuff-12.8.1-release.aab`. Satın alma izni bu dosyada var; **ürünler ancak bundan sonra oluşturulabilir.**

## 4. Ödeme profili (sen)
Play Console › Ayarlar (dişli) › **Ödeme profili** › *Ödeme profili oluştur*: yasal ad ve adres, yetkili kişi, web sitesi (https://boompuff.onrender.com), ürün kategorisi, destek e-postası, kart ekstresinde görünecek ad › **Gönder**. Sonra banka hesabı (IBAN) ve vergi bilgisi. Banka doğrulaması birkaç gün sürebilir.
- Para kazanan geliştiricinin adı ve **açık adresi** mağaza sayfasında görünür. Ev adresini göstermek istemiyorsan önce bunu düşün.
- Gelirin vergisi için bir mali müşavire danış (mobil uygulama geliştiricileri için kazanç istisnası var, banka hesabı ve vergi dairesi şartları bulunuyor).

## 5. Ürünleri oluştur (sen)
Play Console › Play ile para kazanma › Ürünler › Tek seferlik ürünler › **Tek seferlik ürün oluştur**: ürün kimliği, ad, açıklama › *İleri* › satın alma seçeneği kimliği ``al`` › tür **Satın al (Buy)** › fiyat › **Etkinleştir**. Kimlikler **harfi harfine** aynı olmalı; her birini **etkinleştir**.

| Ürün kimliği | Ad | Fiyat (Türkiye) |
|---|---|---|
| `gems_100` | Bir Avuç Elmas | ₺29,99 |
| `gems_250` | Elmas Yığını | ₺64,99 |
| `gems_550` | Elmas Kesesi | ₺129,99 |
| `gems_1200` | Elmas Keseleri | ₺249,99 |
| `gems_2600` | Elmas Sandığı | ₺499,99 |
| `gems_6000` | Elmas Hazinesi | ₺999,99 |
| `gold_3000` | Bir Avuç Altın | ₺24,99 |
| `gold_8000` | Altın Yığını | ₺54,99 |
| `gold_18000` | Altın Kesesi | ₺109,99 |
| `gold_40000` | Altın Keseleri | ₺229,99 |
| `gold_70000` | Altın Sandığı | ₺379,99 |
| `gold_150000` | Altın Hazinesi | ₺749,99 |
| `starter_pack` | Kaşif Paketi | ₺39,99 |
| `warrior_pack` | Savaşçı Paketi | ₺99,99 |
| `treasure_pack` | Hazine Paketi | ₺299,99 |

Oyun yalnızca etkin ürünleri gösterir; hepsini aynı gün açmak zorunda değilsin.

## 6. Sunucuya ödeme doğrulama yetkisi ver (sen)
1. console.cloud.google.com › `boompuff-1db23` projesi › API'ler › **Google Play Android Developer API** › Etkinleştir.
2. Firebase konsolu › Proje ayarları › Hizmet hesapları: `firebase-adminsdk-…@boompuff-1db23.iam.gserviceaccount.com` adresini kopyala.
3. Play Console › Kullanıcılar ve izinler › Yeni kullanıcı davet et › bu adres › BOOMPUFF için: *Finansal verileri, siparişleri ve iptal anketi yanıtlarını görüntüleme*, *Siparişleri ve abonelikleri yönetme*. İznin işlemesi 24 saati bulabilir.
4. Render › boompuff › Environment › `GOOGLE_PLAY_PACKAGE` = `com.boompuff.game`. **Bu değer ödemeleri açan anahtardır**; 1–3 bitmeden girme. Silersen ürünler oyundan kaybolur.

## 7. Parasız deneme satın alması (sen)
Play Console › Ayarlar › Lisans testi: kendi Gmail'ini ekle. Oyunu **Play'deki kapalı testten** kur, elmas al: ekranda "test kartı" yazar, para çekilmez. Elmas gelmeli; Firestore'da `purchases` kaydı oluşmalı.

## 8. AdMob (sen açarsın, kimlikleri bana verirsin)
1. admob.google.com › hesap aç › Uygulamalar › Uygulama ekle › Android › (henüz yayında değil) › BOOMPUFF.
2. Reklam birimi › **Ödüllü** › ad: `Cark` › ödül miktarı 1.
3. Bana iki kimlik gönder: **uygulama kimliği** (`ca-app-pub-…~…`) ve **reklam birimi kimliği** (`ca-app-pub-…/…`). Bunlar gizli değildir.
4. Kimlikleri koyup 12.8.2'i derlerim (versionCode 34) ve `app-ads.txt` dosyasını siteye eklerim.
5. Yayından sonra AdMob'da uygulamayı mağaza kaydına bağla. Kendi reklamına **asla** tıklama; hesap kapanır.

## 9. Formlar ve mağaza (sen)
`store/play-console-formlar.md` içindeki ⚠️ satırları: Reklam **Evet**, dijital satın alma **Evet**, Veri güvenliği yeni satırları. Metin: `store/play-store-listing.md`. Görseller: `store/screenshots/play-01…08`, `store/graphics/feature-graphic-1024x500.png`.

## 10. Üretime çıkar (sen)
Test ve yayınlama › Üretim › ülkeleri seç › 12.8.2'i ekle › kademeli yayın **%20** ile başla › incelemeye gönder. İnceleme genelde birkaç gün sürer.

Acelen varsa ödemeyi beklemeden de çıkabilirsin: 6. adım yapılmadan ürünler görünmez, sonra uygulama güncellemesi gerekmeden açılır. Reklam için ise yeni sürüm (12.8.2) şarttır.