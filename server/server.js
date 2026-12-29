// Copyright (c) 2025-2026 Muhammed Erdem Onat (BOOMPUFF). Tüm hakları saklıdır / All rights reserved. Bkz. LICENSE.
// BOOMPUFF v10 — online oda sunucusu (Node.js + WebSocket)
// • Oda oluşturma / 6 haneli davet kodu / herkese açık oda listesi / 2–8 kişi / hazır durumu / ayrılma
// • Maç sırasında oyun durumu "oda sahibi otoritesi" ile akar: oda sahibinin istemcisi fiziği çalıştırır,
//   diğer oyuncuların girdileri sunucu üzerinden ona iletilir; durum anlık görüntüleri ve patlama/arazi olayları herkese yayılır.
//   Sunucu: koltuk/sıra sahipliğini doğrular (bir oyuncu yalnızca kendi koltuğu adına girdi gönderebilir), sonuç bildirimini
//   yalnızca oda sahibinden kabul eder ve kazananın odada olduğunu kontrol eder.
// • Kopma: oturum jetonu ile 60 sn içinde aynı koltuğa yeniden bağlanma; oda sahibi koparsa 45 sn beklenir, dönmezse oda kapanır.
// • Aynı süreç oyunun statik dosyalarını da sunar (STATIC_DIR) → tek bir web servisi olarak yayınlanabilir.
// Ortam değişkenleri: PORT, STATIC_DIR, ALLOWED_ORIGINS (virgülle; boşsa hepsi). v12 lig/hesaplar için: FIREBASE_SA_JSON (bkz. league.js);
// yoksa oyun eskisi gibi çalışır, yalnızca lig kapalı olur.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { WebSocketServer } = require('ws');
const PORT = +process.env.PORT || 8787;
const ROOT = path.resolve(__dirname, process.env.STATIC_DIR || '../www');
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
const VERSION = 1, MAX_MSG = 96 * 1024, RECONNECT_MS = 60000, HOST_WAIT_MS = 45000, LOBBY_GRACE_MS = 20000;
// v11: sohbet filtresi (istemciyle aynı dosya), ürün kataloğu ve Google Play doğrulaması
const CHATF = require(path.join(__dirname, '..', 'www', 'chat-filter.js'));
const CATALOG = require('./catalog'), IAP = require('./iap');
const LEAGUE = require('./league'); // v12: hesaplar + aylık lig (Firebase; yapılandırılmamışsa kapalı)
const EMOJI = ['😀', '😂', '😎', '😡', '😭', '👍', '👏', '🔥', '💥', '❤️', '🎉', '🤔', '😱', '🙏', '💪', '🐵'];
const QUICK = ['hi', 'gg', 'nice', 'oops', 'wait', 'go', 'thanks', 'sorry']; // hazır mesaj kimlikleri (metin istemcide, dil başına)
const MIME = { '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.md': 'text/plain; charset=utf-8' };

