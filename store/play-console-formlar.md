# BOOMPUFF — Play Console formları için yanıtlar (12.6.0, 25.12.2026)

> İlk sürüm için: **hesaplar açık (Firebase)**, **gerçek parayla satın alma kapalı**, **reklam yok**, **hedef kitle 13+**.
> Ödemeler açıldığında 4. ve 5. bölümdeki "IAP açılınca" maddelerini güncelleyin.
> Bu yanıtlar kodun incelenmesiyle hazırlandı; hukuki değerlendirme değildir.

Play Console › sol menü **Uygulamanızı yapılandırın** (Uygulama içeriği / App content) altındaki bölümler:

## 1. Gizlilik politikası
`https://boompuff.onrender.com/gizlilik.html`

## 2. Uygulama erişimi (App access)
**"Tüm işlevler özel erişim gerektirmeden kullanılabilir"** seçin.
- Gerekçe: oyun "Misafir olarak oyna" ile açılır. Lig için gereken hesap herkesin ücretsiz açabileceği bir hesaptır (e-posta veya Google).
- İnceleme ekibi yine de sorarsa açıklama: *"Oyun misafir olarak oynanabilir. Lig özelliği için giriş ekranında 'Hesap oluştur' ile ücretsiz e-posta hesabı açılabilir."*

## 3. Reklamlar
**Hayır, uygulamamda reklam yok.**

## 4. İçerik derecelendirmesi (IARC anketi)
- E-posta: boompuffgame@gmail.com · Kategori: **Oyun**

| Soru | Yanıt | Not |
|---|---|---|
| Şiddet | **Evet** → çizgi film / fantastik şiddet | Sevimli hayvanlar bombalarla birbirini eler. Kan, yaralanma, gerçekçi silah yok. |
| Korku, cinsellik, çıplaklık | Hayır | |
| Küfür / kaba dil | Hayır | Oyunun kendi metinlerinde yok. Sohbet ayrı soruda. |
| Uyuşturucu, alkol, tütün | Hayır | |
| Kumar (gerçek para) | Hayır | |
| Simüle kumar | **Hayır** | Şans çarkı yalnızca oyun içinde kazanılan elmasla çevriliyor. Gerçek parayla elmas satılmıyor. ⚠️ IAP açılınca yeniden değerlendirin. |
| Kullanıcılar etkileşime giriyor / iletişim kuruyor | **Evet** | Online maçta sohbet ve arkadaş daveti |
| Kullanıcı içerik paylaşabiliyor | **Evet** (yalnızca metin sohbet) | Küfür filtresi, oyuncu şikâyet etme ve engelleme var (12.6.0) |
| Kullanıcı konumu paylaşılıyor | Hayır | |
| Dijital ürün satın alma | **Hayır** | ⚠️ IAP açılınca **Evet** |
| Rastgele öğeler (loot box) satın alma | **Hayır** | ⚠️ IAP açılınca şans çarkı için oranlar gösterilmeli |
| Kısıtlanmamış internet erişimi | Hayır | |

Beklenen sonuç: PEGI 7 / ESRB Everyone 10+ civarı, "Kullanıcılar etkileşimde bulunur" ibaresiyle.

## 5. Hedef kitle ve içerik
- Hedef yaş grupları: **13–15, 16–17, 18 ve üzeri.** 13 yaş altını seçmeyin.
- "Uygulamanız çocukların ilgisini çekebilir mi?" → **Evet**. Gerekçe: *"Görsel stil sevimli, ama oyun online sohbet ve hesap içerdiği için 13 yaş ve üstüne yöneliktir. Reklam yoktur."*
- Bu yanıt bazen ek inceleme getirebilir; Google ek bilgi isterse aynı açıklamayı kullanın.

## 6. Veri güvenliği (Data safety)
**Genel sorular**
- Uygulama gerekli kullanıcı veri türlerinden birini topluyor veya paylaşıyor mu? → **Evet**
- Toplanan tüm veriler aktarım sırasında şifreleniyor mu? → **Evet** (https / wss)
- Kullanıcıların verilerinin silinmesini isteme yolu var mı? → **Evet**
- Hesap oluşturma: **Evet**, kullanıcı adı/e-posta/şifre ve Google ile giriş
- Hesap silme bağlantısı: `https://boompuff.onrender.com/hesap-sil.html`

**Veri türleri** (hepsi için: üçüncü taraflarla **paylaşılmıyor**; Firebase ve Render hizmet sağlayıcıdır)

| Kategori › tür | Toplanıyor | Zorunlu mu | Amaç | Not |
|---|---|---|---|---|
| Kişisel bilgiler › **E-posta adresi** | Evet | İsteğe bağlı | Hesap yönetimi | Yalnızca hesap açan |
| Kişisel bilgiler › **Ad** | Evet | İsteğe bağlı | Uygulama işlevi, Hesap yönetimi | Oyuncu adı / Google adı |
| Kişisel bilgiler › **Kullanıcı kimlikleri** | Evet | İsteğe bağlı | Hesap yönetimi | Firebase kullanıcı kimliği |
| Mesajlar › **Diğer uygulama içi mesajlar** | Evet (⚠️ 12.6.0 ile değişti: artık "geçici işleniyor" **seçilmez**) | İsteğe bağlı | Uygulama işlevi, Dolandırıcılık önleme/güvenlik | Sohbet odaya iletilir; bir oyuncu şikâyet edilirse son en fazla 10 mesajı 90 gün saklanır |
| Uygulama etkinliği › **Uygulama içi işlemler** | Evet | İsteğe bağlı | Uygulama işlevi | Lig istatistikleri (galibiyet, hasar) |
| Cihaz veya diğer kimlikler | Evet | Zorunlu | Uygulama işlevi | Online için rastgele oyuncu/arkadaş kodu |

Toplanmayanlar: konum, kişiler, fotoğraf/video (en iyi atış videosu yalnızca cihazda kaydedilir), ses, sağlık, finans, tarama geçmişi, çökme/teşhis verileri.
⚠️ IAP açılınca: **Finansal bilgiler › Satın alma geçmişi** → Toplanıyor, Uygulama işlevi.

## 7. Diğer beyanlar
| Bölüm | Yanıt |
|---|---|
| Haber uygulaması | Hayır |
| COVID-19 izleme | Hayır |
| Devlet uygulaması | Hayır |
| Finansal özellikler | Uygulamamda finansal özellik yok |
| Sağlık | Hayır |
| Reklam kimliği (Advertising ID) | **Hayır**, kullanılmıyor |

## 8. Mağaza ayarları
- Uygulama mı oyun mu: **Oyun** · Kategori: **Strateji**
- E-posta: boompuffgame@gmail.com
- Metinler ve görseller: `store/play-store-listing.md`
