// BOOMPUFF 12.2.4 — Play öne çıkan grafiği. Sunucu açıkken (localhost:8787):
//   node tools/feature-graphic-shot.mjs <msedge.exe> store/_kaynak/fg-2x.png tools/feature-graphic-compose.js
// Çıkan 2048x1000 PNG, 1024x500 24 bit PNG'ye küçültülür (bkz. CHANGELOG-v11 12.2.4).
// Composes the Play feature graphic inside the running game page (uses the game's own drawAnimal/paintLogo) and captures it.
import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [,, edge, out, compose, base = 'http://localhost:8787'] = process.argv;
const port = 9400 + Math.floor(Math.random() * 400);
const br = spawn(edge, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'bpfg-'))}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let t; for (let i = 0; i < 50; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const cmd = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await cmd('Page.enable');
await cmd('Emulation.setDeviceMetricsOverride', { width: 1024, height: 500, deviceScaleFactor: 2, mobile: false });
await cmd('Page.navigate', { url: `${base}/?nosw&demo=` }); await sleep(7000);
const r = await cmd('Runtime.evaluate', { expression: readFileSync(compose, 'utf8'), awaitPromise: true, returnByValue: true });
console.log('compose:', JSON.stringify(r.result?.result?.value ?? r.result?.exceptionDetails?.exception?.description));
await sleep(1500);
const s = await cmd('Page.captureScreenshot', { format: 'png' });
writeFileSync(out, Buffer.from(s.result.data, 'base64')); console.log('saved', out);
ws.close(); br.kill();