// ---------- statik dosyalar + sağlık kontrolü ----------
const server = http.createServer((req, res) => {
  let u; try { u = new URL(req.url, 'http://x'); } catch (e) { res.writeHead(400); return res.end('400'); } // v12.2.3: ör. "//[" çökertmesin
  if (u.pathname === '/health') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ ok: true, rooms: rooms.size, v: VERSION })); }
  // v11: ürün kataloğu (herkese açık bilgi) + satın alma doğrulaması. Uygulama (capacitor) farklı kökenden çağırdığı için CORS açık.
  if (u.pathname.startsWith('/api/')) {
    const H = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type,authorization', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'cache-control': 'no-store' };
    const out = (c, o) => { res.writeHead(c, H); res.end(JSON.stringify(o)); };
    if (req.method === 'OPTIONS') { res.writeHead(204, H); return res.end(); }
    if (u.pathname === '/api/catalog' && req.method === 'GET') return out(200, { products: CATALOG.PRODUCTS.map(p => ({ id: p.id, title: p.title, price: p.price, grant: p.grant, tag: p.tag || null, once: !!p.once })), payments: IAP.configured() ? 'google_play' : 'not_configured' });
    // gövde: parçalar bayt olarak birleştirilir (Türkçe harfler parça sınırında bozulmasın); sınır aşılırsa bağlantı kesilir
    const body = (max = 8192) => new Promise(ok => { const a = []; let n = 0; req.on('data', d => { n += d.length; if (n > max) return req.destroy(); a.push(d); }); req.on('end', () => { try { ok(JSON.parse(Buffer.concat(a).toString('utf8') || '{}')); } catch (e) { ok(null); } }); });
    if ((u.pathname === '/api/iap/verify' || u.pathname === '/api/iap/ack') && req.method === 'POST') {
      (async () => { const j = await body(), me = await LEAGUE.userOf(req); const [c, o] = await (u.pathname.endsWith('ack') ? IAP.ack : IAP.verify)(me, j); out(c, o); })().catch(e => { console.error('ÖDEME API hatası', e.message); out(500, { ok: false, code: 'error' }); });
      return;
    }
    if (LEAGUE.handle(req, res, u, out, body)) return; // v12: /api/league…, /api/account…
    return out(404, { ok: false });
  }
  // v12.2.3: bozuk %-kodlu adres (ör. /%E0%A4%A) decodeURIComponent'te hata fırlatıp sunucuyu çökertiyordu → 400
  let p; try { p = decodeURIComponent(u.pathname); } catch (e) { res.writeHead(400); return res.end('400'); }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, path.normalize(p).replace(/^([/\\])+/, ''));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end('404'); } res.writeHead(200, { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-cache' }); res.end(b); });
});

