// BOOMPUFF v11 — merkezi ürün kataloğu (gerçek para ürünleri). Fiyat ve içerik YALNIZCA burada tanımlanır.
// • id'ler Google Play Console → Uygulama içi ürünler bölümünde AYNI kimlikle "tüketilebilir" ürün olarak oluşturulmalıdır.
// • Görünen fiyat (price) yalnızca bilgi amaçlıdır; gerçek fiyatı ve para birimini Google Play belirler (cihazda mağazadan okunur).
// • grant: doğrulanmış ödeme karşılığı hesaba eklenecek içerik. İstemci bu tabloyu DEĞİŞTİREMEZ; sunucu doğrulamasından sonra döner.
'use strict';
const PRODUCTS = [
  { id: 'gems_100', title: 'Bir Avuç Elmas', price: '₺29,99', grant: { gems: 100 } },
  { id: 'gems_250', title: 'Elmas Yığını', price: '₺64,99', grant: { gems: 250 } },
  { id: 'gems_550', title: 'Elmas Kesesi', price: '₺129,99', grant: { gems: 550 }, tag: 'POPÜLER' },
  { id: 'gems_1200', title: 'Elmas Keseleri', price: '₺249,99', grant: { gems: 1200 } },
  { id: 'gems_2600', title: 'Elmas Sandığı', price: '₺499,99', grant: { gems: 2600 } },
  { id: 'gems_6000', title: 'Elmas Hazinesi', price: '₺999,99', grant: { gems: 6000 }, tag: 'EN AVANTAJLI' },
  { id: 'gold_3000', title: 'Bir Avuç Altın', price: '₺24,99', grant: { gold: 3000 } },
  { id: 'gold_8000', title: 'Altın Yığını', price: '₺54,99', grant: { gold: 8000 } },
  { id: 'gold_18000', title: 'Altın Kesesi', price: '₺109,99', grant: { gold: 18000 }, tag: 'POPÜLER' },
  { id: 'gold_40000', title: 'Altın Keseleri', price: '₺229,99', grant: { gold: 40000 } },
  { id: 'gold_70000', title: 'Altın Sandığı', price: '₺379,99', grant: { gold: 70000 } },
  { id: 'gold_150000', title: 'Altın Hazinesi', price: '₺749,99', grant: { gold: 150000 }, tag: 'EN AVANTAJLI' },
  { id: 'starter_pack', title: 'Kaşif Paketi (tek sefer)', price: '₺39,99', grant: { gems: 250, gold: 2500, frame: 'tropic', boost: 3 }, once: true, tag: 'YENİ OYUNCU' },
  { id: 'warrior_pack', title: 'Savaşçı Paketi', price: '₺99,99', grant: { gems: 350, gold: 6000, boost: 5 } },
  { id: 'treasure_pack', title: 'Hazine Paketi', price: '₺299,99', grant: { gems: 1200, gold: 25000, boost: 10 }, tag: 'EN AVANTAJLI' },
];
const byId = id => PRODUCTS.find(p => p.id === id) || null;
module.exports = { PRODUCTS, byId };
