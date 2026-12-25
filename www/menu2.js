// BOOMPUFF — ana menü düzeni. index.html'deki düğmelerin kendisini (ve işlevlerini) kullanır, yalnızca yerlerini ve görünümünü değiştirir.
(() => {
  const { SFX, MBG, portraitFull } = window.__m2api;
  const $ = id => document.getElementById(id), menu = $('menu'), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  window.__m2 = true; // karakter ayaklarının üstünde, tam boy çizilir (drawCharPreview)
  menu.classList.add('m2');

  // üst şerit: altın, elmas, dil ve ayarlar tek çubukta; avatarın altında seviye kalkanı
  const bar = el('div', 'm2bar'), top = menu.querySelector('.ttop');
  bar.append(top.querySelector('.tcur'), top.querySelector('.ticons')); top.append(bar);
  const leaf = [[98, .72], [84, .86], [70, .96], [56, 1], [42, 1], [29, .92]].map(([a, k]) => { const r = a * Math.PI / 180; return `<path d="M0 3C6-2 6-11 0-19C-6-11-6-2 0 3Z" transform="translate(${(-42 * Math.sin(r)).toFixed(1)} ${(42 * Math.cos(r)).toFixed(1)}) rotate(${a - 118}) scale(${k})"/>`; }).join('');
  $('mAvW').insertAdjacentHTML('afterbegin', `<svg class="m2wr" viewBox="0 0 100 112" aria-hidden="true"><defs><linearGradient id="m2g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset=".38" stop-color="#f7bd3e"/><stop offset=".72" stop-color="#c07a16"/><stop offset="1" stop-color="#ffd873"/></linearGradient><linearGradient id="m2l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeb9c"/><stop offset=".55" stop-color="#eda92c"/><stop offset="1" stop-color="#a8640f"/></linearGradient></defs><g fill="url(#m2l)" stroke="#6b3d06" stroke-width="1.7" stroke-linejoin="round"><g transform="translate(50 44)">${leaf}</g><g transform="translate(50 44) scale(-1 1)">${leaf}</g></g><circle cx="50" cy="44" r="36.5" fill="none" stroke="#6b3d06" stroke-width="9.6"/><circle cx="50" cy="44" r="36.5" fill="none" stroke="url(#m2g)" stroke-width="6.6"/><path d="M19 32A33 33 0 0 1 44 9" fill="none" stroke="#fffbe0" stroke-width="1.6" stroke-linecap="round" opacity=".9"/></svg>`);
  $('pfAvW').prepend($('mAvW').querySelector('.m2wr').cloneNode(true));
  const lv = el('span', 'm2lv', '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 1.5 37 8V22C37 30 29 35.5 20 38.8 11 35.5 3 30 3 22V8Z" fill="url(#m2g)" stroke="#6b3d06" stroke-width="2" stroke-linejoin="round"/><path d="M20 6 33 11V22C33 27.600 27 31.700 20 34.400 13 31.700 7 27.600 7 22V11Z" fill="#1d4a92" stroke="#6b3d06" stroke-width="1.2"/><path d="M20 6 33 11V19H7V11Z" fill="#3f86dd"/></svg><b></b>'), lvN = lv.querySelector('b'); $('mAvW').append(lv);
  const syncLv = () => { const t = $('mpLv').textContent; if (lvN.textContent !== t) lvN.textContent = t; lv.classList.toggle('w3', t.length > 2); if (!lv.isConnected) $('mAvW').append(lv); };
  new MutationObserver(syncLv).observe(top.querySelector('.tprof'), { childList: true, subtree: true, characterData: true }); syncLv();

  // dar ekranda büyük sayılar kısalır (12K); gerçek değer değişmez
  for (const id of ['mpGold', 'mpGem']) { const b = $(id), f = () => { const n = +b.textContent; b.dataset.s = n >= 1e6 ? (Math.floor(n / 1e5) / 10) + 'M' : n >= 1e4 ? Math.floor(n / 1e3) + 'K' : b.textContent; }; new MutationObserver(f).observe(b, { childList: true, characterData: true, subtree: true }); f(); }

  // sütunlar: solda Başarılar, Arkadaşlar, Lig, Çark — sağda Mağaza, Profil, Görevler, Fırsatlar
  menu.querySelector('.tcol.tl').append($('bAch'), $('bFriends'), $('bLeague'), $('bWheel'));
  menu.querySelector('.tcol.tr').append($('bDaily'));
  $('bLeague').querySelector('b').textContent = 'LİG / SEZON';

  // OYUNA KATIL! + Hızlı Maç / Online Maç seçici
  const wrap = menu.querySelector('.tplayw'), go = $('bQuick'), box = el('div', 'm2go');
  go.querySelector('span').lastChild.textContent = 'OYUNA KATIL!';
  const sw = go.querySelector('.tgoi').cloneNode(true); sw.classList.add('r'); go.querySelector('span').append(sw);
  const mode = el('button', 'm2mode'); mode.type = 'button';
  const ar = d => `<svg viewBox="0 0 20 12" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const sel = el('div', 'm2sel', `<button type="button" aria-label="Önceki mod">${ar('M10 0 20 12H0z')}</button><button type="button" aria-label="Sonraki mod">${ar('M0 0h20L10 12z')}</button>`);
  wrap.append(box, sel); box.append(go, mode);
  const M = [['hizli', 'Hızlı Maç'], ['online', 'Online Maç']]; let cur = 0;
  try { cur = localStorage.getItem('bp_menu2') === 'online' ? 1 : 0; } catch (e) {}
  const show = () => { mode.textContent = M[cur][1]; };
  const swap = () => { cur = 1 - cur; try { localStorage.setItem('bp_menu2', M[cur][0]); } catch (e) {} show(); mode.classList.remove('sw'); void mode.offsetWidth; mode.classList.add('sw'); SFX.init(); SFX.ui(); };
  mode.onclick = swap; for (const b of sel.children) b.onclick = swap; show();
  // Hızlı Maç: Oyuna Katıl ekranı (harita, mod, ayarlar). Online Maç: oda kur / katıl ekranı.
  go.onclick = () => { SFX.init(); SFX.ui(); $(cur ? 'bOnline' : 'bPlay').onclick(); };

  // kavisli logo
  const L = el('canvas', 'tlogo'); L.id = 'm2logo'; L.setAttribute('aria-hidden', 'true'); $('logoCv').after(L);
  function logo() {
    const r = L.getBoundingClientRect(); if (!L.offsetWidth) return; const d = Math.min(3, devicePixelRatio || 1); L.width = L.offsetWidth * d; L.height = L.offsetHeight * d;
    const x = L.getContext('2d'); x.setTransform(L.width / 400, 0, 0, L.height / 150, 0, 0); x.lineJoin = x.lineCap = 'round';
    // duman pufları ve kıvılcımlar
    for (const [a, b, s] of [[46, 34, 1], [62, 26, .8], [352, 118, .75]]) { x.fillStyle = 'rgba(255,255,255,.92)'; for (const [p, q, k] of [[0, 0, 9], [10, -4, 7], [-9, 2, 6], [3, -9, 6]]) { x.beginPath(); x.arc(a + p * s, b + q * s, k * s, 0, 7); x.fill(); } }
    x.lineWidth = 4; for (const [a, b, p, q, c] of [[22, 62, 8, 56, '#ffc72c'], [18, 82, 3, 82, '#ff9a2e'], [96, 22, 88, 8, '#ffc72c'], [300, 20, 308, 5, '#ffc72c'], [378, 50, 391, 41, '#ff9a2e'], [384, 72, 398, 70, '#ffc72c'], [250, 13, 253, 3, '#ff9a2e']]) { x.strokeStyle = c; x.beginPath(); x.moveTo(a, b); x.lineTo(p, q); x.stroke(); }
    const star = (a, b, s) => { x.fillStyle = '#fff6c2'; x.beginPath(); for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4, R = i % 2 ? s * .32 : s; x.lineTo(a + Math.cos(an) * R, b + Math.sin(an) * R); } x.fill(); }; star(332, 22, 9); star(36, 104, 7); star(376, 96, 6);
    // harfler: yay üzerinde, ortadakiler biraz küçük
    const T = [...'BOOMPUFF!'], fs = i => 62 + Math.abs(i - 4) * 2.1, F = i => `${fs(i)}px "Lilita One","Baloo 2",sans-serif`;
    let W = 0; const w = T.map((c, i) => { x.font = F(i); const m = x.measureText(c).width + 1.5; W += m; return m; }), k = Math.min(1, 336 / W), RAD = 520;
    let at = -W / 2; const P = T.map((c, i) => { const m = at + w[i] / 2; at += w[i]; const a = m * k / RAD; return [c, 200 + Math.sin(a) * RAD, 92 + (1 - Math.cos(a)) * RAD - 3, a, i]; });
    const each = fn => { for (const [c, a, b, rot, i] of P) { x.save(); x.translate(a, b); x.rotate(rot); x.scale(k, k); x.font = F(i); x.textAlign = 'center'; fn(c, i); x.restore(); } };
    each(c => { x.strokeStyle = x.fillStyle = '#5e0b18'; x.lineWidth = 17; x.strokeText(c, 0, 8); });
    each(c => { x.strokeStyle = '#a5152a'; x.lineWidth = 14; x.strokeText(c, 0, 4); });
    each(c => { x.strokeStyle = '#ea3b3f'; x.lineWidth = 11; x.strokeText(c, 0, 0); });
    each((c, i) => { const h = fs(i), g = x.createLinearGradient(0, -h * .72, 0, 2); g.addColorStop(0, '#fff7a6'); g.addColorStop(.42, '#ffd033'); g.addColorStop(1, '#ff8216'); x.fillStyle = g; x.fillText(c, 0, 0); x.save(); x.beginPath(); x.rect(-60, -h, 120, h * .6); x.clip(); x.fillStyle = 'rgba(255,255,255,.34)'; x.fillText(c, 0, 0); x.restore(); });
  }
  new ResizeObserver(logo).observe(L); try { document.fonts.load('60px "Lilita One"').then(logo); } catch (e) {}

  // Oyuna Katıl: arkadaş kartındaki karakterler
  $('jkAv').innerHTML = [['rabbit', '#ff4d5a'], ['bee', '#2fc46a'], ['fox', '#2f9bff']].map(([s, c]) => `<img src="${portraitFull(s, c)}" alt="" draggable="false">`).join('') + '<i>+</i>';

  // uçuşan yapraklar
  const fx = el('div', 'm2fx'); fx.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 9; i++) { const f = el('i'); f.style.cssText = `left:${(i * 37 + 9) % 97}%;--c:${['#8fd35a', '#ffd76a', '#ff9fc0'][i % 3]};--t:${13 + i % 4 * 3}s;--dl:-${i * 2.7}s;scale:${.7 + i % 3 * .25}`; fx.append(f); }
  menu.prepend(fx);
  requestAnimationFrame(() => MBG.layout());
})();
