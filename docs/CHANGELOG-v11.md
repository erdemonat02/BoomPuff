# BOOMPUFF 11.0.0 — Yeni ana menü, karakter ilerlemesi, mağaza, sohbet, 200 HP, skorbord

## 12.8.3 (29.12.2026): Android'de Google ile giriş

- `capacitor.config.json`: `FirebaseAuthentication.providers` içine `google.com` eklendi; bu liste olmadığı için telefonda Google ile giriş ilerlemiyordu.
- versionCode 35. Üretim incelemesine gönderilen paket budur (12.8.2'nin yerini alır).

## 12.8.2 (29.12.2026): AdMob kimlikleri

- Ödüllü reklam birimi `www/ads-config.js`, uygulama kimliği `res/values/admob.xml` içinde. `www/app-ads.txt` eklendi; sunucu `.txt` dosyalarını düz metin olarak veriyor.
- versionCode 34. Üretime çıkacak paket budur. `dist/boompuff-12.8.2-reklam-deneme.apk` Google'ın deneme reklamlarını kullanır, Play'e yüklenmez.
## 12.8.1 (28.12.2026): reklam ödülü düzeltmesi

- Çarkta reklam izlenince çevirme hakkı yazılmıyordu. Uygulama içindeki Capacitor köprüsünde `addListener` söz (Promise) değil nesne döndürüyor; `.then` hata verip reklamı "gösterilemedi" saydırıyordu. Dinleyiciler artık `await` ile kuruluyor (`ADS.watch`).
- versionCode 33. 12.8.0 Play'e yüklenmedi.
## 12.8.0 (28.12.2026): yayına hazırlık

- **Satın alma:** `cordova-plugin-purchase` 13.20.1 (Play Billing 9). Hesap girişi zorunlu; sunucu doğrular, `purchases/{sha256(token)}` kaydı açılır, içerik hesaba yazılınca `/api/iap/ack` ve tüketme. Yarım kalan ödeme açılışta tamamlanır, aynı ödeme iki kez verilmez. Ödemeyi `GOOGLE_PLAY_PACKAGE` ortam değişkeni açar.
- **Bulut kaydı (`CLOUD`):** girişli oyuncunun profili `saves/{uid}`. Sürüm numarasıyla çakışma denetimi; iki farklı ilerleme varsa oyuncu seçer. Başka hesaba geçince önceki hesabın bakiyesi taşınmaz.
- **Şans Çarkı:** elmasla çevirme ve çevirme paketleri kalktı (paralı rastgele ödül sayılmasın). 2 ödüllü reklam = 1 hak, günde en çok 5. Olasılıklar ekranda. AdMob eklentisi **8.2.1'e sabit**: 8.3+ sürümleri `io.github.webview-native-ui` kütüphanesini sabitlenmemiş sürümle çekiyor.
- Kişiselleştirilmiş reklam yok; reklam kimliği izinleri manifestten kaldırıldı.
- Gizlilik politikası, şartlar, hesap silme sayfası, Play form cevapları ve mağaza metni güncellendi; 8 yeni ekran görüntüsü ve yeni karakterlerle öne çıkan grafik.
- Kalan adımlar: `docs/YAYINA-CIKIS-ADIMLARI.md`.
## 12.7.1 — Konumlandırma duyurusu (28.12.2026)
- Maç başında "ÖNCE KONUMUNU BELİRLE" duyurusu, sıra duyurusuyla aynı animasyonla çıkar (yerel, bilgisayara karşı ve online iki tarafta).
- Android versionCode 31.

## 12.7.0 — Zengin mağaza ve hazineler (28.12.2026)

- **Mağaza:** yeni **Hazine** sekmesi (6 elmas→altın, 6 altın→elmas sandığı; içerik sabit, sürpriz yok). Oran döngüsü yok: elmastan en fazla 26 altın, altından elmas en az 40 altın.
- **Avantaj** 19 ürün: tekli, 5'li, XP ve altın desteği, çark hakkı, hazır setler. Envantere `gb` (altın ×2) ve `spin` (satın alınan çark hakkı) eklendi.
- **Kostüm & Efekt** 44 ürün: 22 yeni kostüm, desen ve zafer efekti. Görseller sırayla çizilir (`SHOP.lazy`).
- Her satın almada onay penceresi. Başlıklardaki emojiler kalktı. Profil fotoğrafı ve çerçeve kartları düzeltildi.
- **Gerçek para ürünleri** (`server/catalog.js`, 15 ürün) yalnızca ödeme etkinse görünür (`IAP.shown`); uygulamada ödeme eklentisi henüz yok.
- Oyuna Katıl harita şeridi: fare ile sürükleme, tekerlek, ‹ › okları (`hScroll`). Çark'ta ÜCRETSİZ yazının altında. Gardırop başlığı dar ekranda taşmıyor.
- **Konum seçme:** büyük duyuru ve kutu yerine, sıra kutusunun yerinde tek ince şerit (`body.placing`).
- **Rüzgâr:** sayı yerine tulum, "Hafif/Orta/Sert rüzgâr" ve esen yöne akan oklar; dokununca (ilk 5 turda kendiliğinden) açıklama; haritada esen çizgiler (`windUI`, `drawWind`). Maç saati tur rozetine taşındı.
- **Can kartları:** takım rengi portre halkasında, tek ve kenardan ayrık can çubuğu.
- **Yeni üye karşılaması:** hesapla (Google / e-posta) giren, hiç maç oynamamış oyuncu karakterini seçince eğitime yönlendirilir; karşılamada ve eğitimde sağ üstte ATLA (`ONB`, `META.p.tut`). Misafire sorulmaz.
- **Yeni harita — Ay Üssü (`moon`):** düşük yerçekimi (`grav:.62`), rüzgâr yok, dev kraterler, kristal mağarası, uzay üssü/roket/rover siperleri, göktaşı yağmuru olayı, kendi müziği. Online: istemci `mv` (harita sayısı) gönderir; eski sürüm olan odada Ay seçilemez, rastgeleye girmez. Harita görevleri 7'ye çıktı.
- **Eğitim haritası sabit** (seed 167); kukla oyuncunun yakınına konur (önceden rastgele haritaların yarısında bulunduğu yerden vurulamıyordu).
- **Görev çıkartmaları:** mağaza `.stk` stiliyle ad çakışması giderildi (mağaza artık `.shk`); ilerleme pizza dilimleriyle gösterilir (12'den büyük hedeflerde 10 dilim).
- Online'da odaya katılan oyuncuda maç süresi 00:00'da kalıyordu; düzeltildi.
- Android versionCode 30.

## 12.6.2 — Ana menü sadeleşti (28.12.2026)

- OYUNA KATIL! yanındaki oklar ve "Hızlı Maç / Online Maç" etiketi kalktı; düğme her zaman Oyuna Katıl ekranını açar, online oradaki ARKADAŞLARINLA OYNA kartından.
- Yatay telefonda Çark ve Fırsatlar tıklanmıyordu: OYUNA KATIL satırının (`.tplayw`) görünmeyen kutusu üstlerini örtüyordu (`pointer-events`).
- Android versionCode 29.

## 12.6.1 — Gerçek telefon denemesinin düzeltmeleri (25.12.2026)
- **Yatay telefon:** harita tüm ekranı kaplar; üst/alt menüler haritanın üstünde küçük kutular (menu3.css, `max-height:520px`). Android'de saat/pil çubuğu ve gezinme tuşları gizli (`MainActivity.hideBars`).
- **Tuşlar:** yön tuşları bir köşede, ZIPLA karşı köşede (Ayarlar › Joystick konumu yönleri belirler).
- **Tam boyut:** `MAPFULL` — yalnızca harita + "Tam boyuttan çık"; Android geri tuşu da çıkarır.
- **Kamera:** sıra odağı ekrandaki gerçek büyüklüğe göre (yatayda da yakınlaşır). Online'da katılan oyuncunun kamerası konumlandırma uzaklığında (0,62) kalıyordu ve elle kaydırma yeni turda sıfırlanmıyordu; düzeltildi.
- **Maç sonu (yatay):** XP üstte, solda büyük podyum, sağda tablo + küçük ödül çipleri, dengeli butonlar.
- Sohbet: yalnızca balon + okunmamış sayısı. Elmas her yerde mor görsel (`GEM`). GÖREVLER sayısı = alınmayı bekleyen ödül.
- Android versionCode 28.

## 12.6.0 — Yeni menüler, güç kartları, STRIKE, şikâyet/engelleme (25.12.2026)
- **12.4.0–12.6.0 arası:** yeni karakter çizimleri, 2.5D Orman Adası, Seri Füze, güç kartları, STRIKE, boss dalgası, çıkartma albümü, yeni ana menü, Oyuna Katıl, Ayarlar ve Arkadaşlarınla Oyna ekranları, arkadaşlık isteği (karşı taraf onaylar).
- **Nişan iptali:** çekerken ✕ İPTAL düğmesi; düğmede ya da başlangıç halkasında bırakınca, sağ tıkla veya Esc ile iptal.
- **Seviye rozeti** her yerde defneli kalkan (`--lvw`, menu3.css); profil fotoğrafı ana menüdeki halkayla aynı; mağaza sekme ve kartları küçüldü.
- **Şikâyet ve engelleme (Google Play kullanıcı içeriği kuralı):** sohbette mesaja ya da odada oyuncuya dokun → oyuncu kartı → Şikâyet et / Engelle. Engel listesi cihazda (`META.p.blk`), Arkadaşlarım sekmesinin altında. Şikâyetler Firestore `reports` koleksiyonuna yazılır (neden, taraflar, en fazla 10 son mesaj), 90 günden eskiler yeni şikâyet geldikçe silinir; hesap silinince o hesabınkiler de silinir.
- Gizlilik politikası ve Hizmet Şartları güncellendi. Mağaza görüntüleri: `tools/store-shots.mjs`. Android versionCode 27.

## 12.3.1 — Kapalı test güncellemesi: hata düzeltmeleri
- **Android geri tuşu:** Çark, Lig, Arkadaşlarınla Oyna, satın alma onayı, oyuncu kartı, davet, yasal metin, lig ödülü ve seviye atlama pencereleri listede yoktu; geri tuşu "Oyundan çık?" diyordu. Artık en üstteki pencere kapanıyor.
- **Online: sonsuz bekleme.** Yeniden bağlanınca sunucu 3 sn içinde odayı bildirmezse (oturum düşmüş / sunucu yeniden başlamış) maçtan çıkılıp uyarı gösteriliyor (`NET.checkRoom`). Kısa kopmada maça dönüş aynen sürüyor. `NET.lost` yalnızca online maçtan menüye atıyor.
- **Online: oda sahibi beklemesi.** 3 sn veri gelmezse "Oda sahibinden veri gelmiyor", oda sahibi uygulamayı arka plana alınca "Oda sahibi uygulamadan çıktı" yazısı (`watchHost`, `ev:{k:'bg'}`). Sunucu değişikliği gerekmez. Maç, oda sahibi dönene kadar yine durur.
- **Sonuç ekranı:** maç bitince hemen menüye dönülürse artık menünün üstüne açılmıyor.
- **Titreşim:** `AndroidManifest.xml`'e `VIBRATE` izni eklendi (12.3.0'daki titreşim izinsiz çalışmazdı).
- `APP_VER` 12.3.1, service worker `boompuff-v12.3.1`, Android versionCode 26, versionName 12.3.1.
- Test: geri tuşu, sonuç ekranı, veri kesintisi, kısa kopma ve oturum kaybı tarayıcıda denendi. **Gerçek telefonda ve iki cihazla denenmedi.**

## 12.3.0 — Castle Busters referansından ilk 4 madde (docs/REFERANS-CASTLE-BUSTERS.md)
- **Büyük sıra duyurusu:** her tur başında ekran ortasında "SIRA SENDE!" (yeşil), "RAKİBİN SIRASI" (kırmızı), "TAKIM ARKADAŞIN" (mavi, online takım) veya yerel oyunda "SIRA: OYUNCU 2". Alt satırda karakter adı ve tur notu (sis, kum fırtınası…). Online istemcide de görünür (`ui.turnCall`, `applySnap`). Eğitimde eski küçük afiş kaldı.
- **Ani ölüm geri sayımı:** son 3 turda ekran kararır, "3 TUR KALDI / 2 TUR KALDI / SON TUR!" ve ani ölüm başlarken "ANİ ÖLÜM!" çıkar. Duyurular sırayla gösterilir (`ui.call` kuyruğu). Sayacın altında "TUR 5/20" rozeti var; son 3 turda kırmızı ve nabız gibi atıyor.
- **Maç başı VS ekranı (`VSSCR`):** yükleme bitince 2.6 sn gösterilir, dokununca kapanır, oyunu bekletmez. Solda oyuncu (mavi: ad, seviye, karakter + kostüm), sağda rakip (kırmızı: ad, "Bilgisayar · Zor" ya da online seviye). 3+ takımda rakipler liste halinde. Altta harita adı ve mod. Eğitim ve Hayatta Kalma'da gösterilmez.
- **Sunucu:** profile mesajına `lv` eklendi (0–999), maç başı `seats`'e geçiyor. Yalnızca VS ekranında gösterilir. Eski sunucuyla da çalışır (seviye görünmez).
- **Profil istatistikleri:** kazanma oranı, galibiyet serisi, en iyi seri, MVP sayısı, toplam oyun süresi (duvar saati; online istemcide de doğru), "En iyi karakter" (en çok MVP olunan, yoksa en çok oynanan). Yeni sayaçlar `stats.streak / bestStreak / playSec / mvp / mvp_<tür>`. Eski maçlar için sıfırdan başlar.
- **Ayarlar:** Titreşim aç/kapa (`HAPTIC()`: joystick, kendi karakterin vurulunca, sıra sende olunca, VS ekranı). Ekranla etkileşimden önce titreşim denenmez. Ayrıca Dil / Language, Yardım ve Destek (e-posta), Gizlilik Politikası, Hizmet Şartları (oyun içi pencere), Topluluk (@boompuffgame Instagram/TikTok/X) ve sürüm numarası eklendi. Kart uzadığı için ayarlar artık kendi içinde kaydırılıyor.
- **Maç sonu seviye rozeti düzeltmesi:** "SV" yazısı sağa kayıyordu. Sebebi `.rwh small` kuralının verdiği 34 px genişlik ve sağa hizalamaydı; rozette sıfırlandı. Rozete koyu altın kenar, iç kalkan ve üst parlama eklendi. "SV" ile sayı artık tam ortalı (ölçüldü: aynı merkez).
- **Maç sonu MVP tacı düzeltmesi:** kazananın tacı podyum tuvalinin üst kenarından taşıp yarısı kesiliyordu (taç merkezi y≈1 px). Tuvalin üstüne yüksekliğin %17'si kadar boşluk eklendi (`H0` / `H`); podyum oranları aynı kaldı. Dikey ve yatay (900×420) ekranda taç tam görünüyor.
- **Online bağlantı ölçümü (`NETDIAG`):** telefonda iki kişilik odada görülen donma/ping sorununun kaynağını bulmak için. Online maçta sol üstte yalnızca küçük bir anlık ping etiketi ("📶 84 ms", renkli) görünür; online maç dışında gizlenir. Diğer ölçümler arkada toplanır: bu cihazın FPS'i ve takılma sayısı, oda sahibinden veri akışı (en uzun boşluk, kesinti sayısı), oda sahibinin FPS / takılma / arka plana alma sayısı (oda sahibi bunu `snap.hd` ile gönderiyor). Ping 2 sn'de bir sunucunun mevcut `ping/pong` mesajıyla ölçülür. Yükleme, sinematik ve bekleme anları sayılmaz. Maç sonunda kısa bir teşhis bildirimi çıkar ("oda sahibi cihaz yavaşladı…", "internet gecikmesi yüksek…") ve rapor `localStorage bp_netdiag`'e kaydedilir. Son rapor Ayarlar'da görünür; gösterge Ayarlar → "Bağlantı göstergesi" ile kapatılabilir. Sunucu değişikliği gerekmez. Test kancası: `window.__nd`.
- **Şans çarkı kaydırma çubuğu düzeltmesi:** çark dönünce kare tuvalin köşeleri dönüş açısıyla dışarı taşıyor ve kart içinde kaydırma çubuğu çıkıyordu. `.whrim` artık `overflow:hidden` (çark kendi dairesi içinde kırpılıyor). Kart 760 → 840 px, çark 330 → en fazla 400 px. Kısa yatay ekranda çark 8 px küçültüldü. 1120×638, 900×420 ve 375×812'de taşma yok (ölçüldü).
- **Çerçeve satın alma onayı:** profil çerçevesine (Profil → Profili Düzenle ve Mağaza → Profil) dokununca artık doğrudan satın alınmıyor. Gardıroptaki onay penceresi (`#wdConf`) açılıyor: çerçeve önizlemesi, "💎 60 harcanacak", kalan bakiye, VAZGEÇ / SATIN AL. Bakiye yetmezse pencere açılmaz, "Yetersiz elmas/altın" uyarısı çıkar. Profilde sahip olunmayan çerçeveye dokunmak önceden mağazayı açıyordu; artık oradan da satın alınabiliyor (`SHOP.buyFrame(f, after)`).
- **Profil seviye rozeti (`.pfbadge`):** maç sonu rozetiyle aynı dil. Koyu altın kenar (`::before`), parlamalı iç kalkan (`::after`), alt gölge (`filter: drop-shadow`, kırpma pseudo öğelerde olduğu için gölge kesilmiyor), "SEVİYE" Lilita One, sayıda alt gölge.
- **Profil çerçevesi rozetin üstüne biniyordu:** çerçeve görselleri avatarın iki yanına genişliğin ≈%30'u kadar taşıyor (fr_*.png saydamlık ölçümü: 0.087–0.900). Çerçeveli avatara `margin-inline: calc(var(--aw)*.3 - 8px)` verildi; `--aw` dar ekranda 78, kısa yatayda 66 px. 646, 375 ve 900×420 genişlikte çerçevenin sağ ucu rozetin 2–4 px solunda bitiyor (ölçüldü).
- **1. podyum yıldızı ortalandı:** yıldız üst elipsin ortasına göre yerleşiyordu ve yukarıda kalmış görünüyordu. Artık görünen ön yüzün ortasına (üst elipsin ön kenarı ile taban arası) yerleşiyor, yıldızın kendi görsel merkezi de düzeltildi (uçlar −1 … +0.81 r, `+0.095 r`). 2. ve 3. sıra numaraları değişmedi.
- **Açılış ekranında logo tek yazı tipi:** açılışta önce HTML yedek yazısı ("BOOM" sarı + "PUFF" pembe, `font-weight:900` → tek kalınlıklı Lilita One'da sahte kalın, yazı tipi inmemişse Arial Black), sonra tuval logosu görünüyordu; iki farklı yazı tipi gibi duruyordu. Ayrıca `fonts.ready` henüz istenmemiş Lilita One'ı beklemediği için tuval logosu bazen yedek yazı tipiyle çiziliyor ve yenilenmiyordu. Düzeltme: `.bword` kaldırıldı; logo yalnızca tuvalde, `document.fonts.load('60px "Lilita One"')` beklendikten sonra çiziliyor (2,5 sn zaman aşımı; yazı tipi geç gelirse yeniden çiziliyor). `f14.woff2` (Lilita One latin) `<link rel=preload>` ile erken iniyor.
- **Tekil oyuncu adı:** her ad tek oyuncuya ait. Sunucu (`server/league.js`): Firestore `names/{anahtar}` = `{uid, name, at}`, `users/{uid}.nameKey`. Anahtar: Türkçe küçük harf, I/ı/İ/i aynı, boşluklar yok sayılır ("Boom Puff1" = "BOOMPUFF1"). Ad yalnızca giriş yapmış hesaba ayrılır (ilk gelen alır, işlem/transaction ile); ad değişince eskisi serbest kalır, hesap silinince de. Varsayılan adlar (Oyuncu, Misafir, Player, Guest) kimseye ayrılmaz. Yeni uçlar: `GET /api/account/name?n=` (herkes, `{free}`), `POST /api/account/name` (hesap, 409 `taken`). `hello` artık adı ayırmaya çalışır; ad başkasınınsa kayıttaki ad korunur ve `nameTaken` döner (istemci uyarır). Sahip bilgisi 5 dk önbellekte (Firestore okuma kotası).
  - İstemci: Profil → Oyuncu adı → KAYDET önce sunucuya sorar (hesaplı: ayırır, misafir: uygun mu). Alınmışsa "Bu ad zaten alınmış" uyarısı, ad kaydedilmez. Uygunsuz ad (küfür filtresi) da reddedilir. Sunucuya ulaşılamazsa (6 sn) ya da hesap/lig kapalıysa ad yalnızca cihaza kaydedilir; eski sunucuda hesap adı eskisi gibi `hello` ile güncellenir.
  - Online oda (`server.js` `guardName`): başka bir hesaba ayrılmış adı kullanan bağlantı odada "Oyuncu" görünür ve bir kez uyarı alır (değiştirilmiş istemciye karşı). Asıl sahip `auth`'u geç gönderirse ad geri verilir; giriş yapmamış bağlantıya uyarı 4 sn sonra gider.
  - Test: sahte Firestore ile birim testi (20/20: büyük/küçük harf, I/ı, boşluk, ad değiştirince serbest kalma, varsayılan adlar, hello). Tarayıcıda alınmış / uygun / sunucu kapalı / ağ hatası durumları denendi. **Gerçek Firebase'le denenmedi; Render'a yeniden yükleme gerekiyor.** Firestore kuralı değişmedi (tüm erişim kapalı, yalnızca sunucu yazar).
- **Günlük ve haftalık görevler (`DQ`):** Görevler ekranı artık üç sekme: **Günlük · Haftalık · Başarımlar**. Eski 14 tek seferlik görev, Başarımlar'ın başında "BAŞLANGIÇ" etiketiyle duruyor (ilerleme ve alınmış ödüller korunur).
  - Günlük: her gün 4 görev (11'lik havuzdan 1 kolay + 1 orta + 2 rastgele), yerel gece yarısı yenilenir; görev başına 40–60 altın + 50–70 XP. Haftalık: her hafta 6 görev (8'lik havuzdan), pazartesi 00:00 yenilenir; görev başına 150–300 altın + XP.
  - Tamamlama sandığı: günün 4 ödülü alınınca 100 altın + 2 elmas, haftanın 6 ödülü alınınca 400 altın + 10 elmas ("SANDIĞI AÇ", hediye simgesi sallanır).
  - İlerleme mevcut sayaçlardan hesaplanır (dönem başı değeri çıkarılır); oyuna yeni sayaç eklenmedi. Eğitim modunda kazanılanlar sayılmaz (`adj`). "3 farklı haritada oyna" için haftalık harita listesi tutulur.
  - Görev seçimi dönem + arkadaş kodu ile belirlenir: her oyuncuda farklı, aynı gün içinde sabit. Dönem değişince tamamlanıp alınmamış ödüller (ve hak edilmiş sandık) otomatik eklenir, bildirim çıkar.
  - Üstte ilerleme, "⏳ Yenilenme: 13sa 1dk" sayacı (20 sn'de bir güncellenir, dönem bitince ekran yenilenir), TÜMÜNÜ AL. Sekme rozetleri ve menüdeki Görevler sayacı günlük/haftalık ödülleri de sayar; alınacak ödül yoksa bugünün kalan günlük görev sayısı görünür. Haftalık özet mor.
  - Bilinen sınır: telefon saati ileri alınarak görevler yenilenebilir; bakiye cihazda olduğu için şimdilik kabul edildi (hesaba taşınınca sunucu saati).
  - Test (tarayıcı): ilerleme, eğitimde sayılmama, ödülün iki kez alınamaması, sandık (+100 altın, +2 elmas, ikinci kez açılmaz), gün/hafta değişiminde otomatik ödeme, pazartesi/pazar sınırları, 30 günlük seçimde her gün kolay+orta ve 4 farklı görev; 375×812, 900×420 ve masaüstünde görünüm. Regresyon testi çalıştı; iki eski başarısızlık görevlerle ilgisiz (kayıt göçü testi hâlâ kayıt sürümü 2 bekliyor, bir pusula açısı vakası).
- `APP_VER` 12.3.0, service worker `boompuff-v12.3.0`, package ve server sürümü 12.3.0. **Android versionCode artırılmadı** (derlemede artırılacak). Test kancası: `window.__vs`.
- Test: tarayıcıda (900×420) VS ekranı 2 ve 4 oyunculu maçta, tur duyurusu, geri sayım ve ani ölüm, ayarlar, profil denendi; regresyon testi çalıştı, konsolda hata yok. **Online iki cihazlı test ve gerçek telefon testi yapılmadı.**

## 12.2.6 — Tanıtım sayfası ve Google marka doğrulaması hazırlığı
- Google OAuth marka doğrulaması reddi: ana sayfa (oyunun kendisi) giriş ekranının arkasında, amacı açıklamıyor, gizlilik bağlantısı yok, ad eşleşmiyor; Render uyurken yanıt vermiyor; alan adı sahipliği yok; gizlilik politikası yetersiz.
- **Yeni `www/hakkinda.html`:** girişsiz, herkese açık tanıtım sayfası. Başlık BOOMPUFF, oyunun amacı, özellikler, 4 gerçek ekran görüntüsü (`assets/landing/*.jpg`, 1280 px), Google ile girişte hangi verilerin neden alındığı, İngilizce özet, altbilgide Gizlilik / Hizmet Şartları / Hesap silme / iletişim. OAuth ana sayfa URL'si: `https://boompuff.onrender.com/hakkinda.html`. Oyun `/` adresinde kaldı (iPhone ana ekran sürümü bozulmasın diye).
- **Gizlilik politikası:** yeni "2a. Google ile giriş — Google kullanıcı verileri" bölümü (yalnızca ad/e-posta/kimlik, kullanım, paylaşmama, Limited Use beyanı), "10. Değişiklikler" ve tam İngilizce sürüm (`#en`). Son güncelleme 2 Aralık 2026.
- `APP_VER` 12.2.6, service worker `boompuff-v12.2.6`, Android versionCode 24.

## 12.2.5 — Firebase hesapları açıldı
- `www/firebase-config.js`: proje `boompuff-1db23` (apiKey, authDomain, projectId, Google web istemci kimliği). Giriş ekranında Google ile devam et, Hesap oluştur ve Giriş yap etkin; misafir düğmesi duruyor.
- Firebase tarafı (kullanıcı yaptı): Authentication › Google (genel ad BOOMPUFF), Firestore `(default)` Standard, kurallar `allow read, write: if false` yayınlandı. Spark plan (yedekleme yok; ödemeler açılınca Blaze + bütçe uyarısı düşünülecek).
- Bekleyen: Render `FIREBASE_SA_JSON` (lig + sunucu doğrulaması), Android uygulaması + SHA-1 + `google-services.json` → `tools/enable-google-android.ps1`, OAuth onay ekranı "In production", yetkili alan adı `boompuff.onrender.com`.
- Play: geliştirici hesabı "DebugGame" (kişisel, satıcı/tacir beyanı), kimlik doğrulaması bekleniyor. Yükleme anahtarı `%USERPROFILE%\BoomPuff-anahtar\upload.jks` (CN=Muhammed Erdem Onat), imzalı `dist/boompuff-12.2.4-release.aab` üretildi.
- `APP_VER` 12.2.5, service worker `boompuff-v12.2.5`, Android versionCode 23.

## 12.2.4 — Google Play yayın hazırlığı
- **Yasal metinler:** `gizlilik.html`, `hizmet-sartlari.html`, `hesap-sil.html` içine geliştirici adı (Muhammed Erdem Onat) ve iletişim e-postası (erdemonat01@gmail.com) yazıldı; son güncelleme 1 Aralık 2026. `LICENSE` ve `index.html` / `server.js` telif notlarında hak sahibi tam adla.
- **Mağaza:** Google Play ödemeleri etkin değilken (`IAP.enabled()` false) gerçek para sekmeleri (Elmas, Altın) gizli. Profil ve gardırobun (+) düğmeleri en yakın sekmeye yönleniyor: altın → Avantaj (Altın Takası), elmas → Günün Fırsatları. Ödemeler açılınca sekmeler kendiliğinden görünür.
- **Play mağaza metni** (`store/play-store-listing.md`) güncel özelliklerle baştan yazıldı: online, lig, arkadaşlar, 10 karakter, 11 silah, harita olayları. Eski metin internetsiz/satın almasız diyordu.
- **Ekran görüntüleri:** `store/screenshots/play-01 … play-07.png` (1920×1080, 12.2.4'ten başsız Edge + CDP ile).
- **Play Console yanıtları:** `store/play-console-formlar.md` (veri güvenliği, IARC, hedef kitle 13+, uygulama erişimi).
- **Yayın rehberi:** `docs/PLAY-YAYIN-REHBERI.md` (yükleme anahtarı, Firebase sırası, hesap seçimi, kapalı test, ödemeler için gerekenler).
- **Öne çıkan grafik yenilendi:** eski Gemini görselinde oyunda olmayan bir timsah vardı. Yeni `feature-graphic-1024x500.png` oyunun kendi çizim koduyla yapıldı: `drawAnimal` ile Ejderha (Viking kask), Kaplan (güneş gözlüğü), MVP taçlı ve madalyalı Maymun, Baykuş (pilot gözlüğü), Tavşan (atkı); `paintLogo` 4× logo; `menu_bg_land.webp` arka plan; silah ikonları. Sayfa başsız Edge'de açılıp CDP ile üstüne çizildi (2048×1000), 1024×500 24 bit PNG'ye küçültüldü. Eskisi `store/_kaynak/eski-12.2.4/` içinde (yalnızca yerel).
- Gemini tanıtım görselleri (`tanitim-0*.png`) gerçek oyun ekranı olmadığı için "Play'e yüklemeyin" olarak işaretlendi.
- `APP_VER` 12.2.4, service worker `boompuff-v12.2.4`, Android versionCode 22.

## 12.2.3 — Güvenlik düzeltmesi ve telif bildirimi
- **Sunucu çökme açığı (kritik):** bozuk %-kodlu bir adres (ör. `/%E0%A4%A`) `decodeURIComponent` içinde yakalanmayan hata fırlatıp tüm sunucuyu (ve açık maçları) düşürüyordu. Artık 400 döner; `new URL` ayrıştırması da korundu (`server.js`).
- **Güvenlik incelemesi notları:** dizin dışına dosya okuma (path traversal) denemeleri 404; gizli anahtarlar depoda ve geçmişte yok; Firestore istemcilere kapalı. Açık kalan riskler: lig sonuçları oda sahibinin istemcisinden geliyor (değiştirilmiş istemci sahte sonuç gönderebilir), ekonomi cihazda, bağlantı sayısına IP başına sınır yok.
- **Telif:** kök dizinde `LICENSE` (tüm hakları saklıdır, TR/EN, açık kaynak değil); `www/index.html` ve `server/server.js` başına telif notu; her iki `package.json`'a `"license": "UNLICENSED"`.
- `APP_VER` 12.2.3, service worker `boompuff-v12.2.3`, Android versionCode 21.

## 12.2.2 — Yeni uygulama ikonu ve mağaza görselleri
- **Uygulama ikonu:** MVP taçlı, kasklı, göz kırpan Maymun (Gemini görseli `ikon-b`, altın çerçevenin içi tam kare kırpıldı). Android: eski ikonlar (yuvarlatılmış kare + yuvarlak) ve uyarlanabilir ikon. Uyarlanabilir ikonda resim görünen 72dp alana sığıyor, kenar payı bulanık renkle dolu; `mipmap-anydpi-v26/*.xml` içindeki %16,7 kenar boşluğu kaldırıldı. Web: `www/icons/*` (PWA, favicon).
- **Mağaza:** `store/graphics/play-icon-512.png`, `feature-graphic-1024x500.png` (kaynak `kapak-a`: logo + Baykuş, Maymun, Timsah). `store/screenshots/tanitim-01-buzul.png`, `tanitim-02-liman.png`: tanıtım görsellerinin alt kısmındaki "HEMEN ÜCRETSİZ OYNA" ve App Store / Google Play rozetleri kırpıldı.
- Üretim: `tools/make-store-assets.ps1`. Kaynaklar ve eski ikonlar `store/_kaynak/` içinde, yalnızca yerelde.
- `APP_VER` 12.2.2, service worker `boompuff-v12.2.2`, Android versionCode 20.

## 12.2.1 — Düzeltmeler
- **Davet butonu (lobi):** `.lg` sınıfı oyun logosunun stiliyle (sarı, 26 px, kontur) çakışıyordu → `.ilg/.ism`; okunaklı beyaz Baloo yazı.
- **Eğitim 7/9:** "Yeşil kalp" → "Kırmızı can iksiri" (buton artık iksir görseli; EN de güncellendi).
- **Gardırop ve Mağaza sekmeleri:** fareyle yana kaydırılamıyordu (gizli kaydırma çubuğu). Yeni `hScroll`: fare tekerleği, fareyle sürükleme ve kenarlarda beliren ‹ › okları; dokunmatikte parmakla kaydırma sürüyor.
- `APP_VER` 12.2.1, service worker `boompuff-v12.2.1`, Android versionCode 19.

## 12.2.0 — Arkadaş sistemi, yeni Arkadaşlarınla Oyna, yeni Mağaza, profil çerçeveleri (Gemini referansları)
- **Arkadaş sistemi (yeni):**
  - Her cihazın kalıcı 8 karakterlik **arkadaş kodu** var (`META.p.fid`). Arkadaş listesi cihazda (`META.p.friends`, en fazla 60).
  - **Ekleme:** kodla ("Arkadaş Ekle"); ya da lobide oyuncuya dokunup oyuncu kartından veya satırdaki (+) ile. Eklenen kişiye "seni arkadaş olarak ekledi — Sen de ekle" kartı çıkar.
  - **Durumlar:** Çevrimiçi (yeşil: menüde / Lobide), Oyunda (kırmızı, maç süresiyle), Çevrimdışı (gri, son görülme).
  - **Davet:** "Davet Et" ile arkadaşa oyun daveti gider (KATIL / Hayır penceresi, 30 sn). Odada değilsen otomatik özel oda kurulur. Karşılıklı arkadaşın lobideyse "Katıl" ile doğrudan odasına girilir.
  - Uygulama açıkken arka planda sunucuya bağlı kalınır (30 sn'de bir kontrol). Ana menüdeki ARKADAŞLAR butonunda çevrimiçi arkadaş sayısı görünür.
  - **Sunucu (`server.js`):** `profile.fid`, `fstat`, `flook`, `fadd`, `finv` / `finvok`. Durum ve son görülme yalnızca bellekte tutulur. Hız sınırları var. Oda oyuncu listesinde `fid` gönderilir.
  - **Bilinen sınır:** hesap sistemi açılana kadar kod cihaza bağlı (uygulama silinirse liste ve kod değişir). İzle (seyirci modu) yok.
- **Arkadaşlarınla Oyna (yeni tasarım):** 3D başlık, "bağlı" göstergesi, oyuncu adı kutusu, büyük Oda oluştur / Odaya katıl, davet kodu kutusu, sunucu bilgisi. Sağda **Arkadaşlarım** paneli; dikey ekranda Oyna / Arkadaşlarım sekmesi. Lobi, oda kurma ve oda listesi aynı kartta, mantık değişmedi.
- **Mağaza (yeni tasarım):**
  - 3D MAĞAZA başlığı, altın/elmas sayaçları (+ ilgili sekmeyi açar), renkli sekmeler.
  - Kurdeleli kartlar: %30 / %20 İNDİRİM, SEZON, POPÜLER, EN AVANTAJLI, YENİ OYUNCU.
  - Büyük ürün görselleri. 3D satın alma düğmeleri: altın = yeşil, elmas = mavi, gerçek para = gri.
- **Profil çerçeveleri:**
  - Gemini paketinden kesilen 5 çerçeve görseli (`assets/shop/fr_*.png`): Altın, Tropik, Alev, Kış Sezonu, Kraliyet. Avatar içte dinamik yuvadadır; TAKILI / TAK / fiyat / SÜRESİ DOLDU rozetleri ayrı UI öğesidir.
  - Mağaza → Profil, profil düzenleme, profil başlığı, ana menü avatarı, arkadaş listesi, oyuncu kartı ve davet penceresinde aynı bileşen (`frameHtml`, `frameDeco`, `frameCard`) kullanılır.
- **Görsel üretimi:** `www/assets/shop/_kaynak/cut.html` fuşya zemini siler, çerçeve içini ve rozeti boşaltır. `tools/make-shop-assets.ps1` başsız Edge ile PNG'leri üretir (15 dosya, ~670 KB).
- **Dil ve sürüm:** EN çevirileri eklendi. `APP_VER` 12.2.0, service worker `boompuff-v12.2.0`, Android versionCode 18.

## 12.1.2 — Genel kontrol düzeltmeleri
- **Gardırop kartları:** fiyat bandı negatif kenar boşluğuyla kartın dışına uzatılıyordu; bazı ölçeklerde (yakınlaştırma / ekran yoğunluğu) alttaki satıra biniyordu (ör. Desen sekmesi). Kart artık yatay dolgusuz, bant tam genişlikte; %80–%125 yakınlaştırmada taşma 0 ölçüldü.
- **Profil › altın/elmas (+):** sonradan atanan genel .tplus işleyicisi profil butonlarını ezip mağazayı profilin ARKASINDA açıyordu. Artık profil kapanıp mağaza doğru sekmede (Altın / Elmas) açılıyor.
- `APP_VER` 12.1.2, service worker `boompuff-v12.1.2`, Android versionCode 17.

## 12.1.1 — Nasıl Oynanır menüsü, yeni OYUNA KATIL, gardırop düzeltmeleri, fiyatlar
- **Nasıl Oynanır (`HELP`):** dağınık iki sütunlu metin yerine renkli konu menüsü; konuya dokununca o konunun ekranı açılır (‹ Konular ile geri). Metinler güncellendi (◀ ▶ ZIPLA kontrolü, "v8 —" başlıkları kaldırıldı) ve iki yeni konu eklendi: Sandık / kafa atma / harita olayları, Şans çarkı ve ödüller.
- **OYUNA KATIL (yeni tasarım, Gemini referansı):** 3D başlık, büyük EĞİTİM ve HAYATTA KAL (POPÜLER) kartları, ONLINE rozetli mor ARKADAŞLARINLA OYNA şeridi, cam ayar satırları (MOD ikonlu, OYUNCU, ZORLUK, YARDIMCI NİŞAN), ahşap çerçeveli harita + yuvarlak oklar + sayfa noktaları, SAVAŞA BAŞLA + NASIL OYNANIR?. Yatayda iki sütun, SAVAŞA BAŞLA her zaman görünür. Tüm kimlikler korundu (oyun mantığı değişmedi).
- **Gardırop düzeltmeleri:** kartlar bazı telefonlarda üst üste biniyordu (oranlı tuval boyu → sabit boy); başarım etiketi taşmıyor; kategori sekmeleri artık yana kayıyor (arka plandaki `touch-action:pan-y` engelliyordu).
- **Kostüm fiyatları yükseltildi:** her kategoride ilk ürün ucuz, diğerleri birkaç maçlık hedef. Şapkalar 80/300/550/850, kasklar 120/450/900, gözlükler 80/300/550, boyun 80/250/450, kostüm 200/600/1000, desen 150/400/750, efekt 350/700 (önce toplamlar: şapka 410, kask 390, gözlük 220). Daha önce alınanlar sahiplikte kalır.
- `APP_VER` 12.1.1, service worker `boompuff-v12.1.1`, `server/package.json` 12.1.1, Android versionCode 16.

## 12.1.0 — Telefon testi notları: yeni ekranlar, şans çarkı, video galeriye
- **Türkçe harfler (yazı tipi):** "Lilita One"da Ş ş Ğ ğ İ hiç yok, bu harfler başka yazı tipiyle görünüyordu. Bu 5 harf Rubik 800'den tamamlanıyor (`fonts/f17.woff2`, `fonts.css` sonundaki ek `@font-face`; `tools/fetch-fonts.ps1` de ekliyor).
- **Ana menü sol butonları:** taş + yeşil yosun kenar (hata gibi görünüyordu) yerine sağdakilerle aynı renkli 3D kutular. Yatayda yazıların üst üste binmesi düzeldi.
- **Günlük ŞANS ÇARKI (`WHEEL`, sol menüde ÇARK):** günde 1 ücretsiz, sonraki çevirmeler 💎 5. 9 dilim: 🪙 50 / 🪙 150 / 💎 2 / 💎 10 (nadir) / +1 Ağır Füze / +1 Hava Saldırısı / +1 Can İksiri / +1 Kalkan / TEKRAR (1 ücretsiz hak daha). Silah/iksir/kalkan envantere giriyor ve sonraki maçta otomatik kullanılıyor (her türden +1; eğitim ve yerel modda harcanmıyor). Online'da `profile.bx` → sunucu beyaz liste (`air|heal|shield`) → `start.seats[].bx`, oda sahibi uyguluyor. Ekstra iksir/kalkan `healX/shieldX`, anlık görüntüde 256/512 bayrakları; savunma butonundaki sayı 2 görünüyor.
- **Gardırop (yeni tasarım):** cam panel, 3D GARDIROP başlığı, altın sayacı (+ → mağaza), ormanlı taş kaidede karakter (menü arka planı), ikonlu kaydırılabilir kategori sekmeleri, 3'lü kart ızgarası (TAKILI etiketi, altın/elmas fiyat bandı, başarım kartları altın). **Başarımla açılan ürünler:** dokununca "Nasıl açılır: <başarım> — <ne yapmalı>" ve ilerleme çubuğu (ör. Monokl → Uzak Menzil: 800 px'ten uzağa isabet ettir, 0/1).
- **Maç sonu (yeni tasarım):** 3D ZAFER!/MAĞLUBİYET başlığı + kurdele; altın/gümüş/bronz podyum (1. sevinçli, kupalı, MVP taçlı; 2. ve 3. üzgün, gözyaşlı); cam skor tablosu (OYUNCULAR · ÖLDÜRME · HASAR · SKOR, madalyalar); SV kalkanı + yazılı XP çubuğu + XP/ALTIN/SEVİYE çipleri + ödül rozetleri; EN İYİ ATIŞ şeridi; büyük kırmızı TEKRAR OYNA. Yatay ekranda iki sütun. Podyum ve tablo aynı sıralamayı kullanıyor (`rankOrder`).
- **İlk karakter seçimi (yeni tasarım):** menü arka planı, 3D başlık, iki büyük kart, taş kaide üzerinde canlı karakter (üzerine gelince seviniyor), SEÇ butonu.
- **Seviye atlama kutlaması:** ışık hüzmeleri, altın kalkanda seviye, SEVİYE ATLADIN! kurdelesi, ödül çipleri (altın, elmas, açılan karakter), konfeti; dokununca kapanıyor. Maç sonunda seviye atlandıysa XP çubuğundan sonra da gösteriliyor.
- **Harita açılışında ATLA:** joystick sağdayken arkasında kalıyordu, artık sol altta.
- **En iyi atış videosu galeriye:** uygulamada WebView indirme yapamadığı için video yerel eklentiyle (`BpMediaPlugin.java`, `MainActivity` kaydı) **Galeri › Filmler › BOOMPUFF** klasörüne yazılıyor (Android 10+, izin gerekmiyor). Sonra **📤 PAYLAŞ** Android paylaşım menüsünü açıyor. Android 9 ve öncesinde yalnızca paylaşım. Videodaki filigran düz beyaz yazı yerine menüdeki renkli BOOMPUFF logosu (`paintLogo` / `logoBitmap`).
- `APP_VER` 12.1.0, service worker `boompuff-v12.1.0`, `server/package.json` 12.1.0, Android versionCode 15.

## 12.0.0 — Hesaplar (Firebase) ve aylık LİG
- **Giriş ekranı (`#auth`, `ACC`):** açılışta Google ile devam et / Apple ile devam et (yakında, iOS ile) / Hesap oluştur / Giriş yap / (geçici) Misafir olarak oyna. E-posta ile hesap, giriş, şifre sıfırlama. Yasal metinler oyun içinde açılır (`gizlilik.html` + çerez bölümü, `hizmet-sartlari.html`, `hesap-sil.html`).
- **`www/auth.js`:** Firebase Authentication REST API (ek SDK yok). Oturum cihazda (`bp_auth`), jeton otomatik yenilenir. Tarayıcıda Google Identity Services düğmesi, Android'de yerel Google girişi (`@capacitor-firebase/authentication`, `tools/enable-google-android.ps1` ile `google-services.json` gelince açılır). Ayarlar `www/firebase-config.js`; boşsa yalnızca misafir.
- **Sunucu (`server/league.js`, firebase-admin):** kimlik jetonu doğrulama (HTTP `Authorization: Bearer` + WebSocket `auth`), `/api/league?tab=pts|dmg|best`, `/api/league/rewards`, `/api/league/claim`, `/api/league/opt`, `/api/account/hello`, `/api/account/delete`. Oda sahibinin `result` mesajı artık koltuk başına `st:[{seat,dd,k,won}]` taşıyor.
- **Lig kuralları:** yalnızca online maçlar; odada ≥2 farklı giriş yapmış hesap, maç ≥45 sn, maç başına hasar ≤2000, hesap başına 60 sn'de 1 maç. Genel = galibiyet +30 / mağlubiyet +5 + seri bonusu (en fazla +25) + hasar/10 (en fazla +30). İlk 50 + `⋮` + kendi sıran; ilk 50 listesi sunucuda 30 sn önbellekte.
- **Aylık ödül:** ay değişince önceki ay bir kez kapanır, Genel ilk 20'ye ödül kaydı yazılır (1. 💎300+🪙5000, 2–3. 💎200+🪙3000, 4–10. 💎100+🪙1500, 11–20. 💎50+🪙800); oyuncu girişte ÖDÜLÜ AL ile alır (cihazdaki profile eklenir).
- **Hesap silme:** Profil › Profili Düzenle › Hesabı Sil (kullanıcı kaydı, lig satırları, ödüller ve Firebase hesabı silinir; cihazdaki ilerleme kalır).
- **Test:** Firebase emülatörüyle (auth + firestore) uçtan uca 18 kontrol geçti (WebSocket maç akışı, puan hesabı, hasar tavanı, misafirin sayılmaması, ilk 50 + kendi sıran, ay kapanışı/ödül tekilliği, başkasının ödülü, sıralamadan çıkma, hesap silme, 401). Kurulum: `docs/HESAP-LIG-KURULUM.md`.
- `APP_VER` 12.0.0, service worker `boompuff-v12.0.0` (+ `firebase-config.js`, `auth.js`), `server/package.json` 12.0.0 (+ firebase-admin), Android versionCode 14.

## 11.10.0 — İkmal sandığı, kafa atma, harita olayları, günün haritası, en iyi atış videosu
- **İkmal sandığı (`dropTurn`):** 4. turdan itibaren 3–5 turda bir gökten paraşütle (90 px/sn, hafif salınarak) mavi bir ikmal sandığı iniyor; ilk dokunan alıyor. İçinden: +40 can (canı eksikse) / güçlü bir silaha +1 hak (Ağır Füze, Çoklu Roket, Hava Saldırısı, Şimşek, Yapışkan) / ULTİ dolar. Oda sahibi hesaplıyor; istemciler konumu anlık görüntüden canlı alıyor (`ch` dizisine paraşüt/ikmal bayrakları eklendi). Her maçın sandık/küre zamanlaması artık kendi tohumundan başlıyor.
- **Kafa atma (`headbutt`):** rakip ~42 px yanındayken alt ortada zıplayan **🐏 KAFA AT** düğmesi (klavye: F). Turu harcıyor (atış sayılıyor): 15 hasar (Kaplan/Mega çarpanlarıyla) + güçlü itme. Online'da `hb` komutu, oda sahibi uyguluyor. Skorbordda "Kafa Atma" olarak sayılıyor.
- **Harita olayları (`mapEvent`):** volkan dışındaki haritalarda 7–9 turda bir, iki tur arasında haritaya özel olay. Orman: hindistan cevizi yağmuru. Neon Şehir: asit yağmuru (çatılar korur). Buzul: sarkıtlar düşüyor. Kayıp Çöl: kaya çığı (yuvarlanan, seken kayalar). Lanetli Liman: dev dalga (kıyıdakileri savurur). Volkandaki patlama aynen kalıyor. Duyurular istemcilere `mev` olayıyla gidiyor.
- **Günün haritası:** her gün (cihaz tarihine göre) sıradaki harita; harita kartlarında ve önizlemede 🌟 ×2 etiketi. O haritada kazanılan maçın XP ve altını ×2.
- **En iyi atış tekrarı ve video:** maçta en çok hasar veren turun kaydı (atış öncesi ve sonrası arazi kopyasıyla) saklanıyor. Sonuç ekranında **🎬 EN İYİ ATIŞ** ağır çekimde oynatıyor (en fazla 7 sn). **📤 VİDEO KAYDET** tekrarı oynatırken oyun tuvalini kaydediyor (MediaRecorder, BOOMPUFF filigranı, ses yok). Sonra düğme **📤 VİDEOYU PAYLAŞ** oluyor: paylaşım destekleniyorsa paylaşım penceresi açılıyor, yoksa dosya indiriliyor.
- `APP_VER` 11.10.0, service worker önbelleği `boompuff-v11.10.0`, `server/package.json` 11.10.0, Android versionCode 13.

## 11.9.0 — Arkadaş testi düzeltmeleri, kolay kontrol, yeni sonuç ekranı
- **Takılı kalan yön (hata):** atıştan sonraki 2 sn'lik KAÇ süresinde yürürken tur biterse, yürüme yönü yalnızca sıradaki karakter için sıfırlanıyordu. Eski karakter bir sonraki turuna kadar yürüyüp uçurumdan/suya düşüyordu. Artık sırası olmayan her karakterin yönü her karede sıfırlanıyor (online'da oda sahibinde de).
- **Sıvı uyarısı:** Ani Ölüm'de sıvı her yükseldiğinde üstte yanıp sönen şerit: SU / LAV / ASİT / KUM SEVİYESİ YÜKSELİYOR !! (`UI.liqWarn`, harita sıvı türüne göre renkli). İstemcilerde de görünüyor.
- **Mini kompas:** büyük Atış Kompası paneli kaldırıldı. Yerine yalnızca geri çekerken görünen küçük hap (silah ikonu · güç % · açı · rüzgâr +/−). Güç halkası ve açı yayı karakterin yanında kalıyor.
- **Portal kamerası:** sıradaki karakter portaldan geçince kamera elle kaydırılmış olsa bile onu takip ediyor (istemcide `pt` olayıyla). Yürümeye başlamak da kamerayı karaktere döndürüyor.
- **Kolay kontrol (mobil):** dairesel joystick yerine iki büyük ◀ ▶ butonu ve üstte büyük ZIPLA. Basılı tut = tam hızla yürü (ölü bölge ve kademeli hız yok), parmağı öbür butona kaydır = yön değiştir, yukarı kaydır = zıpla. Yön değişiminde kısa titreşim. Sağ/sol tercihi aynı.
- **Şimşek:** mermisi olmadığı için kamera hemen atış yapana dönüyordu. Artık kamera vuruş noktasında 1,8 sn kalıyor ve tur bu süre dolmadan bitmiyor (`Game.camHold`).
- **Ulti menüsü:** butonlar sağdayken menünün üstüne binmiyor (menü üstte, açıkken butonlar soluk ve dokunulmaz). İpucu satırı butonlar sağdayken sola geçiyor.
- **Tek sonuç ekranı:** tüm karakterler yan yana. Kazanan(lar) ortada zıplayarak seviniyor, kaybedenler iki yanda üzgün (gözyaşıyla). Tekli maçta kazanan ve MVP = son hayatta kalan; başında MVP yazılı kral tacı var. Takım Savaşı'nda kazanan takımın tamamı seviniyor, taç takımın en iyisinde. Skorbord da aynı MVP kuralını kullanıyor.
- **Tünel/sığınak zıplaması:** yön tuşu basılı değilken dik zıplama (yatay hız 150 → 45), havada yön kontrolü, duvara doğru basılıyken 18 px'e kadar çıkıntıya tutunma, duvara çarpınca geri sekme yerine duvarda kayma. Patlamayla savrulurken bunlar devre dışı.
- `APP_VER` 11.9.0, service worker önbelleği `boompuff-v11.9.0`, `server/package.json` 11.9.0, Android versionCode 12.

## 11.8.0 — Sıra odağı ve menzil
- **Sıra odağı (`Game.turnFocus`):** her yeni turda kamera sırası gelen oyuncuya yakınlaşıyor (oyuncunun yakınlaştırma ayarının 1,8 katı, en az 1,7, en fazla 2,6). Yaklaşık 1,35 sn bekliyor, sonra 0,85 sn'de oyuncunun normal görünümüne geri açılıyor.
  - Nişan almaya başlanır, kamera elle kaydırılır ya da atış yapılırsa odak hemen bitiyor.
  - Yalnızca görüntüyü etkiliyor; oda sahibi ve istemci kendi ekranında ayrı hesaplıyor, senkron gerekmiyor.
  - Ölüm Maçı'nda devre dışı.
- **Menzil (`RANGE_K=1.15`):** tüm fırlatılan silahların en yüksek atış hızı ×1,15 (ör. Roket 960 → 1104), menzil yaklaşık %32 arttı. Nişan önizlemesi, atış kompası ve yapay zekâ aynı değeri kullanıyor.
- `APP_VER` 11.8.0, service worker önbelleği `boompuff-v11.8.0`, `server/package.json` 11.8.0.

## 11.7.0 — Yeni silah seti, arayüz ikonları, maç içi arka planlar (Gemini)
- **Ham görseller ve araç:** Gemini sayfaları `www/assets/*/_kaynak/` içinde, yalnızca yerelde (`.gitignore`). Kesme aracı geçici bir C# betiği: eflatun (#FF00FF) anahtar, kenardan taşkın doldurma, kapalı boşlukların temizlenmesi, yumuşak kenar ve renk sızıntısı giderme, kırpma.
- **Silahlar (`assets/weapons/v2/`):** 11 silahın tamamı için elde tutulan görsel (`held/<id>.png`, en fazla 192 px) ve ikon (`icons/<id>.png`, 128 px).
  - `HELDCFG` her silah için çizim genişliğini ve el noktasını tanımlıyor.
  - Sola bakarken silah aynalanıyor, sap hep aşağıda kalıyor.
  - Hava Saldırısı telsizi ve Şimşek asası artık elde görünüyor; bunlar nişan açısıyla dönmüyor.
  - Bombalar uçarken de yeni görseli kullanıyor (oranı korunarak); yerdeki mayın da yeni görselde.
  - Silah menüsü ve alt bar ikonları yeni sette.
- **Arayüz ikonları (`assets/ui/`, 128 px):**
  - Ana menü düğmeleri (Başarılar, Arkadaşlar, Fırsatlar, Mağaza, Profil, Görevler).
  - Altın ve elmas (menü ve profil), Ayarlar dişlisi, OYUNA KATIL kılıçları, ÖZELLEŞTİR tişörtü.
  - Sohbet düğmeleri.
  - Ulti menüsü (Meteor, Şifa, Işınlanma, Mega Atış, Pus Bulutu).
  - +50 HP ve Kalkan güç düğmeleri.
  - Cephane Paketi (`i_ammo`) ve XP Desteği (`i_xp`) ikonları hazır, ama mağazada henüz kullanılmıyor.
- **Maç içi arka planlar (`assets/maps/bg_<harita>.jpg`, 2400 px, 110–190 KB):**
  - Gökyüzü, güneş, ay, yıldızlar, bulutlar ve uzak katman yerine resim çiziliyor. Resim ekranı kaplıyor ve kamerayla yavaşça kayıyor (parallax).
  - Yakın tepe katmanı (`MAPBG_NEAR`) duruyor.
  - Resim yüklenene kadar eski çizim görünüyor, sonra 0,6 sn'lik geçiş yapılıyor.
- `APP_VER` 11.7.0, service worker önbelleği `boompuff-v11.7.0`, `server/package.json` 11.7.0.

## 11.6.0 — Harita yükleme ekranı görselleri
- `www/assets/maps/load_<harita>.webp` (jungle, volcano, city, ice, desert, harbor; Gemini, 16:9) maç öncesi yükleme ekranında kodla çizilen sahnenin yerini alıyor.
  - Görsel inene kadar eski sahne görünüyor, inince 0,45 sn'lik geçişle görsele dönüyor. Yavaş yakınlaşma (Ken Burns) uygulanıyor.
  - Buzul'da kar, Volkan'da kıvılcım animasyonu görselin üstüne çiziliyor.
- Karakterler görseldeki düz zemine basıyor (`LDGY`: harita başına zemin oranı). Zemin ekranın %80'inden aşağı düşmesin diye görsel gerekirse yukarı kaydırılıyor; böylece alttaki ipucu kutusu karakterlerin üstüne binmiyor.
- Görseller açılıştan 5 sn sonra boşta önceden yükleniyor; service worker önbelleğe alıyor.
- `server.js`: `.webp` ve `.jpg` doğru içerik türüyle sunuluyor.
- `APP_VER` 11.6.0, service worker önbelleği `boompuff-v11.6.0`, `server/package.json` 11.6.0.

## 11.5.0 — Oynanış revizeleri
- **Son vuruş tekrarı:** artık ölümü gerçekten içeren kayıt oynatılıyor.
  - Hata: mermisiz anlık patlamalar (Şimşek, mayın) kayıt başlatmıyordu. Bu yüzden bir önceki turun kaydı oynatılıyordu; bu da çoğu zaman ölen oyuncunun kendi atışıydı.
  - Düzeltme: her patlama gerekirse kaydı başlatıyor (`recStart`). Önceki tura ait kayıt yalnızca içinde birinin öldüğü görülüyorsa oynatılıyor; böyle bir kayıt yoksa tekrar gösterilmiyor.
- **Silah seçimi oyuncu bazlı:** sıra geçerken her karakterin son silahı `lastW` içinde saklanıyor ve sırası gelince o silahla başlıyor. Cephanesi bittiyse Roket'e dönüyor. Online'da oda sahibi hesaplıyor, istemciye anlık görüntüyle geliyor.
- **Kaçış süresi:** insan oyuncu atış yaptıktan sonra en fazla 2 sn yürüyüp zıplayabiliyor (karakterin üstünde "KAÇ!" yazıyor). Kalan tur süresi 2 sn'den azsa o kadar; süre bittiyse kaçış yok.
  - Bu sırada tekrar ateş edilemiyor, silah gizli kalıyor.
  - Tur, kaçış bitmeden geçmiyor.
  - Online: `rt` anlık görüntüde gönderiliyor; istemci kaçış sırasında yürüme ve zıplama girdisi gönderebiliyor, oda sahibi uyguluyor.
  - Bilgisayar ve eğitim modunda kaçış yok.
- **Sohbet baloncuğu:** maç sırasında gelen mesaj, emoji ya da hızlı mesaj, gönderenin karakterinin üstünde 5 sn konuşma baloncuğu olarak görünüyor (en fazla 2 satır).
- **Ana menü:** karakter tuvaline üstten %32 pay verildi; tavşan kulakları ve boğa boynuzları kesilmiyor. Özellik etiketi kulakların üstüne alındı.
- `APP_VER` 11.5.0, service worker önbelleği `boompuff-v11.5.0`, `server/package.json` 11.5.0 (Render kurulumunu tetiklemesi için).

## 11.4.0 — Resimli ana menü (referans düzen)
- **Arka plan:** kullanıcının Gemini'de ürettiği iki görsel eklendi: `www/assets/menu/menu_bg_land.webp` (16:9) ve `menu_bg_port.webp` (9:16). Ekran oranı ≥ 0,85 ise yatay, değilse dikey görsel `cover` olarak kullanılıyor.
- **Karakter kaidede:** `MBG.layout()` taş kaidenin görseldeki konumunu ekran koordinatına çeviriyor (`--px/--py/--pw`). Karakter, oklar ve isim plakası buna göre yerleşiyor; ekran boyutu değişince yeniden hesaplanıyor. Kodla çizilen yüzen ada, bu modda yerini kaidenin üstündeki gölgeye bırakıyor.
- **İsim plakası:** karakter ustalık seviyesi kalkanı (kilitliyse 🔒) + koyu plaka içinde ad. Altında mor ÖZELLEŞTİR düğmesi.
- **Yatay ekran:**
  - Sağda geniş butonlar: OYUNA KATIL (sarı, en büyük), MAĞAZA (mavi), PROFİL (mor), GÖREVLER (yeşil, sayaçlı).
  - Sol altta yuvarlak taş butonlar: BAŞARILAR, ARKADAŞLAR, FIRSATLAR (geri sayımlı).
  - Yükseklik 560 px'in üstündeyse logo sağ altta.
- **Dikey ekran:** solda taş butonlar, sağda renkli kutular, altta OYUNA KATIL.
- **Butonlar:**
  - BAŞARILAR, Görevler ekranını Başarımlar sekmesinde açar.
  - MODLAR kutusu kaldırıldı; OYUNA KATIL aynı paneli açtığı için gizli tutuluyor (`#bPlay`).
- **Yedek davranış:** görsel yüklenemezse eski menü değişmeden kalıyor; tüm yeni kurallar `.mbgx` sınıfına bağlı.
- **Açılış ekranı (#boot):** Gemini yükleme arka planı eklendi: yatay `load_bg_land.webp`, dikey (oran < 0,85) `load_bg_port.webp`. Görsel gelene kadar eski mor geçiş görünüyor. Maç öncesi yükleme ekranı (#loading) haritayı gösterdiği için değişmedi.
- **Zafer ekranı:** kazanınca skorbordun arkasında `victory_bg.webp` (konfeti, havai fişek, ışık hüzmesi) görünüyor. Mağlubiyet ve beraberlik renkleri aynı kaldı.
- **Paneller (.mbg):** Oyuna Katıl, Görevler, Profil, Mağaza, Ayarlar, Gardırop ve Arkadaşlar ekranlarının arkasında koyu yeşil tropik yaprak deseni (`leaf_pattern.webp`, 560 px tekrar) var.
- `APP_VER` 11.4.0, service worker önbelleği `boompuff-v11.4.0`.

## 11.3.0 — Görevler/Başarımlar ve Profil yeniden tasarımı (Tropik Macera)
- **Silah kartı:** kartın tamamı (ikon, ad, çerçeve) silah menüsünü açar. Kart içeriği yalnızca değişince yeniden çiziliyor; önceden online anlık görüntülerde içerik sürekli yenilendiği için dokunuşlar kayboluyordu.
- **Pus Bulutu:** sisli oyuncu artık yalnızca karakterinin çevresindeki daireyi görüyor; haritanın geri kalanı zifiri karanlık. Diğer oyuncular ve bilgisayar turu izlenirken karartma kısmi (%62), böylece maç takip edilebiliyor. Kurallar ve senkron değişmedi; efekt yalnızca ekran katmanında.
- **Görevler & Başarımlar:** ahşap başlık plakası, Görevler/Başarımlar sekmeleri (alınmamış ödül sayacıyla), genel ilerleme kutusu (tamamlanan/toplam, ilerleme çubuğu, kalan ödüller, TÜMÜNÜ AL) ve başarım filtreleri (Tümü / Devam ediyor / Tamamlandı / Kilitli). Kartlarda istatistiğe göre renkli ikon, ilerleme çubuğu ile altın ve XP çipleri var.
  - **ÖDÜLÜ AL akışı:** görev veya başarım tamamlanınca ödül bekler ve ekrandaki düğmeyle alınır (kart parlar, altınlar uçar). Kimlik önce `unc` listesinden silindiği için ödül ikinci kez alınamaz.
  - Görev koşulları ve ödül miktarları değişmedi. Önceden otomatik alınmış ödüller ALINDI olarak görünür. Başarımla açılan kostüm kilidi eskisi gibi hemen açılır.
- **Oyuncu Profili:**
  - Üst alan: hareketli avatar ve profil çerçevesi, düzenlenebilir ad, büyük seviye rozeti, XP çubuğu ve kalan XP, altın/elmas (+ mağaza).
  - İstatistikler üç kategoride ikonlu kartlarla gösteriliyor.
  - EN ÇOK KULLANILAN SİLAHLAR: gerçek atış sayaçlarından (`stats.wu_<silah>`) ilk 3 silah; veri yoksa boş durum gösteriliyor.
  - Alt menü:
    - PROFİLİ DÜZENLE: ad, avatar, sahip olunan çerçeveler; alınmamış çerçeve mağazaya yönlendirir.
    - İSTATİSTİKLER.
    - KOLEKSİYON: karakterler (açık/kilitli, ustalık, dokununca aktif karakter olur), kullanılan kostüm, kategori bazında kostüm ilerlemesi, özel aksesuarlar/çerçeveler, Gardırop.
    - ÖDÜLLERİM: alınmamış ödüller varsa Görevler ekranını açar.
- Esc ile kapatma sırası: üstteki pencere önce kapanır (mağaza → görevler → gardırop → profil).
- `APP_VER` 11.3.0, service worker önbelleği `boompuff-v11.3.0` (eski önbellek yenilenir).
- Kayıt şeması aynı (v3). Yeni alan `unc:{}` sanitize ile eklenir; eski kayıtlar bozulmaz.

## 11.0.1 düzeltmeleri (kullanıcı geri bildirimi)
- Ana menü referans düzene geçti: karakter ortada; solda Görevler/Profil/Fırsatlar (geri sayım), sağda Mağaza/Arkadaşlar/Modlar süzülen kutular; altta mod seçici + büyük **OYNA!** (seçili modu doğrudan başlatır).
- Mağaza kartları: eşit yükseklik, görseller ve düğmeler aynı hizada.
- Gardırop: zafer efektleri (konfeti, kalpler, havai fişek, şimşek) önizlemede canlı oynar.
- Oyuna Katıl: harita önizlemesi dikeyde ortalı.
- Sunucu alanı "gelişmiş" olarak kapalı; otomatik olduğu yazıyor (yayındaki sürümde adres göndermeye gerek yok).
- Portal–dekor çakışması: portallar artık mantar/kulübe gibi dekorun üstüne kurulup onu kesmiyor (en son çare dışında).
- Alt bar: kaydırmalı silah şeridi yerine seçili silah düğmesi + açılır silah ızgarası; oyuncu kartlarında kaydırma çubuğu yok; dikeyde bar 158 → 90 px. PNG ikon yüklenemezse çizim ikonuna düşer.
- Üst bar: ad/istatistik ile seviye kutusu üst üste binmez.
- Sohbet: online maçta yüzen yeşil **SOHBET** düğmesi (okunmamış sayacı), panelde kapatma düğmesi; bekleme odasında belirgin "ODA SOHBETİ" kutusu.

## Kararlar (kullanıcı onaylı)
- Kalıcı kayıt şimdilik **cihazda** (localStorage, şema v3). Hesap/veritabanı yok.
- Gerçek ödeme hedefi: **Google Play Billing**. Sunucu doğrulaması hazır, kimlik bilgileri bekleniyor.
- Karakter güçleri: **pasif** (onaylı tablo). P2W: **hafif maç avantajı** (Cephane Paketi).

## Karakter tablosu (taban can 200)
| Karakter | Açılma | Can | Güç | Zayıf yön |
|---|---|---|---|---|
| Maymun / Arı | Başlangıç seçimi (diğeri Sv 2) | 200 | Tırmanış / Süzülme | — |
| Tavşan | Sv 4 | 200 | Süper zıplama | — |
| Tilki | Sv 7 | 200 | Hızlı koşu ×1,35 | — |
| Ayı | Sv 10 | 240 | +40 can (maç başından, kalıcı; Şifa/+50 HP 240'ı aşamaz) | — |
| Kaplan | Sv 13 | 200 | +%15 hasar | — |
| Baykuş | Sv 17 | 190 | Kendi atışları rüzgârdan %50 az etkilenir (nişan önizlemesi dahil) | −10 can |
| Yılan | Sv 21 | 200 | İsabet ettiği rakip kendi 2 turunun sonunda 6'şar zehir hasarı alır | Zıplama ×0,85 |
| Boğa | Sv 25 | 220 | Patlama itmesi ×1,35; kendisi ×0,6 savrulur | Yürüme ×0,85 |
| Ejderha | Sv 30 | 185 | Patlama yarıçapı ×1,15 (krater dahil) | −15 can |

- XP eğrisi: `100 + (seviye−1)×20` → Sv 30 ≈ 11.020 XP. Seviye başına +25×sv altın ve **+5 elmas**.
- Maç XP'sine verilen hasar/10 (en fazla 40) eklendi. Karakter ustalık seviyesi: o karakterle her 3 maçta +1 (en fazla 10).
- Eski (v2) profiller: önceki 6 karakter açık kalır (kimse karakter kaybetmez); yeni 4 karakter seviyeyle açılır.

## 200 HP
- `BASE_HP=200` (Fighter). Silah hasarları DEĞİŞMEDİ. Öldürme isabet sayısı: Roket (45) ≈5, Ağır Füze (70) 3, El Bombası (50) 4.
- Yapay zekâ savunma/şifa eşikleri can oranına göre ölçeklendi. Eğitim kuklası (400) ve Hayatta Kalma ölçeği aynı mantıkla çalışır.
- Öneri (uygulanmadı): +50 HP / Şifa → +80 (200 HP'de oransal etkisi yarıya indi).

## Yeni / değişen dosyalar
- `www/index.html` — ana menü, Oyuna Katıl paneli, mağaza, ayarlar, başlangıç seçimi, sohbet arayüzü, 4 karakter çizimi, güçler, istatistik, skorbord; v10.6'da bozulan `fonts/fonts.css` bağlantısı onarıldı.
- `www/i18n.js` — yeni metinlerin İngilizcesi; joystick konum ifadeleri nötrleştirildi.
- `www/chat-filter.js` (yeni) — TR/EN küfür filtresi; istemci + sunucu ortak.
- `www/sw.js` — önbellek v11, `/api/` önbelleğe alınmaz.
- `server/server.js` — yeni karakterler, sohbet (filtre + hız sınırı + son 30 mesaj), Cephane Paketi koltuk bilgisi, `/api/catalog`, `/api/iap/verify`.
- `server/catalog.js` (yeni) — merkezi gerçek para ürün kataloğu.
- `server/iap.js` (yeni) — Google Play doğrulaması (hizmet hesabı JWT), tekrar işleme koruması.
- `.gitignore`, `package.json`, `server/package.json` (11.0.0), `.claude/launch.json` (yerel test).

## Bekleyen dış yapılandırma (Google Play)
1. Play Console'da `server/catalog.js` içindeki kimliklerle tüketilebilir ürünler: gems_100, gems_550, gems_1200, gold_3000, gold_8000, starter_pack.
2. Google Cloud hizmet hesabı + Play Console'da API erişimi (finansal veri izni).
3. Render ortam değişkenleri: `GOOGLE_PLAY_PACKAGE=com.boompuff.game`, `GOOGLE_PLAY_SA_JSON=<JSON ya da base64>`.
4. Kalıcı disk (Render ücretli) ya da veritabanı → `IAP_LEDGER_FILE`; ücretsiz planda işlenen ödeme kaydı yeniden başlatmada silinir.
5. Uygulamaya `cordova-plugin-purchase` eklenmeli (`npm i cordova-plugin-purchase && npx cap sync android`), ardından Play iç test kanalında test hesaplarıyla deneme.
