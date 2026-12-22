// BOOMPUFF — karakterler v2 (öneri). Eski drawAnimal ile aynı imza ve aynı koordinat kutusu: ayak tabanı y≈16, yüz sağa bakar.
// Gereken genel değişkenler (index.html'de var): RAINBOW, NOCOS.
// Çizim dili: türün renginden türetilmiş kalın dış çizgi, sol üstten ışık, her türe ayrı siluet, parlak iri gözler.
const V2={
 rgb(h){if(h[0]==='#')return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return h.match(/[\d.]+/g).slice(0,3).map(Number)},
 // k<1 koyult (hafif mora kayar), k>1 beyaza yaklaştır
 mix(h,k){const a=V2.rgb(h),t=k<1?[34,16,58]:[255,255,255],u=k<1?1-k:k-1;return`rgb(${a.map((v,i)=>Math.round(v+(t[i]-v)*u)).join()})`},
 look:{
  rabbit:{fur:'#fbf6f1',mark:'#ffb3c7',face:'#ffffff',iris:'#8a5be0',foot:'#fbf6f1',ol:'#4a3a5c'},
  monkey:{fur:'#9a5f3a',mark:'#6e3f24',face:'#ffdcb4',iris:'#7a4a1e',foot:'#7d4a2b',ol:'#3b1f16'},
  bear:{fur:'#a96b3c',mark:'#7d4a26',face:'#f1cd9e',iris:'#3f2a1c',foot:'#8a5430',ol:'#3f2114'},
  bee:{fur:'#ffd02e',mark:'#3a2740',face:'#fff0a8',iris:'#2f7fd6',foot:'#3a2740',ol:'#3a2430'},
  tiger:{fur:'#ff9a35',mark:'#3a2230',face:'#fff6ea',iris:'#2fa866',foot:'#ff9a35',ol:'#4a2118'},
  fox:{fur:'#ff7430',mark:'#4a2430',face:'#fff8f0',iris:'#e0962a',foot:'#4a2430',ol:'#471c1c'},
  owl:{fur:'#a8754a',mark:'#6d4630',face:'#fbeccb',iris:'#ffb91f',foot:'#ffab2e',ol:'#3d2419'},
  snake:{fur:'#3fc98a',mark:'#1f8a63',face:'#fff0a0',iris:'#ffc62e',foot:'#3fc98a',ol:'#123f3a'},
  bull:{fur:'#b4583a',mark:'#6b2c22',face:'#ffd8b8',iris:'#7a3a1e',foot:'#4a2a28',ol:'#3d1718'},
  dragon:{fur:'#4cc46a',mark:'#ff9d2e',face:'#fff0ac',iris:'#e8483a',foot:'#4cc46a',ol:'#133f33'}}};
