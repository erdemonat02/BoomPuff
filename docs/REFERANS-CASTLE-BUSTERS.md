# Referans incelemesi: Castle Busters (04.12.2026)

Kaynak: `referans/Castle busters referans.mp4` (7 dk 53 sn: açılış, mağaza, ayarlar, posta kutusu, arkadaşlar, liderlik, profil, kale özelleştirme, ödül yolu, görevler, 1 maç).
Amaç ilham almak. Görseller, karakterler ve ekran düzenleri kopyalanmayacak; fikirler BoomPuff'ın kendi tarzıyla uyarlanacak.

## BoomPuff'ta zaten olanlar (ek iş gerekmez)
Ayarlar (müzik/ses/sohbet/joystick), dil düğmesi, aylık lig, arkadaş sistemi, profil (avatar/çerçeve/ad), görevler + başarımlar, günlük şans çarkı, mağazada günlük fırsatlar, seviye atlama ekranı, hasar sayıları, ani ölüm, yakınlaş/uzaklaş, tur süresi, haritada sandık/3x küresi, MVP, harita yükleme ekranları.

## Eksikler — öncelik sırasıyla

### A. Az emek, yüksek etki
1. **Tur sayacı + "son tur" afişleri.** Referansta üstte "TUR 2/14", sona doğru ekranı karartan "3 TUR KALDI / SON TUR" afişi var. Bizde yalnızca küçük saat yazısında "Tur N" var, ani ölüm uyarısız başlıyor.
   → "Ani ölüme 3 tur kaldı" geri sayım afişi + üst çubukta belirgin tur göstergesi.
2. **Maç başı VS ekranı.** Mavi/kırmızı ikiye bölünmüş ekran, iki oyuncunun adı, seviyesi, lig puanı ve dizilişi. Bizde yok (kodda VS ekranı bulunmadı).
   → Online, bilgisayara karşı ve takım maçları için 2 sn'lik VS girişi.
3. **Profil istatistikleri.** Referansta kazanma oranı, galibiyet serisi / en iyi seri, en yüksek kupa, toplam oyun süresi, "en iyi birim (MVP x kez)" var.
   → Bizde maç/galibiyet/mağlubiyet var. Eklenecekler: kazanma oranı %, mevcut ve en iyi seri, oyun süresi, en çok MVP olunan karakter, en yüksek lig puanı.
4. **Ayarlar ekranı.** Referansta dil, SFX, müzik, titreşim, bildirim, Yardım ve Destek, Discord, Gizlilik Politikası ve Satın Alımları Geri Yükle var.
   → Bizde eksik olanlar: titreşim aç/kapa (titreşim var ama kapatılamıyor), Yardım/Destek, Gizlilik politikası bağlantısı, topluluk bağlantısı (@boompuffgame), IAP açılınca "Satın alımları geri yükle".

### B. Orta emek
5. **Günlük + haftalık yenilenen görevler.** Referansta 6 günlük ve 6 haftalık görev, yenilenme sayacı, hepsi bitince bonus sandık var. Bizim görevler (MISS) tek seferlik; bitince oyuncunun geri dönme sebebi kalmıyor.
   → Günlük 3–6 ve haftalık 6 görevlik dönen havuz, "Yenilenme: 4sa 57dk" sayacı, tamamlama sandığı.
6. **Posta kutusu.** Duyuru, hediye ve telafi ödülleri, "Hepsini al" düğmesi, filtre. Bizde yok.
   → Lig sonu ödülleri, bakım telafisi ve güncelleme duyuruları için. Firebase hesapları olduğu için sunucudan gönderilebilir.
7. **Ödül yolu ekranı.** Referansta yatay kaydırılan yol üzerinde her seviyede hangi ödülün geleceği görünüyor. Bizde ödül yalnızca seviye atlayınca açılır pencerede görünüyor; oyuncu ileride ne açılacağını göremiyor.
   → 1–30 seviyeyi gösteren yol: karakter açılışları, kostümler, altın/elmas.
8. **Lig rozetleri + kilitli öğelerde "açılma koşulu".** Referansta gri kilitli öğeye dokununca "Açılma koşulu: 1710 kupaya ulaş / Sezonda ilk 100" yazıyor.
   → Aylık lig sonunda ilk 10/50/100'e profil rozeti. Gardırop ve çerçevelerde kilit sebebi ve ilerleme (ör. 108/1710).
9. **Kaybedince de ödül özeti.** Referansta "BATTLE FAILED" ekranında bile kupa/altın/odun gösteriliyor, bir de "ödülleri 2 katına çıkar" seçeneği var.
   → Kaybeden oyuncuya küçük teselli ödülü ve özet. 2x seçeneği reklam ya da elmasla verilebilir; bu bir iş modeli kararı.

### C. Büyük iş / sonraki faz
10. **Sezon bileti.** Ücretsiz + premium iki şerit. Play Billing açıldıktan sonra.
11. **Hızlı maç / rastgele eşleştirme.** "Rakip aranıyor" ekranı, iptal düğmesi, beklerken ipucu metni. Oyuncu az olduğu sürece belli süre sonra bota düşmeli.
12. **Hafta sonu turnuvası / etkinlik.** Sıralama ve katılım ödülü ("kazanamadın ama ödülün var").
13. **Teklif açılır pencereleri.** Kayıptan sonra "Hızlı destek" teklifi gibi. Aşırıya kaçarsa oyuncuyu iter; IAP sonrası dikkatli ve seyrek kullanılmalı.

### Önerilmeyen
- **Kartla karakter yükseltme** (can/hasar artışı). PvP dengesini bozar ve "parayla kazanma" algısı yaratır. BoomPuff'ın kozmetik odaklı modeli daha sağlıklı.
