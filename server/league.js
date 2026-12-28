// BOOMPUFF v12 — hesaplar + aylık LİG (yalnızca online maçlar)
// • Kimlik: Firebase Authentication. İstemci kimlik jetonunu (ID token) gönderir, sunucu firebase-admin ile doğrular.
// • Veri: Cloud Firestore. Lig puanlarını YALNIZCA bu sunucu yazar (istemci yazamaz — Firestore kuralları: tümüyle kapalı).
//     users/{uid}                         { name, sp, league (sıralamada görün), created }
//     league/{YYYY-MM}                    { finalized }
//     league/{YYYY-MM}/players/{uid}      { name, sp, pts, dmg, wins, games, streak, best, last }
//     rewards/{uid}_{YYYY-MM}             { uid, month, rank, gems, gold, claimed }
//     reports/{otomatik}                  { why, target{fid,uid,name}, from{fid,uid}, chat[], at } — v12.6: oyuncu şikâyetleri (90 gün sonra silinir)
//     saves/{uid}                         { data (oyun profili JSON'u), rev, at, lv } — v12.8: hesaba bağlı kayıt (telefon değişince ilerleme ve elmas kaybolmaz)
//     purchases/{sha256(token)}           { uid, p, grant, order, at, delivered } — v12.8: doğrulanmış satın almalar (iap.js)
//     names/{anahtar}                     { uid, name, at } — v12.3: tekil oyuncu adı (hesaplılara ayrılır; ilk gelen alır)
// • Puan (Genel): galibiyet +30, mağlubiyet +5 (katılım), seri bonusu (2. galibiyetten itibaren +5/galibiyet, en fazla +25),
//   hasar puanı = verilen hasar / 10 (en fazla +30). Sekmeler: Genel (pts), Hasar (dmg toplamı), Seri (ayın en uzun galibiyet serisi).
// • Hile önlemleri (oda sahibi fiziği çalıştırdığı için tam koruma değildir): odada en az 2 FARKLI giriş yapmış hesap,
//   maç en az 45 sn sürmeli, maç başına hasar ≤ 2000 ve öldürme ≤ 7 ile sınırlanır, bir hesap 60 sn'de en fazla 1 maç sayılır.
// • Aylık ödül: yeni ayda ilk lig isteğinde önceki ay kapatılır (bir kez), Genel sıralamada ilk 20'ye ödül kaydı yazılır;
//   oyuncu oyuna girince ödülü alır (elmas/altın cihazdaki profile eklenir).
// Ortam değişkenleri: FIREBASE_SA_JSON (hizmet hesabı JSON'u ya da base64'ü). Yerel test: FIRESTORE_EMULATOR_HOST +
// FIREBASE_AUTH_EMULATOR_HOST + FIREBASE_PROJECT_ID (ör. demo-boompuff). Hiçbiri yoksa lig kapalı ("not_configured").
'use strict';
let admin = null, db = null, auth = null, ready = false;
const TIERS = [{ to: 1, gems: 300, gold: 5000, label: '1.' }, { to: 3, gems: 200, gold: 3000, label: '2–3.' }, { to: 10, gems: 100, gold: 1500, label: '4–10.' }, { to: 20, gems: 50, gold: 800, label: '11–20.' }];
const FIELD = { pts: 'pts', dmg: 'dmg', best: 'best' };
const env = (k, d) => process.env[k] != null && process.env[k] !== '' ? +process.env[k] : d; // LEAGUE_MIN_MS / LEAGUE_UID_MS: yalnızca yerel test için
const MIN_MATCH_MS = env('LEAGUE_MIN_MS', 45000), MAX_DMG = 2000, PER_UID_MS = env('LEAGUE_UID_MS', 60000), CACHE_MS = env('LEAGUE_CACHE_MS', 30000);
const lastCount = new Map(); // uid → son sayılan maç zamanı
const CACHE = new Map();     // 'YYYY-MM:alan' → { at, list } (ilk 50)