// ---------- odalar ----------
const rooms = new Map();      // code → room
const sessions = new Map();   // token → player
const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => { for (;;) { let c = ''; for (let i = 0; i < 6; i++) c += ALPH[crypto.randomInt(ALPH.length)]; if (!rooms.has(c)) return c; } };
const clean = (s, n) => String(s || '').replace(/[<>&"'`\u0000-\u001f]/g, '').trim().slice(0, n);
const SPECIES = ['rabbit', 'monkey', 'bear', 'bee', 'tiger', 'fox', 'owl', 'snake', 'bull', 'dragon'], MAPS = ['jungle', 'volcano', 'city', 'ice', 'desert', 'harbor', 'moon', 'random'];
// v12.7: Ay Üssü'nü (7. harita) yalnızca mv >= 7 gönderen sürümler tanır; odada eski sürüm varsa seçilemez ve rastgeleye girmez
const mapsFor = r => r.players.every(q => q.mv >= 7) ? 7 : 6;
const DM_DUR = [90, 120, 180]; // v10.4: Ölüm Maçı süre seçenekleri (sn)
const send = (ws, o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
const pub = r => ({ code: r.code, host: r.host, cap: r.cap, map: r.map, turn: r.turn, pub: r.pub, state: r.state, mode: r.mode || 'classic', dur: r.dur || 120,
  players: r.players.map(p => ({ id: p.id, fid: p.fid || '', name: p.name, sp: p.sp, cos: p.cos, fr: p.fr || '', ready: p.ready, seat: p.seat, online: !!p.ws })) });

// ---------- v12.2: ARKADAŞLAR ----------
// Her cihazın kalıcı 8 karakterlik arkadaş kodu (fid) vardır (istemcide üretilir, profile mesajıyla gelir).
// Sunucu yalnızca bellekte tutar: kim bağlı (byFid) + son görülme (seen). Arkadaş listesi cihazda saklanır.
// Durum: on (menüde) · lobby (bir odada bekliyor) · game (maçta) · off (bağlı değil; son görülme).
const FID_RE = /^[A-HJ-NP-Z2-9]{8}$/;
const byFid = new Map(), seen = new Map();
function touchSeen(p) { if (!p.fid) return; seen.delete(p.fid); seen.set(p.fid, { name: p.name, sp: p.sp, fr: p.fr || '', t: Date.now() }); if (seen.size > 20000) seen.delete(seen.keys().next().value); }
function fstate(f, asker) {
  const q = byFid.get(f), s = seen.get(f);
  if (q && q.ws) { const r = q.room && rooms.get(q.room), o = { id: f, name: q.name, sp: q.sp, fr: q.fr || '', st: r ? (r.state === 'playing' ? 'game' : 'lobby') : 'on' };
    if (r && r.state === 'playing') o.el = Date.now() - r.startedAt; // maç süresi (ms) — istemci saatinden bağımsız
    // karşılıklı arkadaşsa (o da seni eklediyse) lobideki odasının kodu verilir → "Katıl"
    if (r && r.state === 'lobby' && r.players.length < r.cap && asker && asker.fid && q.flist && q.flist.has(asker.fid)) o.code = r.code;
    return o; }
  return s ? { id: f, name: s.name, sp: s.sp, fr: s.fr, st: 'off', ago: Date.now() - s.t } : { id: f, st: 'off' };
}
// v12.6: arkadaşlık isteği — istek ve cevap karşı tarafa iletilir; o an bağlı değilse bellekte bekler ve bağlanınca verilir.
// Sunucu yeniden başlarsa bekleyenler silinir: istemci cevaplanmamış isteklerini her bağlanışta yeniden gönderir ('freq').
const frWait = new Map(); // alıcı fid → Map(tür+gönderen → mesaj)
const card = p => ({ id: p.fid, name: p.name, sp: p.sp, fr: p.fr || '' });
function frSend(to, o) { const q = byFid.get(to), k = (o.t === 'freq' ? 'q' : 'a') + o.from.id;
  if (q && q.ws) { // eski sürüm istek bilmez: ona "seni ekledi" bildirimi gider, o da eklerse kabul sayılır
    if (q.fv >= 2) send(q.ws, o); else if (o.t === 'freq') send(q.ws, { t: 'fadd', from: o.from }); return; }
  let m = frWait.get(to); if (!m) { if (frWait.size >= 5000) frWait.delete(frWait.keys().next().value); frWait.set(to, m = new Map()); }
  if (o.t === 'frans' && o.a === 'cx') m.delete('q' + o.from.id);
  m.delete(k); m.set(k, o); if (m.size > 40) m.delete(m.keys().next().value); }
function frFlush(p) { const m = p.fid && byFid.get(p.fid) === p && frWait.get(p.fid); if (!m) return; frWait.delete(p.fid); for (const o of m.values()) frSend(p.fid, o); }
const rate = (p, k, n, ms) => { const now = Date.now(); p[k] = (p[k] || []).filter(t => now - t < ms); if (p[k].length >= n) return false; p[k].push(now); return true; };
const bcast = (r, o, except) => { for (const p of r.players) if (p.ws && p !== except) send(p.ws, o); };
const roomInfo = r => bcast(r, { t: 'room', room: pub(r) });
const hostOf = r => r.players.find(p => p.id === r.host);

function leaveRoom(p, why) {
  const r = p.room && rooms.get(p.room); p.room = null; if (!r) return;
  r.players = r.players.filter(q => q !== p); p.ready = false;
  if (!r.players.length) { clearTimeout(r.hostTimer); rooms.delete(r.code); return; }
  if (r.host === p.id) {
    if (r.state === 'lobby') { r.host = r.players[0].id; roomInfo(r); }
    else { bcast(r, { t: 'closed', why: 'host-left' }); for (const q of r.players) q.room = null; clearTimeout(r.hostTimer); rooms.delete(r.code); return; }
  } else if (r.state === 'playing') { bcast(r, { t: 'presence', seat: p.seat, online: false, left: true }); }
  roomInfo(r);
}

// v12.3: başka bir hesaba ayrılmış adı kullanan bağlantı odada "Oyuncu" görünür (değiştirilmiş istemciye karşı da).
// Sahibi henüz 'auth' göndermediyse geçici olarak "Oyuncu" görünür; auth gelince adı geri verilir.
function guardName(ws, p) { const want = p.want; if (!want || !LEAGUE.configured()) return;
  LEAGUE.ownerOf(want).then(o => { if (p.want !== want) return; const bad = !!(o && o !== p.uid), nm = bad ? 'Oyuncu' : want;
    if (p.name !== nm) { p.name = nm; const rr = p.room && rooms.get(p.room); if (rr) roomInfo(rr); }
    // uyarı: giriş yapmamış bağlantıda 4 sn beklenir (asıl sahip 'auth'u profile'dan sonra gönderebilir)
    const warn = () => { if (p.want === want && p.name === 'Oyuncu' && !p.nameWarned && ws.readyState === 1) { p.nameWarned = 1; send(ws, { t: 'err', code: 'name', msg: `"${want}" adı başka bir oyuncuya ait; online'da "Oyuncu" görüneceksin. Profilden yeni bir ad seç.` }); } };
    if (bad) { if (p.uid) warn(); else setTimeout(warn, 4000); }
  }).catch(() => {}); }

function onMessage(ws, p, m) {
  const r = p.room && rooms.get(p.room);
  switch (m.t) {
    case 'profile': p.name = clean(m.name, 14) || 'Oyuncu'; if (CHATF.isBad(p.name)) p.name = 'Oyuncu'; p.want = p.name; guardName(ws, p); p.sp = SPECIES.includes(m.sp) ? m.sp : 'monkey'; p.cos = {}; if (m.cos && typeof m.cos === 'object') for (const k of ['hat', 'helmet', 'glasses', 'neck', 'outfit', 'pattern', 'fx']) if (typeof m.cos[k] === 'string') p.cos[k] = clean(m.cos[k], 16);
      p.bo = m.bo === 'ammo' ? 'ammo' : null; // v11: hafif maç avantajı (Cephane Paketi: +1 Ağır Füze) — oda sahibi uygular, maç başına en fazla 1
      p.bx = Array.isArray(m.bx) ? [...new Set(m.bx.filter(x => x === 'air' || x === 'heal' || x === 'shield'))] : []; // v12.1: şans çarkı — her türden en fazla +1
      p.fr = clean(m.fr, 12);
      p.lv = Math.max(0, Math.min(999, Math.floor(+m.lv) || 0)); // v12.3: VS ekranı için oyuncu seviyesi (yalnızca gösterim)
      if (typeof m.fid === 'string' && FID_RE.test(m.fid)) { if (p.fid && p.fid !== m.fid && byFid.get(p.fid) === p) byFid.delete(p.fid); const old = byFid.get(m.fid); if (!old || old === p || !old.ws) { p.fid = m.fid; byFid.set(m.fid, p); } }
      p.fv = m.fv === 2 ? 2 : 1; p.mv = Math.max(6, Math.min(99, m.mv | 0)); touchSeen(p); frFlush(p); if (r) roomInfo(r); break;
    // v12.2: arkadaşlar — durum sorgusu (liste istemcide), kodla bulma, ekleme bildirimi, odaya davet
    case 'fstat': { const ids = Array.isArray(m.ids) ? m.ids.filter(x => typeof x === 'string' && FID_RE.test(x)).slice(0, 100) : []; p.flist = new Set(ids);
      send(ws, { t: 'fstat', list: ids.map(f => fstate(f, p)) }); break; }
    case 'flook': { const f = String(m.id || '').toUpperCase(); if (!rate(p, 'lookQ', 10, 60000)) return send(ws, { t: 'flook', id: f, ok: false, why: 'rate' });
      const o = FID_RE.test(f) && f !== p.fid ? fstate(f, p) : null; send(ws, { t: 'flook', id: f, ok: !!(o && o.name), why: f === p.fid ? 'self' : 'nf', f: o && o.name ? o : null }); break; }
    case 'fadd': { const q = byFid.get(String(m.id || '')); if (q && q.ws && q !== p && p.fid && rate(p, 'addQ', 10, 60000)) send(q.ws, { t: 'fadd', from: { id: p.fid, name: p.name, sp: p.sp, fr: p.fr || '' } }); break; }
    case 'freq': { if (!p.fid || !Array.isArray(m.list) || !rate(p, 'frqQ', 20, 60000)) break;
      const done = new Set(); for (const x of m.list.slice(0, 30)) if (x && typeof x.id === 'string' && FID_RE.test(x.id) && x.id !== p.fid && !done.has(x.id)) { done.add(x.id); frSend(x.id, { t: 'freq', from: card(p), at: Math.floor(+x.at) || 0 }); } break; }
    case 'frans': { const to = String(m.id || ''); if (p.fid && FID_RE.test(to) && to !== p.fid && ['yes', 'no', 'cx'].includes(m.a) && rate(p, 'fraQ', 60, 60000)) frSend(to, { t: 'frans', from: card(p), a: m.a }); break; }
    // v12.6: oyuncu şikâyeti (Google Play kullanıcı içeriği kuralı) — neden + aynı odadaysa son mesajları kaydedilir
    case 'report': { const id = String(m.id || ''), why = ['abuse', 'harass', 'name', 'cheat', 'other'].includes(m.why) ? m.why : 'other';
      if (!FID_RE.test(id) || id === p.fid || !rate(p, 'repQ', 5, 600000)) return send(ws, { t: 'err', code: 'report', msg: 'Şikâyet gönderilemedi; biraz sonra yeniden dene.' });
      const q = byFid.get(id), s = seen.get(id) || {}, said = ((r && r.chat) || []).filter(x => x.fid === id && x.text).slice(-10).map(x => x.text);
      LEAGUE.report({ why, target: { fid: id, uid: (q && q.uid) || '', name: (q && q.name) || s.name || '' }, from: { fid: p.fid || '', uid: p.uid || '' }, chat: said })
        .then(() => send(ws, { t: 'reported', id }), e => { console.error('ŞİKÂYET kaydedilemedi', e.message); send(ws, { t: 'err', code: 'report', msg: 'Şikâyet gönderilemedi; biraz sonra yeniden dene.' }); }); break; }
    case 'finv': { const q = byFid.get(String(m.id || ''));
      if (!r || r.state !== 'lobby') return send(ws, { t: 'err', code: 'inv', msg: 'Davet için önce bir odada olmalısın.' });
      if (!q || !q.ws) return send(ws, { t: 'err', code: 'inv', msg: 'Arkadaşın şu an çevrimiçi değil.' });
      const qr = q.room && rooms.get(q.room); if (qr && qr.state === 'playing') return send(ws, { t: 'err', code: 'inv', msg: 'Arkadaşın şu an bir maçta.' });
      if (qr === r) return send(ws, { t: 'err', code: 'inv', msg: 'Arkadaşın zaten bu odada.' });
      if (!rate(p, 'invQ', 6, 30000)) return send(ws, { t: 'err', code: 'inv', msg: 'Çok hızlı davet gönderiyorsun; biraz bekle.' });
      send(q.ws, { t: 'finv', from: { id: p.fid, name: p.name, sp: p.sp, fr: p.fr || '' }, code: r.code, mode: r.mode || 'classic', n: r.players.length, cap: r.cap });
      send(ws, { t: 'finvok', id: q.fid, name: q.name }); break; }
    // v12: hesap — istemci Firebase kimlik jetonunu gönderir; doğrulanırsa bu bağlantı o hesaba bağlanır (lig için)
    case 'auth': {
      if (!m.idToken) { p.uid = null; p.league = false; return send(ws, { t: 'auth', ok: false }); }
      LEAGUE.verify(m.idToken).then(async u => { if (!u) { p.uid = null; return send(ws, { t: 'auth', ok: false }); }
        p.uid = u.uid; guardName(ws, p); try { p.league = await LEAGUE.touchUser(u.uid, p.name, p.sp, true); } catch (e) { p.league = false; }
        send(ws, { t: 'auth', ok: true, league: p.league }); }); break; }
    // v11: sohbet — bekleme odası ve maç içi. Metin sunucuda da filtrelenir; hız sınırı: 5 sn'de en fazla 5 mesaj.
    case 'chat': {
      if (!r) return; const now = Date.now(); p.chatQ = (p.chatQ || []).filter(t => now - t < 5000); if (p.chatQ.length >= 5) return send(ws, { t: 'err', code: 'chatrate', msg: 'Çok hızlı yazıyorsun; biraz bekle.' }); p.chatQ.push(now);
      const o = { t: 'chat', id: p.id, fid: p.fid || '', name: p.name, sp: p.sp, fr: p.fr || '', at: now };
      if (typeof m.e === 'string' && EMOJI.includes(m.e)) o.e = m.e;
      else if (typeof m.q === 'string' && QUICK.includes(m.q)) o.q = m.q;
      else { const tx = CHATF.censor(String(m.text || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 120)); if (!tx) return; o.text = tx; }
      (r.chat = r.chat || []).push(o); if (r.chat.length > 30) r.chat.shift(); bcast(r, o); break; }
    case 'list': send(ws, { t: 'rooms', rooms: [...rooms.values()].filter(x => x.pub).slice(0, 40).map(x => ({ code: x.code, host: (hostOf(x) || {}).name, n: x.players.length, cap: x.cap, state: x.state, map: x.map, mode: x.mode || 'classic' })) }); break;
    case 'create': {
      if (r) leaveRoom(p);
      const room = { code: newCode(), host: p.id, cap: Math.max(2, Math.min(8, m.cap | 0 || 4)), map: MAPS.includes(m.map) ? m.map : 'random', turn: [20, 30, 45].includes(m.turn) ? m.turn : 30, pub: !!m.pub, state: 'lobby', players: [], seed: 0, created: Date.now(),
        mode: ['dm', 'team'].includes(m.mode) ? m.mode : 'classic', dur: DM_DUR.includes(m.dur) ? m.dur : 120 };
      if (room.mode === 'dm') { room.cap = 2; room.turn = 15; } // v10.4: 1v1 Ölüm Maçı — 2 kişi, 15 sn tur
      if (room.mode === 'team') room.cap = m.cap === 6 ? 6 : 4; // v10.5: Takım Savaşı — 2v2 (4) ya da 3v3 (6)
      rooms.set(room.code, room); p.room = room.code; p.ready = false; room.players.push(p); send(ws, { t: 'joined', code: room.code }); roomInfo(room); break; }
    case 'join': {
      const room = rooms.get(clean(m.code, 6).toUpperCase());
      if (!room) return send(ws, { t: 'err', code: 'nf', msg: 'Bu kodla bir oda bulunamadı.' });
      if (room.state !== 'lobby') return send(ws, { t: 'err', code: 'started', msg: 'Bu odada maç başladı; şu an katılamazsın.' });
      if (room.players.length >= room.cap) return send(ws, { t: 'err', code: 'full', msg: `Oda dolu (${room.players.length}/${room.cap}).` });
      if (r && r !== room) leaveRoom(p);
      if (!room.players.includes(p)) room.players.push(p); p.room = room.code; p.ready = false; send(ws, { t: 'joined', code: room.code }); roomInfo(room);
      if (room.chat && room.chat.length) send(ws, { t: 'chatlog', list: room.chat.slice(-20) }); break; } // v11: yeni gelen son mesajları görür
    case 'leave': leaveRoom(p); send(ws, { t: 'left' }); break;
    case 'ready': if (r && r.state === 'lobby') { p.ready = !!m.v; roomInfo(r); } break;
    case 'settings': if (r && r.host === p.id && r.state === 'lobby') { if (MAPS.includes(m.map)) r.map = m.map; if ([20, 30, 45].includes(m.turn)) r.turn = m.turn; if (m.cap) r.cap = Math.max(r.players.length, 2, Math.min(8, m.cap | 0)); if ('pub' in m) r.pub = !!m.pub;
      // v10.4: oyun türü ve süre (Ölüm Maçı yalnızca 2 kişilik odada seçilebilir)
      if ('mode' in m) { const dm = m.mode === 'dm', tm = m.mode === 'team';
        if (dm && r.players.length > 2) send(ws, { t: 'err', code: 'dmcap', msg: '1v1 Ölüm Maçı için odada en fazla 2 oyuncu olmalı.' });
        else if (tm && r.players.length > 6) send(ws, { t: 'err', code: 'tmcap', msg: 'Takım Savaşı en fazla 6 oyuncuyla (3v3) oynanır.' });
        else { r.mode = dm ? 'dm' : tm ? 'team' : 'classic'; if (dm) { r.cap = 2; r.turn = 15; } else if (r.turn === 15) r.turn = 30; if (tm) r.cap = r.players.length > 4 || r.cap === 6 ? 6 : 4; } }
      if (DM_DUR.includes(m.dur)) r.dur = m.dur; if (r.mode === 'dm') { r.cap = 2; r.turn = 15; }
      if (r.mode === 'team' && ![4, 6].includes(r.cap)) r.cap = Math.max(r.players.length, 4) > 4 ? 6 : 4;
      roomInfo(r); } break;
    case 'start': {
      if (!r || r.host !== p.id || r.state !== 'lobby') return;
      if (r.players.length < 2) return send(ws, { t: 'err', code: 'few', msg: 'En az 2 oyuncu gerekli.' });
      if (r.mode === 'dm' && r.players.length !== 2) return send(ws, { t: 'err', code: 'dmcap', msg: '1v1 Ölüm Maçı tam 2 oyuncuyla oynanır.' });
      if (r.mode === 'team' && ![4, 6].includes(r.players.length)) return send(ws, { t: 'err', code: 'tmcap', msg: 'Takım Savaşı 4 (2v2) ya da 6 (3v3) oyuncuyla başlar.' });
      if (r.players.some(q => q.id !== r.host && !q.ready)) return send(ws, { t: 'err', code: 'ready', msg: 'Herkes hazır değil.' });
      if (r.map === 'moon' && mapsFor(r) < 7) return send(ws, { t: 'err', code: 'oldmap', msg: 'Odadaki bir oyuncunun sürümü Ay Üssü haritasını desteklemiyor. Başka bir harita seç ya da oyunu güncellesin.' });
      r.state = 'playing'; r.startedAt = Date.now(); r.seed = crypto.randomInt(1e9); r.players.forEach((q, i) => q.seat = i);
      r.startMsg = { t: 'start', seed: r.seed, map: r.map === 'random' ? MAPS[crypto.randomInt(mapsFor(r))] : r.map, turn: r.turn, mode: r.mode || 'classic', dur: r.dur || 120, hostSeat: hostOf(r).seat, seats: r.players.map(q => ({ seat: q.seat, id: q.id, name: q.name, sp: q.sp, cos: q.cos, bo: q.bo || null, bx: q.bx || [], fr: q.fr || '', lv: q.lv || 0 })) };
      bcast(r, r.startMsg); roomInfo(r); break; }
    // ---- maç trafiği ----
    case 'in': { // oyuncu → oda sahibi (koltuk sunucu tarafından damgalanır; başkası adına girdi gönderilemez)
      if (!r || r.state !== 'playing') return; const h = hostOf(r); if (h && h.ws && h !== p) send(h.ws, { t: 'in', seat: p.seat, d: m.d }); break; }
    case 'snap': case 'ev': // oda sahibi → herkes
      if (!r || r.host !== p.id) return; bcast(r, { t: m.t, d: m.d }, p); break;
    case 'sync': // oda sahibi → tek oyuncu (yeniden bağlanan)
      if (!r || r.host !== p.id) return; { const q = r.players.find(x => x.seat === m.seat); if (q) send(q.ws, { t: 'sync', d: m.d }); } break;
    case 'result': {
      if (!r || r.host !== p.id || r.state !== 'playing') return;
      const w = m.winner; if (w !== null && !r.players.some(q => q.seat === w)) return send(ws, { t: 'err', code: 'bad', msg: 'Geçersiz sonuç' });
      r.state = 'ended'; r.result = { winner: w, at: Date.now() }; bcast(r, { t: 'final', winner: w, names: r.players.map(q => [q.seat, q.name]) }); roomInfo(r);
      // v12: lig — giriş yapmış oyuncuların maç istatistikleri (oda sahibinden: koltuk başına hasar/öldürme/kazandı)
      if (LEAGUE.configured() && Array.isArray(m.st)) { const ps = r.players.filter(q => q.uid).map(q => ({ uid: q.uid, name: q.name, sp: q.sp, seat: q.seat, league: q.league }));
        LEAGUE.recordMatch(ps, m.st.slice(0, 8), r.startedAt).then(x => bcast(r, { t: 'league', res: x }), e => console.error('LİG kayıt hatası', e.message)); }
      setTimeout(() => { if (rooms.get(r.code) === r) { r.state = 'lobby'; for (const q of r.players) q.ready = false; roomInfo(r); } }, 4000); break; }
    case 'ping': send(ws, { t: 'pong', at: m.at }); break;
  }
}

const wss = new WebSocketServer({ server, maxPayload: MAX_MSG, verifyClient: info => !ORIGINS.length || ORIGINS.includes(info.origin) });
wss.on('connection', ws => {
  let p = null; ws.alive = true; ws.on('pong', () => ws.alive = true);
  ws.on('message', buf => {
    let m; try { m = JSON.parse(buf); } catch (e) { return; }
    if (!p) { // ilk mesaj: hello {token?}
      if (m.t !== 'hello') return ws.close();
      const old = m.token && sessions.get(m.token);
      if (old && Date.now() - old.lastSeen < RECONNECT_MS + 5000) { p = old; if (p.ws && p.ws !== ws) try { p.ws.close(); } catch (e) {} }
      else { p = { id: crypto.randomUUID().slice(0, 8), token: crypto.randomBytes(18).toString('base64url'), name: 'Oyuncu', sp: 'monkey', cos: {}, ready: false, seat: -1, room: null, ws: null, lastSeen: Date.now() }; sessions.set(p.token, p); }
      p.ws = ws; p.lastSeen = Date.now(); clearTimeout(p.dropTimer);
      send(ws, { t: 'welcome', id: p.id, token: p.token, v: VERSION });
      const r = p.room && rooms.get(p.room);
      if (r) { roomInfo(r); if (r.state === 'playing') {
        send(ws, r.startMsg); bcast(r, { t: 'presence', seat: p.seat, online: true }, p);
        if (r.host === p.id) { clearTimeout(r.hostTimer); r.hostTimer = null; bcast(r, { t: 'host-back' }, p); }
        else { const h = hostOf(r); if (h) send(h.ws, { t: 'resync', seat: p.seat }); } } }
      return;
    }
    p.lastSeen = Date.now(); try { onMessage(ws, p, m); } catch (e) { console.error('mesaj hatası', m && m.t, e.message); }
  });
  ws.on('close', () => {
    if (!p || p.ws !== ws) return; p.ws = null; p.lastSeen = Date.now(); touchSeen(p);
    const r = p.room && rooms.get(p.room); if (!r) return;
    if (r.state === 'lobby') { p.dropTimer = setTimeout(() => { if (!p.ws) leaveRoom(p); }, LOBBY_GRACE_MS); roomInfo(r); return; }
    bcast(r, { t: 'presence', seat: p.seat, online: false });
    if (r.host === p.id) { bcast(r, { t: 'host-lost', wait: HOST_WAIT_MS }); r.hostTimer = setTimeout(() => { if (rooms.get(r.code) === r && !p.ws) { bcast(r, { t: 'closed', why: 'host-timeout' }); for (const q of r.players) q.room = null; rooms.delete(r.code); } }, HOST_WAIT_MS); }
    p.dropTimer = setTimeout(() => { if (!p.ws && rooms.get(r.code) === r && r.host !== p.id) leaveRoom(p); }, RECONNECT_MS);
  });
});
// bağlantı nabzı + bayat oturum temizliği
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; try { ws.ping(); } catch (e) {} }
  const now = Date.now(); for (const [t, p] of sessions) if (!p.ws && !p.room && now - p.lastSeen > 10 * 60000) { sessions.delete(t); if (p.fid && byFid.get(p.fid) === p) byFid.delete(p.fid); }
  for (const [c, r] of rooms) if (!r.players.some(p => p.ws) && now - r.created > 30 * 60000) rooms.delete(c); }, 15000);
server.listen(PORT, () => console.log(`BOOMPUFF sunucusu: http://localhost:${PORT}  (statik: ${ROOT})`));
