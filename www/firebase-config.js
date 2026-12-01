// BOOMPUFF v12 — Firebase ayarları (hesaplar ve lig). Bunlar GİZLİ DEĞİLDİR: Firebase web yapılandırması herkese açık olacak şekilde tasarlanmıştır
// (güvenlik sunucu + Firestore kurallarıyla sağlanır). Nereden alınır: docs/HESAP-LIG-KURULUM.md
//   apiKey / authDomain / projectId → Firebase konsolu › Proje ayarları › Genel › "Web uygulaması" yapılandırması
//   googleWebClientId → Firebase konsolu › Authentication › Google sağlayıcısı › "Web SDK yapılandırması" › Web istemci kimliği
// Boş bırakılırsa oyun eskisi gibi çalışır: giriş ekranında yalnızca "Misafir olarak oyna" etkin, lig "yakında" görünür.
window.BOOMPUFF_FIREBASE = {
  apiKey: 'AIzaSyB_lS9LfQ8KEvJnM1x2SxCT-EaFBCeeSbI',
  authDomain: 'boompuff-1db23.firebaseapp.com',
  projectId: 'boompuff-1db23',
  googleWebClientId: '1073844255284-6a2pn0kh8ovr57sjgmpm1nr4tc390ogv.apps.googleusercontent.com',
  // yalnızca yerel test: Firebase Auth emülatörü (ör. '127.0.0.1:9099'). Yayında BOŞ kalmalı.
  emulator: ''
};
// v12: geçici "Misafir olarak oyna" düğmesi (hesapsız oynama). Kaldırmak için false yapın.
window.BOOMPUFF_GUEST = true;