function init() {
  try {
    const emu = process.env.FIRESTORE_EMULATOR_HOST && process.env.FIREBASE_AUTH_EMULATOR_HOST;
    let cred = null;
    if (process.env.FIREBASE_SA_JSON) { let s = process.env.FIREBASE_SA_JSON.trim(); if (!s.startsWith('{')) s = Buffer.from(s, 'base64').toString('utf8'); cred = JSON.parse(s); }
    if (!cred && !emu) return;
    admin = require('firebase-admin');
    const { initializeApp, cert } = require('firebase-admin/app');
    const app = cred ? initializeApp({ credential: cert(cred), projectId: cred.project_id }) : initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID || 'demo-boompuff' });
    db = require('firebase-admin/firestore').getFirestore(app); auth = require('firebase-admin/auth').getAuth(app); ready = true;
    console.log('LİG: Firebase bağlı' + (cred ? ' (' + cred.project_id + ')' : ' (emülatör)'));
  } catch (e) { console.error('LİG: Firebase başlatılamadı —', e.message); ready = false; }
}
init();
const configured = () => ready;
const month = (d = new Date()) => d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
const prevMonth = (d = new Date()) => month(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1)));
const monthEnd = (d = new Date()) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
const clean = (s, n) => String(s || '').replace(/[<>&"'`\u0000-\u001f]/g, '').trim().slice(0, n);

async function verify(idToken) { if (!ready || !idToken || typeof idToken !== 'string' || idToken.length > 4096) return null;
  try { const t = await auth.verifyIdToken(idToken); return { uid: t.uid, email: t.email || '', name: t.name || '' }; } catch (e) { return null; } }
async function userOf(req) { const h = req.headers.authorization || ''; return h.startsWith('Bearer ') ? verify(h.slice(7)) : null; }

// ---- v12.3: tekil oyuncu adı ----
// Anahtar: Türkçe küçük harf, I/ı/İ/i aynı, boşluklar yok sayılır → "Boom Puff", "BOOMPUFF", "boompuff" aynı ad.
// Varsayılan adlar (Oyuncu, Misafir…) kimseye ayrılmaz. Ad yalnızca giriş yapmış hesaba ayrılır; misafir ayrılmış adı seçemez.
const SHARED = new Set(['oyuncu', 'misafir', 'player', 'guest']);
const nameKey = n => clean(n, 14).toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/\s+/g, '');
const OWN = new Map(); // anahtar → { uid|null, at } — sık okunan sahip bilgisi (Firestore okuma kotası için 5 dk)
async function ownerOf(name) { if (!ready) return null; const k = nameKey(name); if (!k || SHARED.has(k)) return null;
  const c = OWN.get(k); if (c && Date.now() - c.at < 300000) return c.uid;
  const s = await db.collection('names').doc(k).get(), uid = s.exists ? s.data().uid : null; OWN.set(k, { uid, at: Date.now() }); if (OWN.size > 5000) OWN.clear(); return uid; }
// Adı bu hesaba ayır; eski ayrılmış adı serbest bırak. { ok, name } | { ok:false, code:'taken'|'empty' }
async function claimName(uid, name) { const n = clean(name, 14), k = nameKey(n); if (!k) return { ok: false, code: 'empty' };
  const uref = db.collection('users').doc(uid);
  const r = await db.runTransaction(async tx => { const us = await tx.get(uref), old = us.exists ? us.data().nameKey || '' : '';
    if (SHARED.has(k)) { if (old && old !== k) tx.delete(db.collection('names').doc(old)); tx.set(uref, { name: n, nameKey: '' }, { merge: true }); return { ok: true, name: n, freed: old }; }
    const nref = db.collection('names').doc(k), ns = await tx.get(nref);
    if (ns.exists && ns.data().uid !== uid) return { ok: false, code: 'taken' };
    tx.set(nref, { uid, name: n, at: Date.now() }); if (old && old !== k) tx.delete(db.collection('names').doc(old));
    tx.set(uref, { name: n, nameKey: k }, { merge: true }); return { ok: true, name: n, freed: old !== k ? old : '' }; });
  if (r.ok) { if (!SHARED.has(k)) OWN.set(k, { uid, at: Date.now() }); if (r.freed) OWN.delete(r.freed); }
  return r; }

// kullanıcı kaydı (ilk girişte oluşur); league varsayılan açık
// keep=true (WebSocket bağlantısı): kayıt varsa adı/karakteri ezme — ad, istemcinin HTTP 'hello' isteğinden gelir
// v12.3: hello'daki ad da ayrılır; ad başkasınınsa kayıttaki ad korunur ve nameTaken döner
async function touchUser(uid, name, sp, keep) { const ref = db.collection('users').doc(uid), s = await ref.get();
  const o = { seen: Date.now() }; let taken = false;
  if (!s.exists || !keep) { o.sp = clean(sp, 12) || 'monkey'; const c = await claimName(uid, clean(name, 14) || 'Oyuncu'); if (!c.ok) { taken = true; if (!s.exists) o.name = 'Oyuncu'; } }
  if (!s.exists) { o.league = true; o.created = Date.now(); }
  await ref.set(o, { merge: true }); const league = s.exists ? s.data().league !== false : true; return keep ? league : { league, nameTaken: taken }; }

// ---- maç sonucu (oda sahibinin 'result' mesajından) ----
// players: [{uid, name, sp, seat, league}] — yalnızca giriş yapmış oyuncular; st: [{seat, dd, k, won}]
async function recordMatch(players, st, startedAt) {
  if (!ready) return { ok: false, why: 'not_configured' };
  const uniq = [...new Set(players.map(p => p.uid))];
  if (uniq.length < 2) return { ok: false, why: 'need_2_accounts' };
  if (!startedAt || Date.now() - startedAt < MIN_MATCH_MS) return { ok: false, why: 'too_short' };
  const m = month(), now = Date.now(), done = [];
  for (const p of players) {
    if (!p.league) continue; const s = (st || []).find(x => x && x.seat === p.seat); if (!s) continue;
    if (now - (lastCount.get(p.uid) || 0) < PER_UID_MS) continue; lastCount.set(p.uid, now);
    const dd = Math.max(0, Math.min(MAX_DMG, Math.round(+s.dd || 0))), won = !!s.won;
    const ref = db.collection('league').doc(m).collection('players').doc(p.uid);
    await db.runTransaction(async tx => { const d = (await tx.get(ref)).data() || { pts: 0, dmg: 0, wins: 0, games: 0, streak: 0, best: 0 };
      const streak = won ? (d.streak || 0) + 1 : 0, bonus = won ? Math.min(25, 5 * (streak - 1)) : 0;
      const pts = (d.pts || 0) + (won ? 30 : 5) + bonus + Math.min(30, Math.round(dd / 10));
      tx.set(ref, { uid: p.uid, name: clean(p.name, 14) || 'Oyuncu', sp: clean(p.sp, 12) || 'monkey', pts, dmg: (d.dmg || 0) + dd, wins: (d.wins || 0) + (won ? 1 : 0), games: (d.games || 0) + 1, streak, best: Math.max(d.best || 0, streak), last: now }); });
    done.push(p.uid); }
  if (done.length) CACHE.clear();
  return { ok: true, n: done.length };
}

// ---- önceki ayı kapat ve ödülleri yaz (bir kez) ----
async function finalizePrev() { if (!ready) return; const pm = prevMonth(), ref = db.collection('league').doc(pm);
  const go = await db.runTransaction(async tx => { const s = await tx.get(ref); if (s.exists && s.data().finalized) return false; tx.set(ref, { finalized: Date.now() }, { merge: true }); return true; });
  if (!go) return; const q = await ref.collection('players').orderBy('pts', 'desc').limit(20).get(); let rank = 0; const b = db.batch();
  q.forEach(d => { rank++; const t = TIERS.find(x => rank <= x.to); if (!t || !(d.data().pts > 0)) return;
    b.set(db.collection('rewards').doc(d.id + '_' + pm), { uid: d.id, month: pm, rank, gems: t.gems, gold: t.gold, claimed: false, at: Date.now() }); });
  await b.commit(); console.log('LİG: ' + pm + ' kapatıldı, ödül sayısı', rank); }

// ---- sıralama ----
async function board(tab, me) { const f = FIELD[tab] || 'pts', m = month(), col = db.collection('league').doc(m).collection('players');
  finalizePrev().catch(e => console.error('LİG kapanış hatası', e.message));
  // ilk 50 listesi 30 sn önbellekte (Firebase ücretsiz kotası: her açılış 50 okuma yerine 30 sn'de bir); maç işlenince temizlenir
  const ck = m + ':' + f; let top = CACHE.get(ck);
  if (!top || Date.now() - top.at > CACHE_MS) { const q = await col.orderBy(f, 'desc').limit(50).get(); const list = []; let r = 0;
    q.forEach(d => { r++; const x = d.data(); list.push({ id: d.id, r, name: x.name, sp: x.sp, v: x[f] || 0, w: x.wins || 0, g: x.games || 0 }); }); top = { at: Date.now(), list }; CACHE.set(ck, top); }
  let mine = null; const rows = top.list.map(x => { const it = { r: x.r, name: x.name, sp: x.sp, v: x.v, w: x.w, g: x.g, me: !!(me && x.id === me.uid) }; if (it.me) mine = it; return it; });
  if (me && !mine) { const s = await col.doc(me.uid).get(); if (s.exists) { const x = s.data(), v = x[f] || 0, above = (await col.where(f, '>', v).count().get()).data().count;
    mine = { r: above + 1, name: x.name, sp: x.sp, v, w: x.wins || 0, g: x.games || 0, me: true, out: true }; } }
  let opt = null; if (me) { const u = await db.collection('users').doc(me.uid).get(); opt = u.exists ? u.data().league !== false : true; }
  return { ok: true, month: m, ends: monthEnd(), tab: f, rows, me: mine, league: opt, tiers: TIERS }; }

async function rewards(me) { const q = await db.collection('rewards').where('uid', '==', me.uid).where('claimed', '==', false).limit(5).get(); const out = []; q.forEach(d => out.push({ id: d.id, ...d.data() })); return out; }
async function claim(me, id) { const ref = db.collection('rewards').doc(clean(id, 60));
  return db.runTransaction(async tx => { const s = await tx.get(ref); if (!s.exists || s.data().uid !== me.uid || s.data().claimed) return null; tx.update(ref, { claimed: true, claimedAt: Date.now() }); const d = s.data(); return { gems: d.gems, gold: d.gold, rank: d.rank, month: d.month }; }); }
async function setOpt(me, on) { await db.collection('users').doc(me.uid).set({ league: !!on }, { merge: true }); if (!on) { await db.collection('league').doc(month()).collection('players').doc(me.uid).delete(); CACHE.clear(); } return { ok: true, league: !!on }; }
// v12.6: oyuncu şikâyeti. Firebase konsolu › Firestore › reports koleksiyonundan incelenir; 90 günden eskiler yeni şikâyet geldikçe silinir.
async function report(o) { console.log('ŞİKÂYET', o.why, o.target.fid); if (!ready) return;
  const col = db.collection('reports'); await col.add({ ...o, at: Date.now() });
  col.where('at', '<', Date.now() - 90 * 864e5).limit(50).get().then(s => { if (s.empty) return; const b = db.batch(); s.forEach(d => b.delete(d.ref)); return b.commit(); }).catch(e => console.error('ŞİKÂYET temizliği', e.message)); }
// Hesap silme (Google Play kuralı): kullanıcı kaydı, bu ayın ve geçen ayın lig satırı, ödülleri ve Firebase hesabı silinir.
async function deleteAccount(me) { const b = db.batch(), us = await db.collection('users').doc(me.uid).get(), nk = us.exists ? us.data().nameKey || '' : '';
  if (nk) { const ns = await db.collection('names').doc(nk).get(); if (ns.exists && ns.data().uid === me.uid) b.delete(ns.ref); OWN.delete(nk); } // v12.3: ayrılmış ad serbest kalır
  b.delete(db.collection('users').doc(me.uid)); b.delete(db.collection('saves').doc(me.uid));
  (await db.collection('purchases').where('uid', '==', me.uid).get()).forEach(d => b.update(d.ref, { uid: 'silindi' })); // ödeme kaydı hesapla ilişkisi koparılarak kalır (aynı ödeme yeniden kullanılamasın)
  for (const m of [month(), prevMonth()]) b.delete(db.collection('league').doc(m).collection('players').doc(me.uid));
  (await db.collection('rewards').where('uid', '==', me.uid).get()).forEach(d => b.delete(d.ref));
  const rep = new Map(); for (const k of ['target.uid', 'from.uid']) (await db.collection('reports').where(k, '==', me.uid).limit(200).get()).forEach(d => rep.set(d.id, d.ref)); rep.forEach(x => b.delete(x)); // v12.6
  await b.commit(); CACHE.clear();
  try { await auth.deleteUser(me.uid); } catch (e) {} return { ok: true }; }

// ---- v12.8: hesaba bağlı oyun kaydı ----
// İstemci son bildiği sürümü (base) gönderir. Kayıt başka cihazda ilerlemişse ezilmez: 409 + sunucudaki sürüm döner, oyuncu hangisini kullanacağını seçer.
const SAVE_MAX = 200 * 1024;
async function getSave(me) { const s = await db.collection('saves').doc(me.uid).get(); return s.exists ? { data: s.data().data, rev: s.data().rev, at: s.data().at } : null; }
async function putSave(me, j) { const data = j && typeof j.data === 'string' ? j.data : ''; if (!data || Buffer.byteLength(data) > SAVE_MAX) return [400, { ok: false, code: 'bad' }];
  let o; try { o = JSON.parse(data); } catch (e) { return [400, { ok: false, code: 'bad' }]; } if (!o || typeof o !== 'object' || Array.isArray(o)) return [400, { ok: false, code: 'bad' }];
  const ref = db.collection('saves').doc(me.uid);
  return db.runTransaction(async tx => { const s = await tx.get(ref), cur = s.exists ? s.data().rev : 0;
    if (cur !== (+j.base || 0) && !j.force) return [409, { ok: false, code: 'conflict', rev: cur }];
    const rev = cur + 1; tx.set(ref, { data, rev, at: Date.now(), lv: Math.max(1, Math.floor(+o.level || 1)) }); return [200, { ok: true, rev }]; }); }

// ---- HTTP uçları (/api/league…, /api/account…) ----
function handle(req, res, u, out, body) {
  if (!u.pathname.startsWith('/api/league') && !u.pathname.startsWith('/api/account')) return false;
  if (!ready) { out(200, { ok: false, code: 'not_configured' }); return true; }
  (async () => { const me = await userOf(req);
    if (u.pathname === '/api/league' && req.method === 'GET') return out(200, await board(u.searchParams.get('tab'), me));
    // v12.3: ad uygun mu? (misafir de sorar) → { ok, free }. Kendi adın her zaman uygundur.
    if (u.pathname === '/api/account/name' && req.method === 'GET') { const n = u.searchParams.get('n') || '', o = await ownerOf(n); return out(200, { ok: true, free: !o || !!(me && o === me.uid) }); }
    if (!me) return out(401, { ok: false, code: 'auth' });
    if (u.pathname === '/api/account/name' && req.method === 'POST') { const j = await body(), r = await claimName(me.uid, j && j.name); return out(r.ok ? 200 : 409, r); }
    if (u.pathname === '/api/account/hello' && req.method === 'POST') { const j = await body(), t = await touchUser(me.uid, j && j.name || me.name, j && j.sp); return out(200, { ok: true, league: t.league, nameTaken: t.nameTaken }); }
    if (u.pathname === '/api/league/rewards' && req.method === 'GET') return out(200, { ok: true, list: await rewards(me) });
    if (u.pathname === '/api/league/claim' && req.method === 'POST') { const j = await body(), g = await claim(me, j && j.id); return out(g ? 200 : 409, g ? { ok: true, grant: g } : { ok: false, code: 'claimed' }); }
    if (u.pathname === '/api/league/opt' && req.method === 'POST') { const j = await body(); return out(200, await setOpt(me, j && j.on)); }
    if (u.pathname === '/api/account/save' && req.method === 'GET') return out(200, { ok: true, save: await getSave(me) });
    if (u.pathname === '/api/account/save' && req.method === 'POST') { const [c, o] = await putSave(me, await body(SAVE_MAX * 2)); return out(c, o); }
    if (u.pathname === '/api/account/delete' && req.method === 'POST') return out(200, await deleteAccount(me));
    out(404, { ok: false });
  })().catch(e => { console.error('LİG API hatası', e.message); out(500, { ok: false, code: 'error' }); });
  return true;
}
module.exports = { configured, db: () => ready ? db : null, userOf, report, verify, touchUser, recordMatch, handle, month, TIERS, ownerOf, claimName, nameKey, _finalizePrev: finalizePrev, _setDb: d => { db = d; ready = !!d; }, _setAuth: a => { auth = a; } }; // _setDb: yalnızca birim testi
