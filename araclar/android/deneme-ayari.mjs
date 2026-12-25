// Emülatör denemesinin bu oyuna özel ayarı. Başka oyuna taşırken yalnız bu dosya ve oyunun akışı (oyun-akisi.mjs) değişir.
export default {
  uygulama: 'company.kems.dondurmacikizlar',
  etkinlik: '.MainActivity',
  // Ana ekran gerçekten çizildi mi: ekranda bunların hepsi yazmalı (oyun telefonun diliyle açılır; simülatör İngilizce).
  girisYazilari: ['New game', 'Settings', 'Save code'],
  // Paketin içinde kurucusuyla durması gereken, uygulamanın kendi sınıfları (öbürlerini aab-denetimi kendisi bulur).
  siniflar: ['company.kems.dondurmacikizlar.MainActivity'],
  enAzSinif: 3, // ekran, App eklentisi, androidx sağlayıcısı; daha azsa denetim boşa çalışıyor demektir
  // Oyuncunun kaydına bağlı olmayan, bütün Android sürümlerinde aynı çizilmesi gereken ekranlar (goruntu-karsilastir.mjs).
  // Açılışın arkasında deniz ve dükkân hareket eder, görüntüsü her seferinde başkadır; duran ekran Hakkında'dır. `alan`: karşılaştırılan
  // bölüm (sol, üst, sağ, alt; ekranın oranı), pencerenin kenarından görünen hareketli sahne dışarıda kalır.
  ayniEkranlar: ['4-hakkinda'],
  alan: [0.09, 0.17, 0.96, 0.83],
  // Simülatörde ekran kartı yok: tam boy ekranda 3B sahne kare başına yarım saniye sürüyor, Android ekranın yazılarını okuyamıyor ve
  // simülatör kapanıyordu. Ekran aynı düzenle (914 × 411) daha az noktayla çizilir; denenen adımlar aynı.
  ekran: { boy: '540x1200', sikilik: 210 },
  // 3B sahnenin görünmesi gereken ekranlar: sahnenin yerinde sayfanın zemini (bu renk) varsa kırmızı.
  sahneEkranlari: ['1-ilk-acilis', '2-ikinci-acilis', '3-ucak-modu', '4-sabah', '4-tezgah', '4-dondurma', '4-servis', '5-sabah', '5-tezgah'],
  zemin: [247, 228, 207],
  akis: './oyun-akisi.mjs',
  // Bu pakette reklam ve satın alma yok. Reklam eklenince ilk iki satır kalkar, ödül akışı eklenir.
  yasak: {
    'reklam kodu': /com[./]google[./]android[./]gms[./]ads|com\.google\.android\.gms\.permission|capacitor-community\/admob|AdMob|googlesyndication|doubleclick\.net/,
    'reklam kimliği izni': /permission\.(AD_ID|ACCESS_ADSERVICES_\w+)/,
    'satın alma': /com[./]android[./]vending[./]BILLING|com[./]android[./]billingclient/,
  },
};
