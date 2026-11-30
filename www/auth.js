/* BOOMPUFF v12 — hesap girişi (Firebase Authentication, REST API; ek kütüphane yok)
 * • E-posta + şifre ile hesap oluşturma / giriş / şifre sıfırlama
 * • Google ile devam et: Android uygulamasında yerel Google girişi (@capacitor-firebase/authentication, skipNativeAuth),
 *   tarayıcıda Google Identity Services düğmesi → kimlik jetonu Firebase'e (signInWithIdp) verilir.
 * • Oturum bu cihazda saklanır (localStorage 'bp_auth'); kimlik jetonu süresi dolmadan yenilenir.
 * Ayarlar: firebase-config.js. Ayar yoksa AUTH.configured() = false → oyun misafir olarak çalışır.
 */
(function(){'use strict';
let C=window.BOOMPUFF_FIREBASE||{};
// yalnızca yerel testte: localhost'ta localStorage 'bp_fb_test' ile emülatör ayarı verilebilir (yayında etkisiz)
try{if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){const t=localStorage.getItem('bp_fb_test');if(t)C=Object.assign({},C,JSON.parse(t))}}catch(e){}
const EMU=C.emulator||'',IDT=EMU?`http://${EMU}/identitytoolkit.googleapis.com/v1/`:'https://identitytoolkit.googleapis.com/v1/',STK=EMU?`http://${EMU}/securetoken.googleapis.com/v1/token`:'https://securetoken.googleapis.com/v1/token';
const ERR={EMAIL_EXISTS:'Bu e-posta ile zaten bir hesap var. "Giriş yap"ı dene.',EMAIL_NOT_FOUND:'E-posta ya da şifre hatalı.',INVALID_PASSWORD:'E-posta ya da şifre hatalı.',INVALID_LOGIN_CREDENTIALS:'E-posta ya da şifre hatalı.',
 INVALID_EMAIL:'Geçerli bir e-posta adresi yaz.',MISSING_PASSWORD:'Şifre yaz.',WEAK_PASSWORD:'Şifre en az 6 karakter olmalı.',TOO_MANY_ATTEMPTS_TRY_LATER:'Çok fazla deneme yapıldı; biraz sonra tekrar dene.',USER_DISABLED:'Bu hesap devre dışı bırakılmış.',
 OPERATION_NOT_ALLOWED:'Bu giriş yöntemi henüz açılmadı.',NETWORK:'İnternet bağlantısı yok ya da sunucuya ulaşılamadı.',CANCEL:'Giriş iptal edildi.',NOGOOGLE:'Google girişi bu cihazda henüz kullanılamıyor.'};
const msgOf=c=>{const k=String(c||'').split(' ')[0].split(':')[0];return ERR[k]||('Giriş yapılamadı ('+k+').')};
let S=null,subs=[];try{S=JSON.parse(localStorage.getItem('bp_auth')||'null')}catch(e){S=null}
const save=()=>{try{S?localStorage.setItem('bp_auth',JSON.stringify(S)):localStorage.removeItem('bp_auth')}catch(e){}subs.forEach(f=>{try{f(AUTH.user())}catch(e){}})};
async function call(path,body){let r;try{r=await fetch(IDT+path+'?key='+encodeURIComponent(C.apiKey||'demo'),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})}catch(e){throw new Error(ERR.NETWORK)}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(msgOf(j.error&&j.error.message));return j}
const setFrom=(j,provider,extra)=>{S={uid:j.localId,email:j.email||'',name:j.displayName||(extra&&extra.name)||'',provider,idToken:j.idToken,refresh:j.refreshToken,exp:Date.now()+(+j.expiresIn||3600)*1000};save();return AUTH.user()};
// --- Google ---
let gisP=null;const loadGIS=()=>gisP||(gisP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=ok;s.onerror=()=>{gisP=null;no(new Error(ERR.NETWORK))};document.head.appendChild(s)}));
async function withGoogleIdToken(idt){const j=await call('accounts:signInWithIdp',{postBody:'id_token='+encodeURIComponent(idt)+'&providerId=google.com',requestUri:location.origin.startsWith('http')?location.origin:'http://localhost',returnSecureToken:true,returnIdpCredential:true});return setFrom(j,'google')}
const AUTH={
 configured(){return!!(C.apiKey&&C.projectId)||!!EMU},
 guestAllowed(){return window.BOOMPUFF_GUEST!==false},
 emulator(){return EMU},
 user(){return S?{uid:S.uid,email:S.email,name:S.name,provider:S.provider}:null},
 onChange(f){subs.push(f)},
 async token(){if(!S)return null;if(Date.now()<S.exp-60000)return S.idToken;
  try{const r=await fetch(STK+'?key='+encodeURIComponent(C.apiKey||'demo'),{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(S.refresh)});const j=await r.json();
   if(!r.ok){const m=j.error&&j.error.message||'';if(/TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN/.test(m)){S=null;save()}return null}
   S.idToken=j.id_token;S.refresh=j.refresh_token;S.exp=Date.now()+(+j.expires_in||3600)*1000;try{localStorage.setItem('bp_auth',JSON.stringify(S))}catch(e){}return S.idToken}catch(e){return null}},
 async signUp(name,email,pass){const j=await call('accounts:signUp',{email:String(email).trim(),password:pass,returnSecureToken:true});
  let k=j;if(name){try{k=Object.assign({},j,await call('accounts:update',{idToken:j.idToken,displayName:String(name).slice(0,14),returnSecureToken:true}))}catch(e){}}return setFrom(k,'password',{name})},
 async signIn(email,pass){return setFrom(await call('accounts:signInWithPassword',{email:String(email).trim(),password:pass,returnSecureToken:true}),'password')},
 async resetPw(email){await call('accounts:sendOobCode',{requestType:'PASSWORD_RESET',email:String(email).trim()});return true},
 // Google: Android (yerel) → doğrudan; tarayıcıda Google'ın kendi düğmesi gerekir (renderGoogle)
 nativeGoogle(){const P=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.FirebaseAuthentication;return window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()?P||null:null},
 async google(){const P=this.nativeGoogle();
  if(EMU&&!P){const email=prompt('Emülatör testi — Google e-postası:','test.google@example.com');if(!email)throw new Error(ERR.CANCEL);return this._emuGoogle(email)}
  if(!P)throw new Error(ERR.NOGOOGLE);let r;try{r=await P.signInWithGoogle({skipNativeAuth:true})}catch(e){throw new Error(/cancel/i.test(e&&e.message||'')?ERR.CANCEL:(e&&e.message)||ERR.NOGOOGLE)}
  const idt=r&&r.credential&&r.credential.idToken;if(!idt)throw new Error(ERR.NOGOOGLE);return withGoogleIdToken(idt)},
 async renderGoogle(el,done,fail){if(!C.googleWebClientId)return false;try{await loadGIS()}catch(e){return false}
  google.accounts.id.initialize({client_id:C.googleWebClientId,callback:async r=>{try{done(await withGoogleIdToken(r.credential))}catch(e){fail&&fail(e)}}});
  el.innerHTML='';google.accounts.id.renderButton(el,{theme:'outline',size:'large',shape:'pill',text:'continue_with',width:Math.min(320,el.clientWidth||300),locale:'tr'});return true},
 async signOut(){const P=this.nativeGoogle();if(P&&S&&S.provider==='google')try{await P.signOut()}catch(e){}S=null;save()},
 _forget(){S=null;save()},
 _emuGoogle(email){if(!EMU)throw new Error(ERR.NOGOOGLE);return withGoogleIdToken(JSON.stringify({sub:'g-'+email,email,email_verified:true,name:email.split('@')[0]}))} // yalnızca emülatör testi
};
window.AUTH=AUTH;
})();
