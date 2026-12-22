// v12.4 ve öncesinin karakter çizimi (yedek; katalog "Eski" sütununda kullanır)
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function rgb(hex){const n=parseInt(hex.slice(1),16);return[n>>16,n>>8&255,n&255]}
function shade(hex,k){const[r,g,b]=rgb(hex);return`rgb(${clamp(r*k|0,0,255)},${clamp(g*k|0,0,255)},${clamp(b*k|0,0,255)})`}
const OL='#2b1d3a';
const SPECIES={
 rabbit:{short:'Süper zıplama',name:'Tavşan',fur:'#f4f0ea',fur2:'#dcd3c6',face:'#ffffff',trait:'Süper zıplama',jump:1.4},
 monkey:{short:'Tırmanıcı',name:'Maymun',fur:'#8b5a3c',fur2:'#6e4329',face:'#f1cba3',trait:'Çevik tırmanış',climb:15},
 bear:{short:'+40 can',name:'Ayı',fur:'#8a5a34',fur2:'#6d4426',face:'#d3a77c',trait:'+40 can (240)',hp:240}, // v11: taban can 200 → Ayı 240 (maç başından itibaren, kalıcı; Şifa/+50 HP 240'ı aşamaz)
 bee:{short:'Süzülür',name:'Arı',fur:'#ffc928',fur2:'#2b2236',face:'#ffe27a',trait:'Süzülür, düşme hasarı almaz',glide:true},
 tiger:{short:'+%15 hasar',name:'Kaplan',fur:'#ff9a3c',fur2:'#2b2236',face:'#fff3e2',trait:'+15% hasar',dmg:1.15},
 fox:{short:'Hızlı koşu',name:'Tilki',fur:'#ff7a2f',fur2:'#c9541a',face:'#ffffff',trait:'Hızlı koşu',walk:1.35},
 // v11: yeni karakterler — güçler oda sahibinde hesaplanır (makeProjectile/applyMods/explode/endTurn)
 owl:{short:'Rüzgâra dirençli',name:'Baykuş',fur:'#a8794e',fur2:'#7a5434',face:'#f5e6c8',trait:'Atışları rüzgârdan %50 az etkilenir · 190 can',hp:190,windRes:.5},
 snake:{short:'Zehirli',name:'Yılan',fur:'#45c08c',fur2:'#2b8a62',face:'#f7e47c',trait:'Vurduğu rakip 2 tur 6\'şar zehir hasarı alır · zıplama zayıf',poison:6,jump:.85},
 bull:{short:'Güçlü itme',name:'Boğa',fur:'#b9653d',fur2:'#8a4526',face:'#f4cfae',trait:'Patlama itmesi +%35, kendisi %40 az savrulur · 220 can · yavaş',hp:220,push:1.35,kb:.6,walk:.85},
 dragon:{short:'+%15 patlama alanı',name:'Ejderha',fur:'#5ccb6c',fur2:'#379448',face:'#ffe28c',trait:'Patlama alanı +%15 · 185 can',hp:185,rad:1.15},
};