function drawAnimalV2(c,S,sp,team,o){
 const f=o.facing||1,t=o.t||0,hurt=o.hurt,pose=o.pose||'',cos=o.cos||NOCOS,happy=pose==='win'||pose==='heal',sad=pose==='lose',idle=!!o.idle;
 const L=V2.look[sp],mix=V2.mix,TAU=6.2832,blink=o.blink&&!happy,look=sad?[.3,.9]:o.look||[1,0],OLN=L.ol;
 const fur=cos.pattern==='gold'?'#ffcf3f':cos.pattern==='shadow'?'#5a5280':cos.pattern==='rainbow'?RAINBOW[(t*1.6|0)%RAINBOW.length]:L.fur,mark=L.mark,face=L.face,foot=L.foot===L.fur?fur:L.foot;
 // ---- yardımcılar ----
 const rg=(x,y,r,col)=>{const g=c.createRadialGradient(x-r*.3,y-r*.45,r*.08,x-r*.1,y-r*.15,r*1.25);g.addColorStop(0,mix(col,1.3));g.addColorStop(.42,col);g.addColorStop(.72,col);g.addColorStop(1,mix(col,.74));return g};
 const P=(path,fill,lw=2.3)=>{c.beginPath();path();if(lw){c.lineJoin='round';c.lineCap='round';c.strokeStyle=OLN;c.lineWidth=lw;c.stroke()}c.fillStyle=fill;c.fill()};
 const E=(x,y,a,b,r=0)=>()=>c.ellipse(x,y,a,b,r,0,TAU);
 const poly=(...p)=>()=>{c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath()};
 const inside=(path,fn)=>{c.save();c.beginPath();path();c.clip();fn();c.restore()};
 const line=(col,w,fn)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();fn();c.stroke()};
 const tube=(col,w,fn)=>{line(OLN,w+2.3,fn);line(col,w,fn)}; // dış çizgili kuyruk
 const chub=(x,y,w,h,k=.75)=>()=>{c.moveTo(x,y-h);c.bezierCurveTo(x+w*.72,y-h,x+w,y-h*.5,x+w,y+h*.12);c.bezierCurveTo(x+w,y+h*k,x+w*.58,y+h,x,y+h);c.bezierCurveTo(x-w*.58,y+h,x-w,y+h*k,x-w,y+h*.12);c.bezierCurveTo(x-w,y-h*.5,x-w*.72,y-h,x,y-h);c.closePath()};
 c.save();c.translate(0,1.28);c.scale(f*.92,.92); // ayak tabanı (y=16) sabit, boy eski karakter kutusuna denk
 let rot=0,hov=0;
 if(idle&&!o.headOnly){if(sp==='bear')rot=Math.sin(t*1.6)*.05;else if(sp==='bee')hov=Math.sin(t*4)*1.6;else if(sp==='rabbit'&&(t%3.2)<.35)hov=-Math.abs(Math.sin(t*18))*2.5;
  else if(sp==='owl')rot=Math.sin(t*1.3)*.06;else if(sp==='bull'&&(t%4)<.5)hov=-Math.abs(Math.sin(t*14))*1.6;else if(sp==='dragon')hov=Math.sin(t*2.2)*.8}
 if(sad)rot=.08;if(pose==='win')hov=-Math.abs(Math.sin(t*6))*3;if(pose==='charge')c.translate((Math.random()-.5)*.8,0);
 c.translate(0,hov);c.rotate(rot);
 const br=idle?Math.sin(t*3)*.25:0; // nefes
 if(!o.headOnly){
  // ---- pelerin ----
  if(cos.outfit==='cape'||cos.outfit==='hero'){const fl=Math.sin(t*5)*2;P(()=>{c.moveTo(-5,-3);c.quadraticCurveTo(-19-fl,7,-16+fl*.5,15.5);c.lineTo(3,14);c.lineTo(5,-3);c.closePath()},cos.outfit==='hero'?'#d6304a':mix(team,.85))}
  // ---- kuyruk / kanat ----
  const wag=Math.sin(t*(idle||happy?6:3));
  if(sp==='rabbit'){P(E(-10.5,9.5,4.3,4),rg(-10.5,9.5,4.3,'#ffffff'))}
  if(sp==='monkey'){const s=Math.sin(t*2)*2.5;tube(fur,2.8,()=>{c.moveTo(-6,11);c.bezierCurveTo(-19,14,-21,2+s,-15,1+s);c.bezierCurveTo(-11.5,.6+s,-11.5,5.4+s,-14.6,5+s)})}
  if(sp==='bear')P(E(-9.8,9.5,2.9,2.9),fur);
  if(sp==='tiger'){const s=Math.sin(t*3)*2.4,q=()=>{c.moveTo(-6,11);c.bezierCurveTo(-15,13,-21,8,-18,-1+s)};tube(fur,3.6,q);c.save();c.setLineDash([2,3.6]);c.lineDashOffset=-3;line(mark,3.6,q);c.restore();line(mark,3.6,()=>{c.moveTo(-18.4,1+s);c.lineTo(-18,-1+s)})}
  if(sp==='fox'){c.save();c.translate(-6,11);c.rotate(wag*.12);const q=()=>{c.moveTo(1,2);c.bezierCurveTo(-9,6,-19,2,-18,-9);c.bezierCurveTo(-17.6,-13,-16,-15.5,-14,-17);c.bezierCurveTo(-7,-13,-5,-7,1,-4);c.closePath()};P(q,rg(-10,-4,12,fur));inside(q,()=>{c.fillStyle=face;c.beginPath();c.moveTo(-22,-7);c.lineTo(-15.5,-10);c.lineTo(-13.5,-6.4);c.lineTo(-11,-10);c.lineTo(-7,-9);c.lineTo(-8,-20);c.lineTo(-22,-20);c.fill()});c.restore()}
  if(sp==='bee'){const wa=Math.sin(t*38)*.22;for(const[x,y,a,b,r]of[[-9.5,-1,8.6,4.8,.62],[-8.5,5.5,6,3.4,-.1]]){c.save();c.translate(-3,4);c.rotate(wa);c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle='rgba(214,240,255,.86)';c.fill();c.strokeStyle=OLN;c.lineWidth=1.1;c.stroke();line('rgba(110,165,215,.75)',.7,()=>{c.moveTo(x+a*.7,y+b*.5);c.lineTo(x-a*.55,y-b*.35)});c.restore()}
   P(poly(-7,10.6,-12.6,13.4,-7,14),mark,1.6)}
  if(sp==='dragon'){const fl=Math.sin(t*(idle?2.6:9))*.22,tw=Math.sin(t*2.4)*1.6;
   c.save();c.translate(-4,1);c.rotate(-fl);P(()=>{c.moveTo(1,2);c.quadraticCurveTo(-6,-8,-15,-10);c.quadraticCurveTo(-14,-6,-17,-2);c.quadraticCurveTo(-12.6,-2.4,-12.4,2.4);c.quadraticCurveTo(-8,1,-7,5);c.quadraticCurveTo(-3,3.6,1,6);c.closePath()},rg(-8,-2,10,mark));line(mix(mark,.68),1,()=>{c.moveTo(-1,2);c.lineTo(-15,-9.4);c.moveTo(-1,2);c.lineTo(-12.2,1.6)});c.restore();
   tube(fur,4.6,()=>{c.moveTo(-5,11.5);c.quadraticCurveTo(-15,15,-19,8+tw)});P(()=>{c.moveTo(-18,10+tw);c.quadraticCurveTo(-24.5,7+tw,-20,.6+tw);c.quadraticCurveTo(-14.6,5+tw,-18,10+tw)},mark,2)}
  if(sp==='bull'){const s=Math.sin(t*2.5)*2;tube(fur,1.8,()=>{c.moveTo(-8,8);c.quadraticCurveTo(-16,9,-15.6,2+s)});P(()=>{c.moveTo(-15.6,4+s);c.quadraticCurveTo(-20,1+s,-16,-4+s);c.quadraticCurveTo(-12,1+s,-15.6,4+s)},mark,1.8)}
  if(sp==='owl')P(poly(-5,10,-13.5,13.6,-10.6,14.2,-11.6,16,-4,14.6),mark,2);
  // ---- ayaklar ----
  const fo=o.walk?Math.sin(o.walk)*3.4:pose==='fall'?Math.sin(t*22)*2.5:0,up=o.walk?Math.cos(o.walk)*1.3:0;
  if(sp==='snake'){ // iki kat kıvrım + yukarı kalkan kuyruk ucu
   const w=o.walk?Math.sin(o.walk)*1.8:Math.sin(t*2.4)*.7;
   tube(fur,3.4,()=>{c.moveTo(-9+w,12);c.quadraticCurveTo(-19+w,13,-18.4+w,5+Math.sin(t*4))});
   P(E(-18.4+w,3.6+Math.sin(t*4),2.2,3),mark,1.9);
   const lo=E(w,12,12.6,4),hi=E(-w*.6,7.4,9.6,4);
   for(const[q,y,a]of[[lo,12,12.6],[hi,7.4,9.6]]){P(q,rg(0,y,a,fur));inside(q,()=>{c.fillStyle=face;c.beginPath();c.ellipse(2,y+4.4,a*.8,2.6,0,0,TAU);c.fill();c.fillStyle=mark;for(const x of[-.72,-.3,.12]){c.beginPath();c.ellipse(x*a,y-2.6,1.7,1.2,0,0,TAU);c.fill()}})}
  }else{const ft=(x,y,r)=>{if(sp==='bull'){P(()=>c.roundRect(x-4.4,y-3,9.2,6,[2.4,3,1.4,1.4]),rg(x,y,5,foot));line(OLN,1,()=>{c.moveTo(x+1.6,y-.2);c.lineTo(x+1.6,y+2.6)});return}
     if(sp==='owl'){for(const d of[-2.8,0,2.8])P(E(x+d+.6,y+.8,1.8,2.2),foot,1.9);return}
     P(E(x+.8,y,5.1,3.1,r),rg(x,y,5,foot));if(sp!=='bee')line(mix(foot,.6),.8,()=>{c.moveTo(x+3,y-.4);c.lineTo(x+3.4,y+1.4);c.moveTo(x+.8,y);c.lineTo(x+1.1,y+1.8)})};
   if(pose==='fall'){ft(-5+fo,13.8,.4);ft(5-fo,13.8,-.4)}else{ft(-5+fo,12.8-Math.max(0,up),0);ft(5-fo,12.8-Math.max(0,-up),0)}}
  // ---- gövde ----
  const bw={bear:11,bull:11.2,fox:8.6,owl:10.6,bee:9.8,monkey:8.8,snake:6.6,dragon:10}[sp]||9.4,by=sp==='snake'?2:5.4,bh=sp==='snake'?8:8.8;
  const body=sp==='bull'?()=>{c.moveTo(0,-3.4);c.bezierCurveTo(9,-3.4,12.4,-.6,11.6,4);c.bezierCurveTo(11,10,8,14.2,0,14.2);c.bezierCurveTo(-8,14.2,-11,10,-11.6,4);c.bezierCurveTo(-12.4,-.6,-9,-3.4,0,-3.4);c.closePath()}:chub(0,by,bw+br,bh,.8);
  if(sp==='dragon')for(const[x,y]of[[-9.2,.4],[-10.4,5]])P(poly(x+1.6,y-3,x-4,y-.6,x+1.6,y+2.4),mark,1.8);
  P(body,rg(0,by,bw+1,fur));
  inside(body,()=>{
   if(cos.pattern&&!['plain','gold','shadow','rainbow'].includes(cos.pattern)){c.fillStyle=mix(fur,.62);
    if(cos.pattern==='stripes')for(let x=-12;x<12;x+=5)c.fillRect(x,-6,2.2,22);
    else if(cos.pattern==='spots')for(const[x,y,r]of[[-5,1,2.3],[3,-1,1.8],[-3,9,2],[6,7,1.6],[-8,7,1.5]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
    else if(cos.pattern==='stars'){c.fillStyle='#fff6a8';for(const[x,y]of[[-6,1],[4,10],[-6,9],[5,-1]]){c.beginPath();for(let i=0;i<10;i++){const a=-1.571+i*.6283,r=i%2?1:2.3;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()}}}
   if(sp==='bee'){c.fillStyle=mark;for(const y of[2,8.4]){c.beginPath();c.moveTo(-13,y-1);c.quadraticCurveTo(2,y+2.4,13,y-1);c.lineTo(13,y+2.4);c.quadraticCurveTo(2,y+6,-13,y+2.4);c.fill()}}
   else if(sp==='tiger'){c.fillStyle=mark;for(const[y,l]of[[1,6],[5,7.4],[9.4,6]]){c.beginPath();c.moveTo(-12,y-1.4);c.lineTo(-12+l,y+.6);c.lineTo(-12,y+1.6);c.fill()}}
   if(sp!=='bee'){c.fillStyle=face;c.beginPath();c.ellipse(2.8,by+2.6,bw*.62,bh*.76,0,0,TAU);c.fill()}
   if(sp==='dragon'||sp==='snake')line(mix(face,.8),1,()=>{for(let y=0;y<14;y+=3){c.moveTo(-4,y);c.quadraticCurveTo(3,y+1.4,10,y)}});
   if(sp==='owl')line(mix(face,.66),1.1,()=>{for(const[x,y]of[[-1.2,3.2],[2.8,3.2],[6.8,3.2],[.8,6.4],[4.8,6.4]]){c.moveTo(x-1.6,y);c.quadraticCurveTo(x,y+2.4,x+1.6,y)}});
   if(sp==='bull')line(mix(face,.78),1,()=>{c.moveTo(3,2);c.lineTo(3,6)});
   // başın gövdeye düşen gölgesi
   c.fillStyle='rgba(40,16,60,.2)';c.beginPath();c.ellipse(1,-2.4,12,5.2,0,0,TAU);c.fill();
   // kostüm gövde katmanı
   if(cos.outfit==='armor'){c.fillStyle='#aab4c8';c.beginPath();c.roundRect(-8,0,18,9.4,3);c.fill();c.strokeStyle='#55607a';c.lineWidth=1.1;c.stroke();c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-5,1.4,3,6)}
   if(cos.outfit==='ninja'){c.fillStyle='#2b2236';c.fillRect(-13,8,26,3.6)}
   else if(sp!=='snake'){c.fillStyle=team;c.beginPath();c.moveTo(-13,8.2);c.quadraticCurveTo(2,11,13,8.2);c.lineTo(13,11);c.quadraticCurveTo(2,13.8,-13,11);c.fill();line(mix(team,.62),.8,()=>{c.moveTo(-13,11);c.quadraticCurveTo(2,13.8,13,11)})}
  });
  if(sp!=='snake'&&cos.outfit!=='ninja'){c.fillStyle='#ffd23f';c.strokeStyle='#8a5200';c.lineWidth=.8;c.beginPath();c.roundRect(1.2,9.2,4.4,3.6,1);c.fill();c.stroke()} // toka
  if(cos.outfit==='hero')P(poly(2,1,6.6,4.6,2,8.4,-2.6,4.6),'#ffd23f',1.6);
  if(cos.outfit==='ninja'){c.fillStyle='#d6304a';c.beginPath();c.moveTo(-9,9);c.lineTo(-15.4,13+Math.sin(t*6)*1.5);c.lineTo(-13.4,8.4);c.fill()}
  // boyun aksesuarı (Yılan'da takım rengi tasma)
  c.save();c.translate(0,4.4);
  if(sp==='snake'&&(!cos.neck||cos.neck==='none'))P(()=>c.roundRect(-6.6,-2.4,13.6,3,1.5),team,1.8);
  if(cos.neck==='scarf'){P(()=>{c.moveTo(-5,0);c.lineTo(-10-Math.sin(t*6)*2,7);c.lineTo(-5.5,7);c.lineTo(-2,1);c.closePath()},'#d8323f',1.7);P(()=>c.roundRect(-8.4,-2.7,17.6,4.2,2),'#f04a56',1.7)}
  else if(cos.neck==='bow'){P(()=>{c.moveTo(3,-1);c.lineTo(-2.4,-4);c.lineTo(-2.4,2);c.closePath();c.moveTo(3,-1);c.lineTo(8.4,-4);c.lineTo(8.4,2);c.closePath()},team,1.7);P(E(3,-1,1.6,1.6),mix(team,.7),1.2)}
  else if(cos.neck==='medal'){line('#3a6fb0',1.7,()=>{c.moveTo(-4,-2);c.lineTo(3,4);c.lineTo(9,-2)});P(E(3,5.4,2.8,2.8),'#ffd23f',1.5)}
  else if(cos.neck==='bandana'){P(poly(-7,-2,10,-2,2,6),'#2f6fd6',1.7);c.fillStyle='#fff';c.beginPath();c.arc(2,1,.9,0,TAU);c.arc(5,-.5,.7,0,TAU);c.fill()}
  c.restore();
  // ---- kollar ----
  const af=sp==='bee'?mark:sp==='owl'?mark:fur;
  const arm=(x,y,r)=>{c.save();c.translate(x,y);c.rotate(r);if(sp==='owl')P(()=>{c.moveTo(-3,1);c.quadraticCurveTo(-5,-8,0,-13);c.quadraticCurveTo(4.6,-7,3,1);c.closePath()},rg(0,-5,8,af));else P(()=>c.roundRect(-2.8,-10.6,5.6,12,2.8),rg(0,-7,6,af));c.restore()};
  const hand=(x,y)=>P(E(x,y,3.6,3.4),rg(x,y,3.6,af),2.1);
  const side=(x,y,r)=>P(E(x,y,sp==='owl'?3.8:3.1,sp==='owl'?6.4:4.6,r),rg(x,y,5,af),2.1);
  if(sp!=='snake'){
   if(pose==='fall'){arm(-8,3,-2.4+Math.sin(t*20)*.4);arm(8,3,2.4-Math.sin(t*20+1)*.4)}
   else if(pose==='win'||pose==='heal'||pose==='jump'){const w=Math.sin(t*12)*.25;arm(-8.6,3,-.95+w);arm(8.6,3,.95-w)}
   else if(pose==='shield'){hand(11.4,1);hand(9.4,5.4)}
   else if(pose==='lose'){hand(6,10);hand(-7,10)}
   else if(pose==='charge'){side(-9,6,.3);hand(6,6.4)}
   else if(pose==='fire'){side(-9,6,.3);hand(11.4,3)}
   else{if(o.wave)arm(-8.6,3,-.9+Math.sin(t*12)*.35);else side(-bw+.4,6,.32);if(idle&&sp==='monkey'&&(t%7)<1.1)arm(8,1,.6+Math.sin(t*14)*.2);else side(bw-1,6.2,-.32)}}
 }
 // ================= BAŞ =================
 // Yerel merkez (0,0); 1.14 ölçek sayesinde bütün eski gözlük/şapka/kask katmanları yerine oturur.
 c.save();c.translate(0,-10);c.scale(1.14,1.14);if(sad){c.translate(0,1.5);c.rotate(.1)}
 const tw=idle&&(t%2.4)<.25?Math.sin(t*40)*.12:0,droop=sad?.55:0;
 // ---- başın arkasındakiler: kulak, boynuz, anten ----
 const at=(x,y,r,fn)=>{c.save();c.translate(x,y);c.rotate(r);fn();c.restore()};
 if(sp==='rabbit')for(const[x,r,s]of[[-5,-.2+Math.sin(t*2)*.04+tw-droop,1],[4.6,.24-tw+droop,.94]])at(x,-6,r,()=>{const q=()=>{c.moveTo(-2.4*s,0);c.bezierCurveTo(-6*s,-8,-3.6*s,-19*s,0,-20*s);c.bezierCurveTo(3.6*s,-19*s,6*s,-8,2.4*s,0);c.closePath()};P(q,rg(0,-10,10,fur),2.1);c.fillStyle=mark;c.beginPath();c.moveTo(-1,-4);c.bezierCurveTo(-3.2*s,-9,-1.8*s,-16*s,0,-17*s);c.bezierCurveTo(1.8*s,-16*s,3.2*s,-9,1,-4);c.fill()});
 if(sp==='bear'||sp==='tiger')for(const s of[-1,1])at(s*9.4,-7.4,s*(.1+droop*.6)+tw,()=>{P(E(0,-1.6,4.5,4.5),rg(0,-1.6,4.5,sp==='tiger'?mark:fur),2.1);c.fillStyle=sp==='tiger'?face:mix(mark,1.12);c.beginPath();c.arc(s*.3,-1.2,2.5,0,TAU);c.fill()});
 if(sp==='monkey')for(const s of[-1,1]){P(E(s*11.4,1.6,4.6,4.9),rg(s*11.4,1.6,4.8,fur),2.1);c.fillStyle=face;c.beginPath();c.ellipse(s*11.8,1.8,2.7,3,0,0,TAU);c.fill()}
 if(sp==='fox')for(const s of[-1,1])at(s*7.4,-5.4,s*(.12+droop)+tw,()=>{P(()=>{c.moveTo(-4.6,2);c.quadraticCurveTo(-3.4,-8,s*1.8,-14);c.quadraticCurveTo(4.4,-7,4.6,2);c.closePath()},rg(0,-5,8,fur),2.1);c.fillStyle=mark;c.beginPath();c.moveTo(-2.2,-8.4);c.quadraticCurveTo(-1,-11.6,s*1.8,-14);c.quadraticCurveTo(3,-11,3.2,-8.4);c.closePath();c.fill();c.fillStyle='#ffd9c2';c.beginPath();c.moveTo(-2,0);c.lineTo(s*.7,-7.6);c.lineTo(2.4,0);c.fill()});
 if(sp==='owl')for(const s of[-1,1])at(s*7.4,-6,tw+s*droop*.4,()=>P(()=>{c.moveTo(-s*4,1);c.quadraticCurveTo(s*2,-5,s*6.6,-9.4);c.quadraticCurveTo(s*6.8,-2,s*4,4);c.closePath()},mark,2.1));
 if(sp==='dragon')for(const s of[-1,1]){P(()=>{c.moveTo(s*4,-8);c.quadraticCurveTo(s*6,-15,s*11.6,-18);c.quadraticCurveTo(s*11.4,-11,s*9,-6);c.closePath()},rg(s*7,-12,7,'#fff0ac'),2);line('#d9a94a',.9,()=>{c.moveTo(s*6.4,-11.4);c.lineTo(s*10.2,-10.2);c.moveTo(s*8,-14.4);c.lineTo(s*11,-13.4)});
  P(()=>{c.moveTo(s*9,-3);c.lineTo(s*16.4,-5);c.lineTo(s*14.4,-.6);c.lineTo(s*16,3);c.lineTo(s*9,4.4);c.closePath()},mark,2)}
 if(sp==='bee')for(const s of[-1,1]){const a=Math.sin(t*3+s)*.8;tube(mark,1.1,()=>{c.moveTo(s*3,-10);c.quadraticCurveTo(s*3.4,-18,s*7.4+a,-20)});P(E(s*7.8+a,-20.4,2.3,2.3),rg(s*7.8+a,-20.4,2.3,'#ff9d2e'),1.8)}
 if(sp==='snake'){const q=()=>{c.moveTo(0,-9);c.bezierCurveTo(9,-11,16.4,-4,15,4);c.bezierCurveTo(14,10,8,12.6,3.4,13);c.lineTo(-3.4,13);c.bezierCurveTo(-8,12.6,-14,10,-15,4);c.bezierCurveTo(-16.4,-4,-9,-11,0,-9);c.closePath()};P(q,rg(0,2,15,mark));for(const s of[-1,1])P(E(s*12.2,3.4,1.7,3.6,s*.16),face,0)}
 // ---- baş şekli ----
 const head=sp==='fox'?()=>{c.moveTo(0,-10);c.bezierCurveTo(7,-10,10.4,-6,10.8,-1);c.quadraticCurveTo(12,3.4,14.4,5.4);c.quadraticCurveTo(9.4,9.8,2.4,10.4);c.lineTo(-2.4,10.4);c.quadraticCurveTo(-9.4,9.8,-14.4,5.4);c.quadraticCurveTo(-12,3.4,-10.8,-1);c.bezierCurveTo(-10.4,-6,-7,-10,0,-10);c.closePath()}
  :sp==='tiger'?()=>{c.moveTo(0,-10);c.bezierCurveTo(7,-10,10.8,-6,11,-1);c.lineTo(13.8,2);c.lineTo(11.6,3.2);c.lineTo(13,6.6);c.lineTo(9.6,6.8);c.quadraticCurveTo(6,10.4,0,10.4);c.quadraticCurveTo(-6,10.4,-9.6,6.8);c.lineTo(-13,6.6);c.lineTo(-11.6,3.2);c.lineTo(-13.8,2);c.lineTo(-11,-1);c.bezierCurveTo(-10.8,-6,-7,-10,0,-10);c.closePath()}
  :chub(0,0,...({rabbit:[11,10.2],monkey:[10.8,10.2],bear:[12,10.4],bee:[11.4,10.2],owl:[12,10.4],snake:[10.6,9.6],bull:[11,10.2],dragon:[11,10]}[sp]),.8);
 P(head,rg(0,0,12,fur));
 inside(head,()=>{
  c.fillStyle=face;
  if(sp==='monkey'){c.beginPath();c.ellipse(.6,.8,4.8,5.2,0,0,TAU);c.ellipse(8,.8,4.6,5.2,0,0,TAU);c.ellipse(4.6,6,7,5,0,0,TAU);c.fill()}
  if(sp==='owl'){c.beginPath();c.ellipse(.2,1.6,6.4,6.8,.15,0,TAU);c.ellipse(9,1.6,6.2,6.8,-.15,0,TAU);c.fill();line(mix(face,.82),.8,()=>{for(const a of[2.2,2.7,3.2]){c.moveTo(.2+Math.cos(a)*5,1.6+Math.sin(a)*5);c.lineTo(.2+Math.cos(a)*6.4,1.6+Math.sin(a)*6.6)}})}
  if(sp==='fox'){c.beginPath();c.moveTo(-16,4);c.quadraticCurveTo(-6,3.2,-2,6);c.quadraticCurveTo(1.6,8.2,4.4,2.4);c.quadraticCurveTo(8,8.2,10.4,5.6);c.quadraticCurveTo(12,3.6,16,4);c.lineTo(14,13);c.lineTo(-14,13);c.fill()}
  if(sp==='tiger'){c.beginPath();c.ellipse(-12,5.6,5.6,5,0,0,TAU);c.ellipse(14,5,4,5,0,0,TAU);c.ellipse(5.4,7.6,6.6,4.6,0,0,TAU);c.fill();c.fillStyle=mark;for(const[y,l]of[[-1.6,4.8],[1.6,4]]){c.beginPath();c.moveTo(-12.6,y-1);c.lineTo(-11.6+l,y+.4);c.lineTo(-12.6,y+1.2);c.fill()}}
  if(sp==='rabbit'||sp==='bee'){c.beginPath();c.ellipse(5.4,6.6,7,5,0,0,TAU);c.fill()}
  // yanaklar
  c.fillStyle=sp==='snake'||sp==='dragon'?'rgba(255,140,90,.34)':'rgba(255,96,110,.36)';c.beginPath();c.ellipse(-3.8,5.6,2.5,1.6,0,0,TAU);c.fill();if(sp!=='bull'){c.beginPath();c.ellipse(11.2,5.4,1.6,1.5,0,0,TAU);c.fill()}
  // alt kenar gölgesi
  c.fillStyle='rgba(50,16,70,.1)';c.beginPath();c.rect(-20,-20,40,40);c.ellipse(1,-2.6,13.4,12,0,0,TAU,true);c.fill('evenodd')});
 // ---- burunluk (öne çıkan) ----
 if(sp==='bear')P(E(5.6,6,5.2,3.9),rg(5.6,6,5,face),1.3);
 if(sp==='dragon'){P(chub(6.4,5.6,6.4,3.9),rg(6.4,5.6,6,mix(fur,1.14)),1.4);c.fillStyle=OLN;c.beginPath();c.ellipse(4.4,4,.8,.6,.4,0,TAU);c.ellipse(8.6,4,.8,.6,-.4,0,TAU);c.fill();if(idle&&(t%5)<.7){const k=(t%5)/.7;c.fillStyle=`rgba(235,235,245,${.7*(1-k)})`;c.beginPath();c.arc(13+k*6,3-k*4,1.4+k*2.2,0,TAU);c.fill()}}
 if(sp==='bull'){P(chub(5.6,6.4,7.4,4.5),rg(5.6,6.4,7,face),1.5);c.fillStyle='#8a3f34';c.beginPath();c.ellipse(3,5.4,1.2,1.5,.3,0,TAU);c.ellipse(8.4,5.4,1.2,1.5,-.3,0,TAU);c.fill();line('#8a5200',2.3,()=>c.arc(5.7,7.6,2.4,.1,Math.PI-.1));line('#ffd23f',1.3,()=>c.arc(5.7,7.6,2.4,.1,Math.PI-.1))}
 // ---- gözler ----
 const big=sp==='owl'?1.2:1;
 [[.9,2.95],[7.9,2.7]].forEach(([x,rx],i)=>{const y=.8,ry=4.1*big;rx*=big;if(cos.glasses==='sun'||cos.glasses==='heart')return;if(sp==='owl')x+=i?.9:-1;
  if(happy&&!hurt){line(OLN,1.6,()=>c.arc(x,y+1.4,2.4*big,Math.PI+.25,-.25));return}
  if(hurt){line(OLN,1.6,()=>{const s=i?-1:1;c.moveTo(x-2*s,y-2);c.lineTo(x+1.6*s,y);c.lineTo(x-2*s,y+2)});return}
  if(blink){line(OLN,1.5,()=>c.arc(x,y-.4,2.5*big,.3,Math.PI-.3));return}
  const ex=()=>c.ellipse(x,y,rx,ry,0,0,TAU);P(ex,'#fff',0);
  inside(ex,()=>{const ix=x+look[0]*.8,iy=y+.3+look[1]*1.1,ir=2.35*big;const g=c.createLinearGradient(0,iy-ir,0,iy+ir);g.addColorStop(0,mix(L.iris,.55));g.addColorStop(1,mix(L.iris,1.25));
   c.fillStyle=g;c.beginPath();c.ellipse(ix,iy,ir,ir*1.14,0,0,TAU);c.fill();c.fillStyle='#1b1024';c.beginPath();if(sp==='snake')c.ellipse(ix,iy,.75,2.3,0,0,TAU);else if(sp==='dragon')c.ellipse(ix,iy,1.05,2.2,0,0,TAU);else c.ellipse(ix,iy,1.6*big,1.85*big,0,0,TAU);c.fill();
   c.fillStyle='rgba(40,20,70,.2)';c.fillRect(x-5,y-ry,10,1.5);
   c.fillStyle='#fff';c.beginPath();c.arc(ix+.95,iy-1.25,.95*big,0,TAU);c.fill();c.beginPath();c.arc(ix-.9,iy+1.3,.48*big,0,TAU);c.fill()});
  line(OLN,.75,()=>c.ellipse(x,y,rx,ry,0,0,TAU));line(OLN,1.25,()=>{i?c.ellipse(x,y,rx,ry,0,Math.PI+.95,-.12):c.ellipse(x,y,rx,ry,0,Math.PI+.12,-.95);if(cos.glasses&&cos.glasses!=='none')return;const s=i?1:-1;c.moveTo(x+s*rx*.96,y-.8);c.lineTo(x+s*(rx+1),y-1.7)})});
 // ---- kaşlar ----
 if(sad)line(OLN,1.3,()=>{c.moveTo(-1.8,-2.8);c.lineTo(2.4,-4.4);c.moveTo(10.4,-2.8);c.lineTo(6.8,-4.4)});
 else if(!happy&&(o.grit||pose==='charge'||pose==='fire'||hurt))line(OLN,1.6,()=>{c.moveTo(-1.6,-4);c.lineTo(3,-2.4);c.moveTo(10.2,-4);c.lineTo(6,-2.4)});
 if(sad){c.fillStyle='#7fd3ff';c.beginPath();c.ellipse(9.6,5+((t*1.3)%1)*5,1.2,1.8,0,0,TAU);c.fill()}
 // ---- burun ----
 const nose=(x,y,w,h,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-w,y-h*.6);c.quadraticCurveTo(x,y-h*1.3,x+w,y-h*.6);c.quadraticCurveTo(x+w*.7,y+h*.5,x,y+h);c.quadraticCurveTo(x-w*.7,y+h*.5,x-w,y-h*.6);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(x-w*.2,y-h*.5,w*.36,h*.24,0,0,TAU);c.fill()};
 let mx=4.8,my=6.6;
 if(sp==='bear'){nose(5.9,4.4,2.1,1.6,'#3f2114');mx=5.9;my=6.8}
 if(sp==='rabbit')nose(4.8,5,1.35,1.1,'#ff7d9c');
 if(sp==='monkey'){c.fillStyle=mix(mark,.8);c.beginPath();c.ellipse(4,4.9,.6,.45,.4,0,TAU);c.ellipse(5.7,4.9,.6,.45,-.4,0,TAU);c.fill()}
 if(sp==='tiger'){nose(5.2,5,1.7,1.3,'#ff7d8c');mx=5.2;my=6.8}
 if(sp==='fox'){nose(5,5,1.7,1.3,'#33182a');mx=5;my=6.8}
 if(sp==='dragon'){mx=6.6;my=6.4}if(sp==='bull'){mx=5.6;my=9}if(sp==='bee'){mx=4.6;my=5.4}if(sp==='snake'){mx=5;my=5.2;c.fillStyle=OLN;c.beginPath();c.arc(4,4.6,.4,0,TAU);c.arc(6,4.6,.4,0,TAU);c.fill()}
 // ---- ağız ----
 if(sp==='owl'){P(()=>{c.moveTo(2.6,3.4);c.quadraticCurveTo(4.6,2,6.6,3.4);c.quadraticCurveTo(6.2,6.6,4.6,happy?7:8.4);c.quadraticCurveTo(3,6.6,2.6,3.4)},rg(4.6,5,3,'#ffab2e'),1.4);if(happy)P(()=>{c.moveTo(3.4,7.4);c.lineTo(5.8,7.4);c.lineTo(4.6,9.4);c.closePath()},'#e8842a',1)}
 else if(hurt){if(sp!=='bull'){c.fillStyle='#6b1d2e';c.beginPath();c.ellipse(mx,my+1.2,1.8,1.9,0,0,TAU);c.fill()}}
 else if(pose==='win'||pose==='fall'||pose==='heal'){if(sp!=='bull'){const q=()=>{c.moveTo(mx-3,my-.2);c.quadraticCurveTo(mx,my+.7,mx+3,my-.2);c.quadraticCurveTo(mx+2.4,my+3.8,mx,my+3.8);c.quadraticCurveTo(mx-2.4,my+3.8,mx-3,my-.2);c.closePath()};P(q,'#6b1d2e',1.1);inside(q,()=>{c.fillStyle='#ff7d8c';c.beginPath();c.ellipse(mx,my+3.8,2,1.5,0,0,TAU);c.fill();c.fillStyle='#fff';if(sp==='rabbit')c.fillRect(mx-1.2,my-.4,2.4,1.7);else if(sp==='tiger'||sp==='dragon'||sp==='fox')for(const s of[-1,1]){c.beginPath();c.moveTo(mx+s*1.1,my-.4);c.lineTo(mx+s*2.4,my-.4);c.lineTo(mx+s*1.8,my+1.6);c.fill()}})}}
 else if(sad)line(OLN,1.2,()=>c.arc(mx,my+2.6,2,Math.PI+.35,-.35));
 else if(o.grit||pose==='charge'){if(sp!=='bull'){P(()=>c.roundRect(mx-2.6,my+.2,5.2,2.1,.9),'#fff',1.2);line(OLN,.6,()=>{for(const d of[-.9,.9]){c.moveTo(mx+d,my+.3);c.lineTo(mx+d,my+2.1)}})}}
 else if(sp==='bee'||sp==='snake'||sp==='dragon'||sp==='monkey')line(OLN,1.2,()=>c.arc(mx,my-.4,2.3,.25,Math.PI-.25));
 else if(sp!=='bull'){line(OLN,1.1,()=>{c.arc(mx-1.25,my-.2,1.25,.1,Math.PI-.3);c.moveTo(mx+2.5,my+.1);c.arc(mx+1.25,my-.2,1.25,.3,Math.PI-.1)});if(sp==='rabbit'){c.fillStyle='#fff';c.strokeStyle=OLN;c.lineWidth=.7;c.beginPath();c.roundRect(mx-1.1,my+.9,2.2,1.9,.5);c.fill();c.stroke()}
  if(sp==='tiger'){c.fillStyle='#fff';c.beginPath();c.moveTo(mx+1.6,my+1);c.lineTo(mx+2.6,my+.6);c.lineTo(mx+2.2,my+2.4);c.fill()}}
 if((sp==='tiger'||sp==='rabbit')&&!hurt)line(mix(mark,sp==='rabbit'?.75:1.25),.7,()=>{for(const y of[0,1.6]){c.moveTo(-1.6,6.2+y);c.lineTo(-6.6,5.4+y*1.6)}});
 if(sp==='snake'&&idle&&(t%2.8)<.5&&!hurt){const k=Math.sin((t%2.8)/.5*Math.PI);line('#ff4d6a',1.2,()=>{c.moveTo(6.4,7.2);c.lineTo(6.4+5*k,8);c.lineTo(8.6+5*k,6.8);c.moveTo(6.4+5*k,8);c.lineTo(8.4+5*k,9.6)})}
 // ---- gözlük ----
 if(cos.glasses==='sun'){c.fillStyle='#14121c';c.beginPath();c.roundRect(-2.6,-2.2,6.8,6,2.4);c.roundRect(4.7,-2.2,6.6,6,2.4);c.rect(3,-1.4,3,1.4);c.fill();c.fillRect(-10,-.8,9,1.3);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-.4,-.8,2.2,1.1);c.fillRect(5.8,-.8,2.2,1.1)}
 else if(cos.glasses==='goggles'){line(mix(team,.7),2,()=>{c.moveTo(-10.6,-.4);c.lineTo(-2,0)});for(const x of[1.4,7.4]){c.fillStyle='rgba(150,230,255,.45)';c.beginPath();c.arc(x,.9,3.9,0,TAU);c.fill();c.strokeStyle='#6b4a2e';c.lineWidth=1.6;c.stroke()}}
 else if(cos.glasses==='monocle'){c.strokeStyle='#d4a017';c.lineWidth=1.4;c.beginPath();c.arc(7.4,.9,4.1,0,TAU);c.stroke();line('#d4a017',.9,()=>{c.moveTo(10.8,3);c.quadraticCurveTo(12.6,8,9.4,11)})}
 else if(cos.glasses==='heart'){for(const x of[1.4,7.6]){c.fillStyle='#ff4f9a';c.beginPath();c.moveTo(x,5);c.bezierCurveTo(x-5.4,1,x-2.7,-3.6,x,-1);c.bezierCurveTo(x+2.7,-3.6,x+5.4,1,x,5);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(x-1.3,-.4,.8,0,TAU);c.fill()}}
 // ================= KASK / ŞAPKA =================
 const hat=cos.hat&&cos.hat!=='none'?cos.hat:null,hel=cos.helmet||'classic',HO=mix(team,.34),Q=(path,fill,lw=2.1)=>{c.beginPath();path();c.lineJoin='round';c.strokeStyle=HO;c.lineWidth=lw;c.stroke();c.fillStyle=fill;c.fill()};
 const dome=()=>{c.moveTo(-11.4,-4.6);c.bezierCurveTo(-11.8,-12.4,-6.4,-16,0,-16);c.bezierCurveTo(6.4,-16,11.8,-12.4,11.4,-4.6);c.closePath()};
 if(!hat){const m=hel==='knight'?'#b4bed0':team;
  if(hel==='astro'){c.fillStyle='rgba(190,235,255,.26)';c.beginPath();c.arc(0,-.6,16,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.3;c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-8,-9,3.4,1.6,-.7,0,TAU);c.fill()}
  if(hel==='viking')for(const s of[-1,1])Q(()=>{c.moveTo(s*9,-7);c.quadraticCurveTo(s*17,-8,s*16,-19);c.quadraticCurveTo(s*13,-12,s*7,-12);c.closePath()},'#fff3dc');
  if(hel==='spike')Q(poly(-2.8,-14,0,-23.6,2.8,-14),'#dfe5f0');
  if(hel==='knight')Q(()=>c.ellipse(-2,-18,3.4,7,-.5+Math.sin(t*3)*.08,0,TAU),team);
  Q(dome,rg(0,-8,12,m));
  inside(dome,()=>{c.fillStyle='rgba(255,255,255,.38)';c.beginPath();c.ellipse(-4.6,-12,4.4,1.9,-.5,0,TAU);c.fill();line(mix(m,.78),.9,()=>{c.moveTo(-1,-16);c.quadraticCurveTo(-4.4,-11,-4,-4)})});
  Q(()=>{c.moveTo(-12.6,-6);c.quadraticCurveTo(0,-8.4,12.8,-6);c.quadraticCurveTo(14.4,-4.4,12.8,-3.4);c.quadraticCurveTo(0,-5.4,-12.6,-3.4);c.quadraticCurveTo(-14,-4.4,-12.6,-6);c.closePath()},mix(m,.76),1.8);
  if(hel==='knight')line('#55607a',1.1,()=>{c.moveTo(-8,-9.4);c.lineTo(9,-9.4)});
  else{c.beginPath();for(let i=0;i<10;i++){const a=-1.571+i*.6283,r=i%2?1.35:3;c.lineTo(4.8+Math.cos(a)*r,-10.4+Math.sin(a)*r)}c.closePath();c.lineJoin='round';c.strokeStyle='#9a5a00';c.lineWidth=1.3;c.stroke();c.fillStyle='#ffd83f';c.fill()}}
 else if(hat==='party'){Q(()=>{c.moveTo(-8.4,-7);c.lineTo(1,-26);c.lineTo(9.4,-7);c.quadraticCurveTo(0,-10,-8.4,-7)},rg(0,-15,11,team));line('#ffd23f',2,()=>{c.moveTo(-5,-13);c.lineTo(6,-14.6);c.moveTo(-2,-19);c.lineTo(4,-20)});Q(()=>c.arc(1,-26,2.7,0,TAU),'#fff',1.4)}
 else if(hat==='crown'){c.beginPath();poly(-9.4,-6,-10,-17,-5,-11.6,0,-19,5,-11.6,10,-17,9.4,-6)();c.lineJoin='round';c.strokeStyle='#8a5200';c.lineWidth=2.2;c.stroke();c.fillStyle=rg(0,-11,11,'#ffcf3f');c.fill();c.fillStyle='#ff3b4e';c.beginPath();c.arc(0,-9.4,1.9,0,TAU);c.fill();c.fillStyle='#3fa9ff';c.beginPath();c.arc(-5.6,-8.8,1.3,0,TAU);c.arc(5.6,-8.8,1.3,0,TAU);c.fill()}
 else if(hat==='cowboy'){P(()=>c.ellipse(0,-6,17,3.6,0,0,TAU),'#8a5630',2);P(()=>{c.moveTo(-8.6,-6);c.quadraticCurveTo(-9.4,-19,0,-17);c.quadraticCurveTo(9.4,-19,8.6,-6);c.closePath()},rg(0,-12,10,'#b0743f'),2);c.fillStyle=team;c.fillRect(-8.6,-9.4,17.2,2.8)}
 else if(hat==='pirate'){c.fillStyle='#1d1a26';c.beginPath();c.moveTo(-16,-5);c.quadraticCurveTo(0,-29,16,-5);c.quadraticCurveTo(0,-10,-16,-5);c.fill();c.strokeStyle='#d4a017';c.lineWidth=1.3;c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(0,-13.6,2.7,0,TAU);c.fill();c.fillRect(-3.2,-10.8,6.4,1.3);c.fillStyle='#1d1a26';c.beginPath();c.arc(-1,-13.8,.7,0,TAU);c.arc(1,-13.8,.7,0,TAU);c.fill()}
 else if(hat==='beanie'){Q(dome,rg(0,-8,12,team));inside(dome,()=>line('rgba(255,255,255,.35)',1,()=>{for(let x=-9;x<=9;x+=4.5){c.moveTo(x,-5);c.lineTo(x*.5,-16)}}));Q(()=>c.roundRect(-12.4,-7.4,24.8,4.6,2.3),mix(team,.76),1.8);Q(()=>c.arc(0,-17,3.4,0,TAU),'#fff',1.6)}
 // Boğa boynuzları kaskın iki yanından, önde
 if(sp==='bull')for(const s of[-1,1]){P(()=>{c.moveTo(s*8.6,-3.4);c.quadraticCurveTo(s*17.4,-3,s*16.6,-13.4);c.quadraticCurveTo(s*13.6,-8.6,s*9.4,-8.6);c.closePath()},rg(s*12,-7,7,'#fff3dc'),2);if(!hurt){c.save();c.translate(s*11.6,1);c.rotate(s*(1.25+droop*.5)+tw);P(E(0,-2.4,2.3,3.8),rg(0,-2,4,fur),1.9);c.restore()}}
 c.restore();c.restore()}
if(typeof module!=='undefined')module.exports={V2,drawAnimalV2};
