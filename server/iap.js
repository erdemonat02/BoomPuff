// BOOMPUFF v12.8 — Google Play uygulama içi satın alma (sunucu tarafı).
// Akış: oyuncu HESABIYLA girişli olmalı → cihaz Google Play'den satın alır → POST /api/iap/verify {productId, purchaseToken} (Bearer kimlik jetonu)
//  → sunucu Google Play Developer API ile doğrular → Firestore purchases/{sha256(token)} kaydı açılır → içerik (grant) döner
//  → cihaz içeriği ekler, hesaba kaydeder, POST /api/iap/ack ile "teslim edildi" der ve satın almayı tüketir (finish).
//  Teslimden önce uygulama kapanırsa aynı hesap aynı satın almayı yeniden sorar ve içeriği alır; teslim edilmiş kayıt ikinci kez verilmez.
// Ortam değişkenleri (Render → Environment):
//   GOOGLE_PLAY_PACKAGE   com.boompuff.game — ÖDEMELERİ AÇAN ANAHTAR. Boşsa gerçek para ürünleri oyunda hiç görünmez.
//   GOOGLE_PLAY_SA_JSON   (isteğe bağlı) ayrı hizmet hesabı. Boşsa FIREBASE_SA_JSON'daki hesap kullanılır; o e-posta Play Console'a davet edilmiş olmalı.
'use strict';
const crypto = require('crypto');
const { byId } = require('./catalog');
const LEAGUE = require('./league');
const PKG = (process.env.GOOGLE_PLAY_PACKAGE || '').trim();
let SA = null;
try { const raw = (process.env.GOOGLE_PLAY_SA_JSON || process.env.FIREBASE_SA_JSON || '').trim(); if (raw) SA = JSON.parse(raw.startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8')); } catch (e) { console.error('ÖDEME: hizmet hesabı okunamadı'); }
const configured = () => !!(PKG && SA && SA.client_email && SA.private_key && LEAGUE.db());
const sha = t => crypto.createHash('sha256').update(String(t)).digest('hex');
const acctOf = uid => sha('bp:' + uid); // istemci satın alırken aynı değeri Google'a verir (obfuscatedAccountId)
const pending = new Set();   // aynı anda gelen iki istek de işlenmesin

let tok = null;
async function accessToken() {
  if (tok && tok.exp > Date.now() + 60000) return tok.v;
  const now = Math.floor(Date.now() / 1000), b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const body = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: SA.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const sig = crypto.createSign('RSA-SHA256').update(body).sign(SA.private_key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + body + '.' + sig });
  if (!r.ok) throw new Error('oauth ' + r.status);
  const j = await r.json(); tok = { v: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 }; return tok.v;
}
const no = (c, code, msg) => [c, { ok: false, code, msg }];

async function verify(me, body) {
  if (!configured()) return no(503, 'not_configured', 'Ödeme doğrulaması henüz yapılandırılmadı.');
  if (!me) return no(401, 'auth', 'Satın almanın hesabına eklenmesi için giriş yap.');
  const product = byId(body && body.productId), token = body && typeof body.purchaseToken === 'string' ? body.purchaseToken : '';
  if (!product || !token || token.length > 4096) return no(400, 'bad', 'Geçersiz ürün ya da ödeme bilgisi.');
  const k = sha(token), ref = LEAGUE.db().collection('purchases').doc(k);
  if (pending.has(k)) return no(429, 'busy', 'Bu ödeme şu an işleniyor.');
  pending.add(k);
  try {
    // daha önce doğrulanmış mı? teslim edilmediyse aynı hesaba içerik yeniden döner
    const old = await ref.get();
    if (old.exists) { const d = old.data();
      if (d.uid !== me.uid) return no(409, 'other', 'Bu satın alma başka bir BOOMPUFF hesabına ait. O hesapla giriş yap.');
      return d.delivered ? no(409, 'already', 'Bu ödeme daha önce işlendi.') : [200, { ok: true, productId: d.p, grant: d.grant, again: true }]; }
    const at = await accessToken();
    const r = await fetch(`https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodeURIComponent(PKG)}/purchases/products/${encodeURIComponent(product.id)}/tokens/${encodeURIComponent(token)}`, { headers: { authorization: 'Bearer ' + at } });
    if ([400, 404, 410].includes(r.status)) return no(402, 'invalid', 'Ödeme Google Play tarafından doğrulanamadı.');
    if (!r.ok) { console.error('ÖDEME: Google Play yanıtı', r.status); return no(502, 'upstream', 'Google Play şu an yanıt vermiyor; birazdan yeniden denenecek.'); }
    const g = await r.json();
    if (g.purchaseState !== 0) return g.purchaseState === 2 ? no(402, 'pending', 'Ödeme beklemede; onaylanınca eklenecek.') : no(402, 'cancelled', 'Ödeme iptal edilmiş.');
    if (g.obfuscatedExternalAccountId && g.obfuscatedExternalAccountId !== acctOf(me.uid)) return no(409, 'other', 'Bu satın alma başka bir BOOMPUFF hesabına ait. O hesapla giriş yap.');
    if (g.consumptionState === 1) return no(409, 'already', 'Bu ödeme daha önce kullanılmış.');
    const n = Math.max(1, Math.min(10, Math.floor(+g.quantity || 1))), grant = {}; for (const q in product.grant) grant[q] = typeof product.grant[q] === 'number' ? product.grant[q] * n : product.grant[q];
    await ref.create({ uid: me.uid, p: product.id, n, grant, order: g.orderId || null, test: g.purchaseType === 0, at: Date.now(), delivered: false });
    console.log('ÖDEME: doğrulandı', product.id, g.purchaseType === 0 ? '(test)' : '');
    return [200, { ok: true, productId: product.id, grant }];
  } catch (e) { console.error('ÖDEME: doğrulama hatası', e.message); return no(502, 'error', 'Doğrulama sırasında hata oluştu; yeniden denenecek.'); }
  finally { pending.delete(k); }
}
async function ack(me, body) {
  if (!LEAGUE.db()) return no(503, 'not_configured', ''); if (!me) return no(401, 'auth', '');
  const token = body && typeof body.purchaseToken === 'string' ? body.purchaseToken : ''; if (!token) return no(400, 'bad', '');
  const ref = LEAGUE.db().collection('purchases').doc(sha(token)), s = await ref.get();
  if (!s.exists || s.data().uid !== me.uid) return no(404, 'none', '');
  if (!s.data().delivered) await ref.set({ delivered: true, deliveredAt: Date.now() }, { merge: true });
  return [200, { ok: true }];
}
module.exports = { verify, ack, configured, acctOf };