const NOCOS={},RAINBOW=['#ff6b6b','#ffa94d','#ffe14a','#7be36a','#5fd0ff','#9f7bff','#ff7bd5'];
function drawAnimal(c,S,sp,team,o){
 const f=o.facing||1,t=o.t||0,hurt=o.hurt,pose=o.pose||'',cos=o.cos||NOCOS,happy=pose==='win'||pose==='heal',sad=pose==='lose';
 const blink=o.blink&&!happy,look=sad?[.3,.9]:o.look||[1,0];
 c.save();c.scale(f,1);
 let rot=0,hov=0;
 if(o.idle&&!o.headOnly){if(sp==='bear')rot=Math.sin(t*1.6)*.05;else if(sp==='bee')hov=Math.sin(t*4)*1.6;else if(sp==='rabbit'&&(t%3.2)<.35)hov=-Math.abs(Math.sin(t*18))*2.5;
  else if(sp==='owl')rot=Math.sin(t*1.3)*.08;else if(sp==='snake')hov=Math.sin(t*2.6)*1.3;else if(sp==='bull'&&(t%4)<.5)hov=-Math.abs(Math.sin(t*14))*1.6;else if(sp==='dragon')hov=Math.sin(t*2.2)*1}
 if(sad)rot=.1;if(pose==='win')hov=-Math.abs(Math.sin(t*6))*3;if(pose==='charge')c.translate((Math.random()-.5)*.8,0);
 c.translate(0,hov);c.rotate(rot);
 const fur=cos.pattern==='gold'?'#ffcf3f':cos.pattern==='shadow'?'#4a4466':cos.pattern==='rainbow'?RAINBOW[((t||0)*1.6|0)%RAINBOW.length]:S.fur,dark=shade(fur,.72);
 if(!o.headOnly){
  if(cos.outfit==='cape'||cos.outfit==='hero'){const fl=Math.sin(t*5)*2;c.fillStyle=cos.outfit==='hero'?'#d6304a':shade(team,.85);c.beginPath();c.moveTo(-6,-3);c.quadraticCurveTo(-19-fl,7,-15+fl*.5,16);c.lineTo(3,14);c.lineTo(5,-3);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke()}
  // kuyruklar — türe özgü bekleme hareketi
  if(sp==='monkey'){const sw=o.idle?Math.sin(t*2)*4:0;c.strokeStyle=dark;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-9,8);c.bezierCurveTo(-20,10+sw,-20,-6+sw,-13,-4+sw*.5);c.stroke()}
  if(sp==='tiger'){const fl=o.idle&&(t%2.6)<.4?Math.sin(t*30)*4:Math.sin(t*4)*2;c.strokeStyle=fur;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-9,8);c.quadraticCurveTo(-20,6,-18,-4+fl);c.stroke()}
  if(sp==='fox'){const wg=Math.sin(t*(o.idle||happy?7:3))*(o.idle||happy?.3:.15);c.fillStyle=fur;c.beginPath();c.ellipse(-15,4,9,5,-.5+wg,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(-21,1+wg*6,4,3,-.5,0,7);c.fill()}
  if(sp==='rabbit'){c.fillStyle='#fff';c.beginPath();c.arc(-11,8,4.5,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();}
  if(sp==='bee'){const wa=Math.sin(t*40)*.5;c.fillStyle='rgba(220,240,255,.75)';c.beginPath();c.ellipse(-6,-2,8,4.5,-.6+wa,0,7);c.ellipse(-2,-4,7,4,-1.1+wa,0,7);c.fill()}
  // v11: yeni karakterlerin kuyruk/kanat katmanları
  if(sp==='dragon'){const fl=Math.sin(t*(o.idle?3:9))*.35;c.fillStyle=S.fur2;for(const s of[0,1]){c.save();c.translate(-4+s*3,-1);c.rotate(-.9-fl-s*.25);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-4,-13,-12,-15);c.lineTo(-10,-9);c.lineTo(-14,-7);c.lineTo(-9,-3);c.lineTo(-12,1);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();c.restore()}
   const tw=Math.sin(t*2.4)*2;c.strokeStyle=fur;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-8,9);c.quadraticCurveTo(-18,12,-21,4+tw);c.stroke();c.fillStyle='#ffb23f';c.beginPath();c.moveTo(-21,4+tw);c.lineTo(-26,1+tw);c.lineTo(-22,8+tw);c.lineTo(-19,5+tw);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke()}
  if(sp==='bull'){const sw=Math.sin(t*(o.idle?2.5:5))*3;c.strokeStyle=dark;c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(-9,6);c.quadraticCurveTo(-16,8,-15,0+sw*.4);c.stroke();c.fillStyle='#3b2418';c.beginPath();c.ellipse(-15,-1+sw*.4,2.6,3.4,.3,0,7);c.fill()}
  if(sp==='owl'){c.fillStyle=S.fur2;c.beginPath();c.moveTo(-6,10);c.lineTo(-13,15);c.lineTo(-9,15);c.lineTo(-11,18);c.lineTo(-4,13);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke()}
  if(sp==='snake'){const wv=o.walk?Math.sin(o.walk)*1.6:Math.sin(t*3)*1;c.fillStyle=fur;c.strokeStyle=OL;c.lineWidth=1.3;
   c.beginPath();c.ellipse(-3+wv,13,13,4.6,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(-14+wv*.6,10,5.5,3.6,-.4,0,7);c.fill();c.stroke();
   c.beginPath();c.moveTo(-18+wv*.6,8);c.quadraticCurveTo(-25,4,-22,-1+Math.sin(t*4)*1.5);c.lineWidth=3;c.strokeStyle=fur;c.stroke();
   c.fillStyle=S.face;c.globalAlpha=.8;c.beginPath();c.ellipse(-2+wv,14.6,9,1.6,0,0,7);c.fill();c.globalAlpha=1}
  // ayaklar (düşerken çırpınır) — Yılan'ın ayağı yok, kıvrımlı gövdesiyle durur
  const fo=o.walk?Math.sin(o.walk)*3.2:pose==='fall'?Math.sin(t*22)*2.5:0,fy=pose==='fall'?14:12.5;if(sp!=='snake'){c.fillStyle=sp==='bee'?'#2b2236':sp==='bull'?'#3b2418':sp==='owl'?'#f0a93a':dark;c.beginPath();c.ellipse(-5+fo,fy,5,3.4,pose==='fall'?.4:0,0,7);c.ellipse(5-fo,fy,5,3.4,pose==='fall'?-.4:0,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke()}
  // gövde + desen
  c.fillStyle=fur;c.beginPath();c.ellipse(0,4,10.5,9.5,0,0,7);c.fill();
  if(cos.pattern&&cos.pattern!=='plain'&&cos.pattern!=='gold'){c.save();c.clip();const pc=shade(fur,.62);c.fillStyle=pc;
   if(cos.pattern==='stripes')for(let x=-12;x<12;x+=5)c.fillRect(x,-6,2.2,20);
   else if(cos.pattern==='spots')for(const[x,y,r]of[[-5,0,2.3],[3,-2,1.8],[-2,8,2],[6,6,1.6],[-8,6,1.5]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
   else if(cos.pattern==='stars'){c.fillStyle='#fff6a8';for(const[x,y]of[[-5,0],[4,9],[-6,9],[5,-2]]){c.beginPath();for(let i=0;i<5;i++){const a=-1.571+i*1.2566;c.lineTo(x+Math.cos(a)*2.3,y+Math.sin(a)*2.3);c.lineTo(x+Math.cos(a+.628)*1,y+Math.sin(a+.628)*1)}c.fill()}}
   c.restore();c.beginPath();c.ellipse(0,4,10.5,9.5,0,0,7)}
  if(cos.pattern==='gold'){c.save();c.clip();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-8,-4,3,16);c.restore();c.beginPath();c.ellipse(0,4,10.5,9.5,0,0,7)}
  c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();
  c.fillStyle=S.face;c.globalAlpha=.85;c.beginPath();c.ellipse(2,6,6,6,0,0,7);c.fill();c.globalAlpha=1;
  if(sp==='bee'){c.fillStyle='#2b2236';c.fillRect(-10,1,20,3);c.fillRect(-9,7,18,3)}
  if(sp==='tiger'){c.strokeStyle='#2b2236';c.lineWidth=1.6;for(const x of[-7,-3])c.beginPath(),c.moveTo(x,-3),c.lineTo(x+1,4),c.stroke()}
  if(sp==='dragon'){c.strokeStyle=shade(S.face,.8);c.lineWidth=1;for(const y of[2,5.5,9]){c.beginPath();c.moveTo(-1,y);c.lineTo(6,y);c.stroke()}c.fillStyle='#ffb23f';for(const[x,y]of[[-9,-4],[-10.5,1],[-10.5,6]]){c.beginPath();c.moveTo(x,y-2.5);c.lineTo(x-4,y);c.lineTo(x,y+2.5);c.closePath();c.fill()}}
  if(sp==='owl'){c.strokeStyle=shade(S.face,.65);c.lineWidth=1.1;for(const[x,y]of[[0,3],[5,3],[2.5,7],[-2.5,7]]){c.beginPath();c.moveTo(x-1.8,y);c.lineTo(x,y+1.8);c.lineTo(x+1.8,y);c.stroke()}}
  if(sp==='snake'){c.strokeStyle=S.fur2;c.lineWidth=1.2;for(const x of[-7,-3.5])c.beginPath(),c.arc(x,3,2.2,0,7),c.stroke()}
  if(sp==='bull'){c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(3,6,5,4,0,0,7);c.fill()}
  // kostüm gövde katmanı
  if(cos.outfit==='armor'){c.fillStyle='#9aa3b5';c.beginPath();c.roundRect(-6,-1,13,9,3);c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-4,0,3,6)}
  if(cos.outfit==='hero'){c.fillStyle='#ffd23f';c.beginPath();c.moveTo(1,0);c.lineTo(6,4);c.lineTo(1,8);c.lineTo(-4,4);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke()}
  if(cos.outfit==='ninja'){c.fillStyle='#2b2236';c.fillRect(-10,7,20,3.4);c.fillStyle='#d6304a';c.beginPath();c.moveTo(-9,8);c.lineTo(-15,12+Math.sin(t*6)*1.5);c.lineTo(-13,8);c.fill()}
  else{c.fillStyle=shade(team,.75);c.fillRect(-10,8,20,2.6)}
  // boyun aksesuarı (baş çemberinin altında görünsün diye biraz aşağıda)
  c.save();c.translate(0,3.2);
  if(cos.neck==='scarf'){c.fillStyle='#e8414e';c.beginPath();c.roundRect(-8,-2.5,17,4,2);c.fill();c.beginPath();c.moveTo(-5,0);c.lineTo(-10-Math.sin(t*6)*2,7);c.lineTo(-5.5,7);c.lineTo(-2,1);c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke()}
  else if(cos.neck==='bow'){c.fillStyle=team;c.beginPath();c.moveTo(3,-1);c.lineTo(-2,-4);c.lineTo(-2,2);c.closePath();c.moveTo(3,-1);c.lineTo(8,-4);c.lineTo(8,2);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke();c.fillStyle=shade(team,.6);c.beginPath();c.arc(3,-1,1.5,0,7);c.fill()}
  else if(cos.neck==='medal'){c.strokeStyle='#3a6fb0';c.lineWidth=1.6;c.beginPath();c.moveTo(-4,-2);c.lineTo(3,4);c.lineTo(9,-2);c.stroke();c.fillStyle='#ffd23f';c.beginPath();c.arc(3,6,2.8,0,7);c.fill();c.strokeStyle='#b8860b';c.lineWidth=.9;c.stroke()}
  else if(cos.neck==='bandana'){c.fillStyle='#2f6fd6';c.beginPath();c.moveTo(-7,-2);c.lineTo(10,-2);c.lineTo(2,6);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.arc(2,1,.9,0,7);c.arc(5,-.5,.7,0,7);c.fill()}
  c.restore();
  // kollar — poza göre
  const arm=(x,y,r)=>{c.save();c.translate(x,y);c.rotate(r);c.fillStyle=fur;c.beginPath();c.ellipse(0,-5,3,6,0,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();c.restore()};
  const hand=(x,y)=>{c.fillStyle=fur;c.beginPath();c.arc(x,y,3.6,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke()};
  if(pose==='fall'){arm(-8,1,-2.4+Math.sin(t*20)*.4);arm(8,1,2.4-Math.sin(t*20+1)*.4)}
  else if(pose==='win'||pose==='heal'||pose==='jump'){const w=Math.sin(t*12)*.35;arm(-8,1,-2.7+w);arm(8,1,2.7-w)}
  else if(pose==='shield'){hand(11,0);hand(9,4)}
  else if(pose==='lose'){hand(6,9);hand(-6,9)}
  else if(pose==='charge'){hand(4,6)}
  else if(pose==='fire'){hand(11,2)}
  else{if(o.wave)arm(-8,1,-2.2+Math.sin(t*12)*.5);if(o.idle&&sp==='monkey'&&(t%7)<1.1)arm(7,-2,.4+Math.sin(t*14)*.25);else hand(8,4)}
 }
 // baş
 const hy=-10;c.save();if(sad){c.translate(0,1.5);c.rotate(.1)}
 if(sp==='monkey'){c.fillStyle=fur;c.beginPath();c.arc(-10,hy+1,4.5,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();c.beginPath();c.arc(10,hy+1,4.5,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();c.fillStyle=S.face;c.beginPath();c.arc(-10,hy+1,2.5,0,7);c.arc(10,hy+1,2.5,0,7);c.fill()}
 c.fillStyle=fur;c.beginPath();c.arc(0,hy,10.5,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();
 if(sp==='tiger'){c.strokeStyle='#2b2236';c.lineWidth=1.5;c.beginPath();c.moveTo(-9,hy+1);c.lineTo(-5,hy+1);c.moveTo(-9,hy+4);c.lineTo(-5,hy+3);c.stroke()}
 if(sp==='monkey'||sp==='bear'||sp==='fox'||sp==='tiger'){c.fillStyle=S.face;c.beginPath();if(sp==='monkey')c.ellipse(4,hy+3,7,6.5,0,0,7);else c.ellipse(6,hy+5.5,5,3.8,0,0,7);c.fill()}
 // v11: yeni karakter yüzleri — Baykuş yüz diski, Boğa iri burun, Ejderha burnu
 if(sp==='owl'){c.fillStyle=S.face;c.beginPath();c.ellipse(1.2,hy+1.5,5.2,5.6,0,0,7);c.ellipse(7.6,hy+1.5,5.2,5.6,0,0,7);c.fill()}
 if(sp==='bull'){c.fillStyle=S.face;c.beginPath();c.ellipse(6.5,hy+6.5,6.6,4.6,0,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();c.fillStyle='#6b3a2a';c.beginPath();c.ellipse(4.4,hy+6.2,1.1,1.5,0,0,7);c.ellipse(9,hy+6.2,1.1,1.5,0,0,7);c.fill();c.strokeStyle='#ffcf3f';c.lineWidth=1.3;c.beginPath();c.arc(6.7,hy+9.6,2.2,.2,Math.PI-.2);c.stroke()}
 if(sp==='dragon'){c.fillStyle=shade(fur,1.12);c.beginPath();c.ellipse(7.5,hy+5.5,5.6,3.9,0,0,7);c.fill();c.fillStyle='#1d1630';c.beginPath();c.arc(9.5,hy+4.2,.7,0,7);c.arc(11.2,hy+4.6,.7,0,7);c.fill();if(o.idle&&(t%5)<.6){c.fillStyle='rgba(200,200,210,.55)';const k=(t%5)/.6;c.beginPath();c.arc(13+k*5,hy+3-k*4,1.5+k*2,0,7);c.fill()}}
 // gözler (Baykuş: iri, kehribar irisli)
 const EO=sp==='owl'?1.38:1;
 for(const ex of[1.5,7.2]){const x=ex,y=hy+1.5;
  if(happy&&!hurt){c.strokeStyle='#1d1630';c.lineWidth=1.5;c.beginPath();c.arc(x,y+1,2.2*EO,Math.PI+.3,-.3);c.stroke();continue}
  c.fillStyle=EO>1?'#ffd23f':'#fff';c.beginPath();c.ellipse(x,y,2.9*EO,(blink?.6:3.6)*EO,0,0,7);c.fill();if(EO>1&&!blink){c.strokeStyle=OL;c.lineWidth=.8;c.stroke()}
  if(hurt){c.strokeStyle='#1d1630';c.lineWidth=1.3;c.beginPath();c.moveTo(x-2,y-2);c.lineTo(x+2,y+2);c.moveTo(x+2,y-2);c.lineTo(x-2,y+2);c.stroke()}
  else if(!blink){c.fillStyle='#1d1630';c.beginPath();c.arc(x+look[0]*1.1,y+look[1]*1.4,1.8*EO,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+look[0]*1.1+.6*EO,y+look[1]*1.4-.7*EO,.6*EO,0,7);c.fill()}}
 if(sad){c.fillStyle='#7fd3ff';c.beginPath();c.ellipse(7.5,hy+6+((t*1.3)%1)*5,1.2,1.8,0,0,7);c.fill()}
 // kaşlar: savaşçı (öfkeli), üzgün ya da mutlu
 c.strokeStyle='#1d1630';c.lineWidth=1.4;c.beginPath();
 if(sad){c.moveTo(-1.5,hy-1.4);c.lineTo(3.5,hy-2.8);c.moveTo(10,hy-1.4);c.lineTo(5,hy-2.8)}else if(!happy){c.moveTo(-1.5,hy-2.6);c.lineTo(3.5,hy-1.4);c.moveTo(10,hy-2.6);c.lineTo(5,hy-1.4)}c.stroke();
 // burun / ağız
 if(sp==='owl'){c.fillStyle='#f0a93a';c.beginPath();c.moveTo(3,hy+4);c.lineTo(6,hy+4);c.lineTo(4.5,hy+8);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke()}
 else if(sp!=='bull'&&sp!=='dragon'){c.fillStyle=sp==='rabbit'||sp==='tiger'?'#ff8fa8':'#2b2236';c.beginPath();c.ellipse(sp==='monkey'?5:9.5,hy+5,1.6,1.2,0,0,7);c.fill()}
 if(sp==='snake'&&o.idle&&(t%2.8)<.45&&!hurt){const k=Math.sin((t%2.8)/.45*Math.PI);c.strokeStyle='#ff4d6a';c.lineWidth=1.1;c.beginPath();c.moveTo(9,hy+7);c.lineTo(9+5*k,hy+7.5);c.lineTo(11+5*k,hy+6);c.moveTo(9+5*k,hy+7.5);c.lineTo(11+5*k,hy+9);c.stroke()}
 c.strokeStyle='#1d1630';c.lineWidth=1.2;c.beginPath();
 if(hurt){c.fillStyle='#5a1d2a';c.ellipse(6.5,hy+8,2,2.2,0,0,7);c.fill()}
 else if(pose==='win'||pose==='fall'){c.fillStyle='#5a1d2a';c.arc(6.5,hy+6.6,2.6,0,Math.PI);c.closePath();c.fill()}
 else if(sad){c.arc(6.5,hy+9.4,2.2,Math.PI+.3,-.3);c.stroke()}
 else if(o.grit||pose==='charge'){c.moveTo(4,hy+8);c.lineTo(9,hy+8);c.stroke()}else{c.arc(6.5,hy+6.6,2.2,.2,Math.PI-.2);c.stroke()}
 if(sp==='rabbit'&&!hurt){c.fillStyle='#fff';c.fillRect(5.6,hy+7.8,2.2,2)}
 // gözlük
 if(cos.glasses==='sun'){c.fillStyle='#14121c';c.beginPath();c.roundRect(-1.6,hy-.6,6.2,4.4,1.6);c.roundRect(4.3,hy-.6,6.2,4.4,1.6);c.fill();c.fillRect(-9,hy+.2,8,1.2);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(0,hy+.2,2,1)}
 else if(cos.glasses==='goggles'){c.strokeStyle=shade(team,.7);c.lineWidth=2;c.beginPath();c.moveTo(-10,hy);c.lineTo(-2,hy);c.stroke();for(const x of[1.5,7.2]){c.fillStyle='rgba(150,230,255,.55)';c.beginPath();c.arc(x,hy+1.5,3.6,0,7);c.fill();c.strokeStyle='#6b4a2e';c.lineWidth=1.6;c.stroke()}}
 else if(cos.glasses==='monocle'){c.strokeStyle='#d4a017';c.lineWidth=1.3;c.beginPath();c.arc(7.2,hy+1.5,3.8,0,7);c.stroke();c.beginPath();c.moveTo(10.5,hy+3);c.quadraticCurveTo(12,hy+9,9,hy+12);c.stroke()}
 else if(cos.glasses==='heart'){c.fillStyle='#ff4f9a';for(const x of[1.5,7.2]){c.beginPath();c.moveTo(x,hy+4.6);c.bezierCurveTo(x-4.6,hy+1,x-2.4,hy-2.6,x,hy-.4);c.bezierCurveTo(x+2.4,hy-2.6,x+4.6,hy+1,x,hy+4.6);c.fill()}}
 // kask / şapka
 const hc=team,hat=cos.hat&&cos.hat!=='none'?cos.hat:null,hel=cos.helmet||'classic';
 if(!hat){
  if(hel==='astro'){c.fillStyle='rgba(190,235,255,.28)';c.beginPath();c.arc(0,hy,14,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.2;c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-5,hy-7,3,1.5,-.5,0,7);c.fill()}
  c.fillStyle=hel==='knight'?'#aab3c4':hc;c.beginPath();c.arc(0,hy-3.5,11.6,Math.PI,Math.PI*2);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();
  c.fillStyle=hel==='knight'?'#6f7890':shade(hc,.7);c.beginPath();c.roundRect(-12.8,hy-5,26.6,3.4,1.7);c.fill();
  c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.ellipse(-4,hy-10,4.5,2,-.3,0,7);c.fill();
  if(hel==='viking'){c.fillStyle='#f3ead6';for(const s of[-1,1]){c.beginPath();c.moveTo(s*9,hy-7);c.quadraticCurveTo(s*17,hy-9,s*15,hy-20);c.quadraticCurveTo(s*13,hy-11,s*6,hy-10);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke()}}
  else if(hel==='spike'){c.fillStyle='#c9ced8';c.beginPath();c.moveTo(-2.5,hy-14);c.lineTo(0,hy-23);c.lineTo(2.5,hy-14);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke()}
  else if(hel==='knight'){c.fillStyle=hc;c.beginPath();c.ellipse(-1,hy-17,3,7,-.3+Math.sin(t*3)*.08,0,7);c.fill();c.strokeStyle='#1d1630';c.lineWidth=1;c.beginPath();c.moveTo(-9,hy-8);c.lineTo(9,hy-8);c.stroke()}
  if(hel!=='knight'){c.fillStyle='#ffd23f';c.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5,a2=a+Math.PI/5;c.lineTo(5+Math.cos(a)*2.6,hy-9.5+Math.sin(a)*2.6);c.lineTo(5+Math.cos(a2)*1.1,hy-9.5+Math.sin(a2)*1.1)}c.fill()}}
 else if(hat==='party'){c.fillStyle=hc;c.beginPath();c.moveTo(-8,hy-8);c.lineTo(1,hy-27);c.lineTo(9,hy-8);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();c.strokeStyle='#ffd23f';c.lineWidth=2;c.beginPath();c.moveTo(-5,hy-13);c.lineTo(6,hy-15);c.moveTo(-2,hy-19);c.lineTo(4,hy-20);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(1,hy-27,2.6,0,7);c.fill()}
 else if(hat==='crown'){c.fillStyle='#ffcf3f';c.beginPath();c.moveTo(-9,hy-7);c.lineTo(-9,hy-17);c.lineTo(-4.5,hy-12);c.lineTo(0,hy-19);c.lineTo(4.5,hy-12);c.lineTo(9,hy-17);c.lineTo(9,hy-7);c.closePath();c.fill();c.strokeStyle='#a87700';c.lineWidth=1.2;c.stroke();c.fillStyle='#ff3b4e';c.beginPath();c.arc(0,hy-10,1.8,0,7);c.fill();c.fillStyle='#3fa9ff';c.beginPath();c.arc(-5.5,hy-9.5,1.3,0,7);c.arc(5.5,hy-9.5,1.3,0,7);c.fill()}
 else if(hat==='cowboy'){c.fillStyle='#9a6234';c.beginPath();c.ellipse(0,hy-7,17,3.6,0,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();c.beginPath();c.moveTo(-8,hy-7);c.quadraticCurveTo(-9,hy-19,0,hy-17);c.quadraticCurveTo(9,hy-19,8,hy-7);c.closePath();c.fill();c.stroke();c.fillStyle=hc;c.fillRect(-8,hy-10,16,2.6)}
 else if(hat==='pirate'){c.fillStyle='#1d1a26';c.beginPath();c.moveTo(-15,hy-6);c.quadraticCurveTo(0,hy-28,15,hy-6);c.quadraticCurveTo(0,hy-11,-15,hy-6);c.fill();c.fillStyle='#eee';c.beginPath();c.arc(0,hy-14,2.6,0,7);c.fill();c.fillRect(-3,hy-11,6,1.2);c.strokeStyle='#d4a017';c.lineWidth=1;c.beginPath();c.moveTo(-14,hy-6.5);c.quadraticCurveTo(0,hy-11,14,hy-6.5);c.stroke()}
 else if(hat==='beanie'){c.fillStyle=hc;c.beginPath();c.arc(0,hy-4,11.4,Math.PI,Math.PI*2);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();c.fillStyle=shade(hc,.7);c.beginPath();c.roundRect(-12,hy-6,24,4.2,2);c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;for(let x=-8;x<=8;x+=4){c.beginPath();c.moveTo(x,hy-7);c.lineTo(x*.6,hy-14);c.stroke()}c.fillStyle='#fff';c.beginPath();c.arc(0,hy-16,3.4,0,7);c.fill()}
 // kulaklar / antenler
 const ear=(x,y,w,h,rot,col,inner)=>{c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();c.ellipse(0,-h/2,w,h/2,0,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();if(inner){c.fillStyle=inner;c.beginPath();c.ellipse(0,-h/2+1,w*.5,h/2-2,0,0,7);c.fill()}c.restore();c.fillStyle=shade(hc,.6);c.beginPath();c.ellipse(x,y,w+1,1.6,0,0,7);c.fill()};
 const tw=o.idle&&(t%2.4)<.25?Math.sin(t*40)*.15:0,droop=sad?.5:0;
 if(sp==='rabbit'){ear(-3,hy-13,3.4,17,-.18+Math.sin(t*2)*.05+tw-droop,fur,'#ffc2d1');ear(4,hy-13,3.4,16,.22-tw*.6+droop,fur,'#ffc2d1')}
 if(sp==='bear'){ear(-7.5,hy-10,4,7,-.5,fur,S.face);ear(7.5,hy-10,4,7,.5,fur,S.face)}
 if(sp==='tiger'){ear(-7.5,hy-10,3.6,6.5,-.5,fur,'#fff3e2');ear(7.5,hy-10,3.6,6.5,.5,fur,'#fff3e2')}
 if(sp==='fox'){c.fillStyle=fur;for(const s of[-1,1]){c.beginPath();c.moveTo(s*4,hy-12);c.lineTo(s*9,hy-22);c.lineTo(s*10.5,hy-10);c.fill()}c.fillStyle='#2b2236';for(const s of[-1,1]){c.beginPath();c.moveTo(s*7.5,hy-17);c.lineTo(s*9,hy-22);c.lineTo(s*9.6,hy-16);c.fill()}}
 if(sp==='owl'){for(const s of[-1,1]){c.fillStyle=S.fur2;c.beginPath();c.moveTo(s*3,hy-10);c.lineTo(s*9+tw*s*4,hy-19);c.lineTo(s*9.5,hy-8);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke()}}
 if(sp==='bull'){ear(-9.5,hy-4,2.6,5,-1.3-droop,fur,S.face);ear(10,hy-4,2.6,5,1.3+droop,fur,S.face);c.fillStyle='#fff6e0';c.strokeStyle=OL;c.lineWidth=1.1;for(const s of[-1,1]){c.beginPath();c.moveTo(s*5,hy-9);c.quadraticCurveTo(s*14,hy-11,s*15,hy-19);c.quadraticCurveTo(s*11,hy-14,s*7,hy-12.5);c.closePath();c.fill();c.stroke()}}
 if(sp==='dragon'){c.fillStyle='#ffe28c';c.strokeStyle=OL;c.lineWidth=1;for(const s of[-1,1]){c.beginPath();c.moveTo(s*3,hy-10);c.lineTo(s*6,hy-19);c.lineTo(s*7.5,hy-9);c.closePath();c.fill();c.stroke()}c.fillStyle='#ffb23f';for(const[x,y]of[[-10,hy-4],[-11,hy+1]]){c.beginPath();c.moveTo(x+1,y-2);c.lineTo(x-3,y);c.lineTo(x+1,y+2);c.closePath();c.fill()}}
 if(sp==='bee'){c.strokeStyle='#2b2236';c.lineWidth=1.4;c.beginPath();c.moveTo(-2,hy-13);c.quadraticCurveTo(-5,hy-20,-7,hy-21);c.moveTo(3,hy-13);c.quadraticCurveTo(5,hy-20,8,hy-21);c.stroke();c.fillStyle='#2b2236';c.beginPath();c.arc(-7,hy-21,1.8,0,7);c.arc(8,hy-21,1.8,0,7);c.fill()}
 c.restore();c.restore()}

