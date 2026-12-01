// Oyun sayfasında çalışır: drawAnimal/paintLogo ile öne çıkan grafiği çizer.
(async () => {
  const src = await (await fetch('index.html')).text();
  const i = src.indexOf('const SPECIES={') + 'const SPECIES='.length;
  let d = 0, j = i; for (; j < src.length; j++) { const ch = src[j]; if (ch === '{') d++; else if (ch === '}') { d--; if (!d) break; } }
  const SPECIES = new Function('return ' + src.slice(i, j + 1))();
  await document.fonts.ready;

  const W = 1024, H = 500;
  const fg = document.createElement('div');
  fg.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;z-index:2147483647;overflow:hidden;background:#3a7a3a url(assets/menu/menu_bg_land.webp) center 62%/cover`;
  document.body.appendChild(fg);
  await new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = 'assets/menu/menu_bg_land.webp'; });

  // soft light + vignette so logo and characters pop
  const v = document.createElement('div');
  v.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse 60% 55% at 50% 30%,rgba(255,250,220,.35),transparent 70%),radial-gradient(ellipse 120% 90% at 50% 45%,transparent 55%,rgba(10,30,20,.45))';
  fg.appendChild(v);

  // characters (game's own renderer)
  const chars = [
    // sp, x(center px), groundY, scale, facing, team colour, cos, pose
    ['dragon', 150, 470, 4.2, 1, '#2f9bff', { helmet: 'viking' }, 'win'],
    ['tiger', 318, 482, 4.6, 1, '#7be36a', { glasses: 'sun' }, 'win'],
    ['owl', 706, 482, 4.6, -1, '#ffb020', { glasses: 'goggles' }, 'win'],
    ['rabbit', 874, 470, 4.2, -1, '#9f7bff', { neck: 'scarf' }, 'win'],
    ['monkey', 512, 494, 6.0, 1, '#ff4d5a', { hat: 'crown', neck: 'medal' }, 'win'],
  ];
  for (const [sp, x, gy, sc, f, col, cos, pose] of chars) {
    const cw = 90 * sc, chh = 110 * sc, k = 3;
    const c = document.createElement('canvas'); c.width = cw * k; c.height = chh * k;
    c.style.cssText = `position:absolute;left:${x - cw / 2}px;top:${gy - chh}px;width:${cw}px;height:${chh}px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))`;
    const g = c.getContext('2d'); g.scale(k, k);
    g.fillStyle = 'rgba(30,40,20,.35)'; g.beginPath(); g.ellipse(cw / 2, chh - 4, 15 * sc, 3.6 * sc, 0, 0, 7); g.fill();
    g.translate(cw / 2, chh - 4 - 15.5 * sc); g.scale(sc, sc);
    drawAnimal(g, SPECIES[sp], sp, col, { facing: f, t: 0.4, pose, look: [f * 0.6, 0.1], cos });
    fg.appendChild(c);
  }

  // logo (game's paintLogo at 4x)
  const L = document.createElement('canvas'); L.width = 1600; L.height = 400;
  const lg = L.getContext('2d'); lg.scale(4, 4); paintLogo(lg);
  L.style.cssText = 'position:absolute;left:50%;top:6px;width:560px;height:140px;transform:translateX(-50%);filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))';
  fg.appendChild(L);

  // weapons flying in the sky (game art)
  const wpn = [['assets/weapons/v2/icons/rocket.png', 150, 70, 78, -18], ['assets/weapons/v2/icons/grenade.png', 860, 64, 70, 16], ['assets/weapons/v2/icons/cluster.png', 70, 190, 62, -8], ['assets/weapons/v2/icons/bolt.png', 950, 190, 62, 10]];
  for (const [u, x, y, s, rot] of wpn) {
    const im = document.createElement('img'); im.src = u;
    im.style.cssText = `position:absolute;left:${x - s / 2}px;top:${y}px;width:${s}px;transform:rotate(${rot}deg);filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))`;
    fg.appendChild(im);
  }
  await new Promise(r => setTimeout(r, 800));
  return Object.keys(SPECIES).join(',');
})()
