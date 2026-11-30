// BOOMPUFF v12 — Firebase ayarları (hesaplar ve lig). Bunlar GİZLİ DEĞİLDİR: Firebase web yapılandırması herkese açık olacak şekilde tasarlanmıştır
// (güvenlik sunucu + Firestore kurallarıyla sağlanır). Nereden alınır: docs/HESAP-LIG-KURULUM.md
//   apiKey / authDomain / projectId → Firebase konsolu › Proje ayarları › Genel › "Web uygulaması" yapılandırması
//   googleWebClientId → Firebase konsolu › Authentication › Google sağlayıcısı › "Web SDK yapılandırması" › Web istemci kimliği
// Boş bırakılırsa oyun eskisi gibi çalışır: giriş ekranında yalnızca "Misafir olarak oyna" etkin, lig "yakında" görünür.
window.BOOMPUFF_FIREBASE = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  googleWebClientId: '',
  // yalnızca yerel test: Firebase Auth emülatörü (ör. '127.0.0.1:9099'). Yayında BOŞ kalmalı.
  emulator: ''
};
// v12: geçici "Misafir olarak oyna" düğmesi (hesapsız oynama). Kaldırmak için false yapın.
window.BOOMPUFF_GUEST = true;
