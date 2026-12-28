// BOOMPUFF — Play mağazası ekran görüntüleri (gerçek oyun, 1920×1080 yatay). Oyun sunucusu http://localhost:8787 açıkken:
//   node tools/store-shots.mjs [çıktı klasörü]
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), WebSocket = createRequire(path.join(root, 'server/server.js'))('ws');
const out = path.resolve(process.argv[2] || path.join(root, 'store/screenshots')), BASE = process.env.BASE || 'http://localhost:8787', PORT = 9333;
const exe = [process.env['ProgramFiles(x86)'] + '\\Microsoft\\Edge\\Application\\msedge.exe', process.env.ProgramFiles + '\\Google\\Chrome\\Application\\chrome.exe'].find(f => fs.existsSync(f));
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'bpshot-')), sleep = ms => new Promise(r => setTimeout(r, ms));
const br = spawn(exe, ['--headless=new', '--mute-audio', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
let ws, id = 0; const wait = new Map();
const cdp = (method, params = {}) => new Promise((ok, no) => { const i = ++id; wait.set(i, [ok, no]); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async code => { const r = await cdp('Runtime.evaluate', { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
const raw = {}, shot = async n => { raw[n] = (await cdp('Page.captureScreenshot', { format: 'png' })).data; console.log(n); };
// v12.8: ham görüntü + kısa başlık → mağaza görseli (oyunun yazı tipiyle)
const CAP = { 'play-01-orman-nisan': ['NİŞAN AL, ATEŞLE!', '#1f8a4c', '#0c4a3a'], 'play-02-ana-menu': ['MACERAYA HAZIR MISIN?', '#2f7de0', '#173a86'], 'play-03-arkadaslarinla': ['ARKADAŞLARINLA ONLINE OYNA', '#7a45e0', '#3a1d86'], 'play-04-volkan': ['HER PATLAMA HARİTAYI YIKAR', '#e8562c', '#7a1f1f'], 'play-05-gardirop': ['TARZINI SEN YARAT', '#e0459a', '#6a1d6e'], 'play-06-liman': ['RÜZGÂRI HESAPLA', '#1f93b8', '#123c5e'], 'play-07-magaza': ['ÇERÇEVENİ SEÇ, FARKINI GÖSTER', '#f0a020', '#a04a10'], 'play-08-ay-ussu': ['AY ÜSSÜNDE DÜŞÜK YERÇEKİMİ', '#5a4ae0', '#1c1648'] };
const captions = async () => { await cdp('Page.navigate', { url: BASE + '/?nosw&c' }); await sleep(3000);
  for (const n in raw) { const [t, a, b] = CAP[n];
    await js(`document.querySelector('#capx')?.remove();const d=document.createElement('div');d.id='capx';d.style.cssText='position:fixed;inset:0;z-index:2147483647;overflow:hidden;display:flex;flex-direction:column;align-items:center;background:radial-gradient(circle at 50% 0,${a},${b})';d.innerHTML='<div style="height:92px;display:flex;align-items:center;font:400 47px/1 \\'Lilita One\\',\\'Baloo 2\\',sans-serif;color:#fff;letter-spacing:1px;-webkit-text-stroke:9px #1b1440;paint-order:stroke fill;filter:drop-shadow(0 4px 0 rgba(0,0,0,.3))">${t}</div><img style="width:768px;height:432px;border-radius:18px;border:5px solid #fff;box-shadow:0 12px 30px rgba(0,0,0,.45)">';document.body.append(d);const m=d.querySelector('img');m.src='data:image/png;base64,${raw[n]}';await m.decode();await document.fonts.ready;await new Promise(r=>setTimeout(r,250))`);
    const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(out, n + '.png'), Buffer.from(r.data, 'base64')); if (process.env.RAW) fs.writeFileSync(path.join(process.env.RAW, n + '.png'), Buffer.from(raw[n], 'base64')); } };
const open = async () => { await cdp('Page.navigate', { url: BASE + '/?nosw' }); await sleep(6000);
  await js(`window.Q=i=>document.getElementById(i);window.sl=ms=>new Promise(r=>setTimeout(r,ms));for(const i of['starter','auth','onb'])Q(i).classList.add('hidden');const M=__v11.META,p=M.p;
   p.name='Patlak';p.starter='monkey';p.level=12;p.stats.matches=24;p.stats.wins=15;p.settings.tut=1;p.xp=180;p.gold=2450;p.gems=180;p.settings.chat=true;p.friends=[['Zeytin','owl'],['Lokum','bear'],['F\u0131st\u0131k','fox'],['Bombik','dragon']].map(([name,sp],i)=>({id:'ABCDEFG'+(i+2),name,sp,fr:'',t:1}));localStorage.setItem('bp_guest','1');M.save();M.flush();`);
  await cdp('Page.navigate', { url: BASE + '/?nosw&r' }); await sleep(5000); await js(`window.Q=i=>document.getElementById(i);window.sl=ms=>new Promise(r=>setTimeout(r,ms));for(const i of['starter','auth','onb'])Q(i).classList.add('hidden')`); };
// maç: insan sırası gelene kadar ilerlet, sonra nişan al (pull = çekme vektörü)
const match = (map, sp, players, dx, dy) => js(`document.querySelectorAll('.overlay').forEach(e=>e.classList.add('hidden'));__start({mode:'ai',diff:'easy',count:1,players:${players},map:'${map}',species:'${sp}',assist:'full'});const G=__game;
  for(let i=0;i<200&&!(G.state==='aim'&&!G.active.team.ai);i++){await sl(150);if(G.state==='cine')G.skipCine();if(G.state==='place')G.placeT=.01;if(G.state==='aim'&&G.active.team.ai)G.timer=.01}
  G.timer=26;await sl(3500);const c=Q('game'),s=G.w2s(G.active.x,G.active.y),t=G.chars.filter(q=>q.team.ai&&q.alive).sort((a,b)=>Math.abs(a.x-G.active.x)-Math.abs(b.x-G.active.x))[0],k=t.x>G.active.x?-1:1;
  const r=c.getBoundingClientRect(),e=(n,x,y)=>c.dispatchEvent(new PointerEvent(n,{pointerId:5,pointerType:'mouse',button:0,clientX:x,clientY:y,bubbles:true}));e('pointerdown',s.x+r.left,s.y+r.top);e('pointermove',s.x+r.left+k*${dx},s.y+r.top+${dy});await sl(700)`);
try {
  for (let i = 0; i < 40 && !ws; i++) { await sleep(250); try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(), t = l.find(x => x.type === 'page'); if (t) { ws = new WebSocket(t.webSocketDebuggerUrl, { maxPayload: 1e8 }); await new Promise(r => ws.on('open', r)); } } catch (e) {} }
  ws.on('message', d => { const m = JSON.parse(d), w = wait.get(m.id); if (w) { wait.delete(m.id); m.error ? w[1](new Error(m.error.message)) : w[0](m.result); } });
  await cdp('Page.enable'); await cdp('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 2, mobile: false });
  fs.mkdirSync(out, { recursive: true });
  if (process.env.ONLY === 'harbor') { await open(); await match('harbor', 'fox', 3, 60, 50); await shot('play-06-liman'); throw 0; }
  await open(); await sleep(1500); await shot('play-02-ana-menu');
  await js(`Q('bOnline').click();await sl(2500)`); await shot('play-03-arkadaslarinla'); await js(`Q('online').classList.add('hidden')`);
  await js(`__v11.SHOP.open('prof');await sl(1500)`); await shot('play-07-magaza'); await js(`__v11.SHOP.close();Q('bWard').click();await sl(2000)`); await shot('play-05-gardirop');
  if (process.argv[3] === 'menu') throw 0;
  await open(); await match('jungle', 'monkey', 3, 62, 48); await shot('play-01-orman-nisan');
  await open(); await match('volcano', 'dragon', 3, 66, 40); await shot('play-04-volkan');
  await open(); await match('harbor', 'fox', 3, 60, 50); await shot('play-06-liman');
  await open(); await match('moon', 'tiger', 3, 58, 52); await shot('play-08-ay-ussu');
} catch (e) { if (e) console.error(e); } finally { try { await captions(); } catch (e) { console.error(e); } try { ws && await cdp('Browser.close'); } catch (e) {} br.kill(); await sleep(800); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) {} process.exit(); }
