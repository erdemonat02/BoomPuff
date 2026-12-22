// Karakter kataloğu üretir: eski çizimi eski-karakterler.js'ten alır, yenisini karakterler-v2.js'ten. Çalıştır: node tasarim/katalog-uret.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const src=fs.readFileSync(path.join(R,'www/index.html'),'utf8'),v2=fs.readFileSync(path.join(__dirname,'karakterler-v2.js'),'utf8');
const old=fs.readFileSync(path.join(__dirname,'eski-karakterler.js'),'utf8');
// rozet: yeni CSS oyundan, eski CSS aşağıda; yazı tipi sayfaya gömülür
const L=src.split(/\r?\n/),plate=L.filter(l=>/^\.tmenu\.mbgx \.tname( b)?\{/.test(l)).join('\n'),yeniR=L.filter(l=>/^(\.tmenu\.mbgx )?\.tshield(\[|:|\{--)/.test(l)).join('\n');
const eskiR='.eski .tshield{display:flex;align-items:center;justify-content:center;width:38px;height:42px;margin:-8px 0 -8px -14px;clip-path:polygon(50% 0,100% 16%,100% 66%,50% 100%,0 66%,0 16%);background:linear-gradient(#ffd85a,#e07a10);font:400 19px/1 "Lilita One","Baloo 2",sans-serif;color:#fff;-webkit-text-stroke:3px #7a3a00;paint-order:stroke fill}';
const fcss=fs.readFileSync(path.join(R,'www/fonts/fonts.css'),'utf8'),font=(fcss.match(/@font-face\s*\{[^}]*\}/g)||[]).filter(f=>/Lilita/.test(f)).map(f=>f.replace(/url\(['"]?([^'")]+)['"]?\)/g,(_,u)=>'url(data:font/woff2;base64,'+fs.readFileSync(path.join(R,'www/fonts',path.basename(u))).toString('base64')+')')).join('\n');
const RZ=[['1',1,'Bronz','Seviye 1–3'],['5',2,'Gümüş','Seviye 4–6'],['8',3,'Altın','Seviye 7–9'],['10',4,'Elmas','Seviye 10'],['🔒',0,'Kilitli','Açılmamış karakter']];
const pl=(t,r,c)=>'<div class="'+c+'"><div class="tname"><span class="tshield" data-r="'+r+'">'+t+'</span><b>Maymun</b></div></div>';
const rozet='<section id="rz"><h2>Seviye rozeti</h2><table><tr><th></th><th>Eski</th><th>Yeni</th></tr>'+RZ.map(([t,r,n,d])=>'<tr><td><b>'+n+'</b><small>'+d+'</small></td><td>'+pl(t,'','eski tmenu2')+'</td><td>'+pl(t,r,'tmenu mbgx')+'</td></tr>').join('')+'</table></section>';
fs.writeFileSync(path.join(__dirname,'karakter-katalogu.html'),`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BOOMPUFF karakter kataloğu</title><style>
*{box-sizing:border-box}body{margin:0;font:16px/1.45 "Baloo 2","Segoe UI",system-ui,sans-serif;color:#22324d;background:#dcebf7}
header{position:sticky;top:0;z-index:2;background:#22324d;color:#fff;padding:12px 16px;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}h1{font-size:20px;margin:0 auto 0 0}
label{font-size:14px;display:flex;gap:6px;align-items:center}select{font:inherit;padding:5px 8px;border-radius:8px;border:0;color:#22324d;background:#fff}
main{max-width:1180px;margin:0 auto;padding:16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:16px}
article{background:#fff;border-radius:16px;padding:14px}h2{margin:0;font-size:20px}p{margin:2px 0 10px;font-size:14px;color:#4b5c7a}
.big{display:grid;grid-template-columns:1fr 1fr;gap:8px}figure{margin:0;border-radius:12px;overflow:hidden;background:linear-gradient(#aee0ff,#e4f6ff 74%,#8ed06a 74%)}figcaption{text-align:center;font-weight:700;font-size:14px;padding:3px;background:#22324d;color:#fff}
canvas{display:block;width:100%}.pz{margin-top:8px;border-radius:12px;background:#eaf2fa}
#rz{max-width:1148px;margin:16px auto 0;background:#fff;border-radius:16px;padding:14px;width:calc(100% - 32px)}#rz table{width:100%;border-collapse:separate;border-spacing:0 6px;table-layout:fixed}#rz th{font-size:14px;background:#22324d;color:#fff;padding:3px}#rz th:first-child{background:none;width:28%}#rz td{height:74px}#rz td:first-child{line-height:1.25}#rz small{display:block;font-size:13px;color:#4b5c7a}#rz td+td{background:#9fd4ee;border-left:6px solid #fff}#rz td>div{display:flex;justify-content:center;padding-left:14px}#rz .tname{display:flex;line-height:1.05}
${font}
${plate}
${plate.replace(/\.tmenu\.mbgx/g,'.eski')}
${eskiR}
${yeniR}
</style></head><body><header><h1>Karakter kataloğu</h1><label>Takım <select id="tm"><option value="#ff4d5a">Kırmızı</option><option value="#2f9bff">Mavi</option><option value="#2fc46a">Yeşil</option><option value="#ffbf1f">Sarı</option><option value="#a46bff">Mor</option></select></label>
<label>Şapka <select id="ht"><option value="">Kask</option><option value="h:viking">Viking</option><option value="h:knight">Şövalye</option><option value="h:spike">Dikenli</option><option value="h:astro">Astronot</option><option value="crown">Taç</option><option value="party">Parti</option><option value="cowboy">Kovboy</option><option value="pirate">Korsan</option><option value="beanie">Bere</option></select></label>
<label>Kostüm <select id="cs"><option value="">Yok</option><option value="hero|scarf|">Kahraman + atkı</option><option value="ninja|bandana|sun">Ninja + gözlük</option><option value="armor|medal|monocle">Zırh + monokl</option><option value="cape|bow|heart">Pelerin + kalp gözlük</option></select></label></header>${rozet}<main id="m"></main><script>
${old}
${v2}
const D={rabbit:'Uzun oynak kulaklar, mor gözler, ponpon kuyruk',monkey:'Kalp biçimli açık yüz, büyük kulaklar, kıvrık kuyruk',bear:'Geniş gövde, dolgun burunluk, tombul duruş',bee:'Şerit gövde, damarlı kanat, turuncu antenler',tiger:'Tüylü yanaklar, bıyık, çizgili kuyruk, yeşil gözler',fox:'Sivri yanaklar, iri kulaklar, dev beyaz uçlu kuyruk',owl:'Çift yüz diski, kehribar gözler, kanat kollar',snake:'Kobra boynu, iki kat kıvrım, dikey göz bebeği',bull:'Geniş omuz, yandan boynuz, altın halka, toynak',dragon:'Turuncu kanat, yan yüzgeçler, açık renk boynuz'};
const PZ=[['Yürüyüş',t=>({walk:t*9})],['Nişan',t=>({grit:true})],['Zafer',t=>({pose:'win'})],['Üzgün',t=>({pose:'lose'})],['Vuruldu',t=>({hurt:true})],['Oyunda',t=>({idle:true}),1.2]];
const V=[];for(const sp of ['monkey','bee','rabbit','fox','bear','tiger','owl','snake','bull','dragon']){const a=document.createElement('article');a.innerHTML='<h2>'+SPECIES[sp].name+'</h2><p>'+D[sp]+'</p><div class="big"><figure><canvas></canvas><figcaption>Eski</figcaption></figure><figure><canvas></canvas><figcaption>Yeni</figcaption></figure></div><canvas class="pz"></canvas>';m.append(a);V.push([sp,...a.querySelectorAll('canvas')])}
const Q=new URLSearchParams(location.search);if(Q.get('ht'))ht.value=Q.get('ht');if(Q.get('cs'))cs.value=Q.get('cs');
function fit(cv,h){const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth;if(cv.width!==Math.round(w*d)||cv.height!==h*d){cv.width=Math.round(w*d);cv.height=h*d;cv.style.height=h+'px'}const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return[x,w]}
function put(x,fn,sp,px,py,s,o){x.save();x.translate(px,py);x.fillStyle='rgba(20,40,20,.2)';x.beginPath();x.ellipse(0,16*s,13*s,3*s,0,0,7);x.fill();x.scale(s,s);fn(x,SPECIES[sp],sp,tm.value,o);x.restore()}
function draw(t){const co={};if(ht.value)ht.value.startsWith('h:')?co.helmet=ht.value.slice(2):co.hat=ht.value;const[a,b,g]=cs.value.split('|');if(a)co.outfit=a;if(b)co.neck=b;if(g)co.glasses=g;
 for(const[sp,A,B,C]of V){const r=C.getBoundingClientRect();if(r.top>innerHeight+1500||r.bottom<-1500)continue;const o={facing:1,t,idle:true,blink:t%3.4<.12,look:[Math.cos(t*.7)*.6,.2],cos:co};
  let[x,w]=fit(A,230);put(x,drawAnimal,sp,w/2,162,Math.min(3.4,w/44),o);[x,w]=fit(B,230);put(x,drawAnimalV2,sp,w/2,162,Math.min(3.4,w/44),o);
  [x,w]=fit(C,96);PZ.forEach(([n,f,s],i)=>{const cx=w*(i+.5)/6;put(x,drawAnimalV2,sp,cx,s?56:54,s||Math.min(1.5,w/6/38),{facing:1,t,cos:co,...f(t)});x.font='600 12px "Baloo 2","Segoe UI",sans-serif';x.textAlign='center';x.fillStyle='#4b5c7a';x.fillText(n,cx,91)})}}
if(Q.get('kare'))setInterval(()=>draw(+Q.get('kare')),400);else{const L=n=>{draw(n/1000);requestAnimationFrame(L)};requestAnimationFrame(L)}
</script></body></html>`);
console.log('tamam');
