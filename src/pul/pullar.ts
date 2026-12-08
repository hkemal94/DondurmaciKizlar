// Pul görsellerinin kaydı. Anahtar oyundan bağımsız: "YYYY-AA" aylık pul, "YYYY-Q1".."YYYY-Q4"
// çeyreğin büyük pulu. Değer görselin yolu (public/ altından, ör. "pullar/2027-01.webp") ya da null.
// Kayıtta olmayan ya da null olan pul yer tutucu çerçeveyle çizilir (Pul.tsx).
//
// Her pul ayrı tasarlanır (Kemal, 15 Kasım 2026). Bir pulun görseli gelince yalnız buraya bir
// satır eklenir, ör. '2027-01': 'pullar/2027-01.webp'; görsel pulun tamamıdır (dişli kenar içinde,
// dışı saydam webp; oran Pul.tsx'teki çerçeveninki: aylık 50:60, büyük 66:80). Görselin kaynağı ve
// lisansı docs/lisanslar.md'ye yazılır. Yalnız Kemal'in onayladığı pullar girer (Kems Ajans
// kkm/pullar.json'da "onayli").
// 8 Aralık 2026: Kemal'in Pul Onay Panosu'nda onayladığı dört pul (2027 Ekim, Kasım, Aralık ve 4. çeyreğin
// büyük pulu). Pullar Ocak 2027 ile başlar (Kemal, 7 Aralık 2026: "çizilenler bir sene sonraya ötelenir,
// yalnız yıl değişsin"); bu pullar kayıtta önce 2026-10..12 / 2026-Q4 diye çizilmişti, yalnız yılı değişti.
// Oyuncunun kaydı zaten 2027'den başladığı için kayıtta taşınacak bir şey yok.
export const PUL_GORSELLERI: Record<string, string | null> = {
  '2027-10': 'pullar/2027-10.webp',
  '2027-11': 'pullar/2027-11.webp',
  '2027-12': 'pullar/2027-12.webp',
  '2027-Q4': 'pullar/2027-Q4.webp',
};

export const pulGorseli = (anahtar: string): string | null => PUL_GORSELLERI[anahtar] ?? null;

// Koleksiyonun ilk ayı (Kems Ajans kkm/pullar.json: dondurmaci-kizlar, baslangic). Bundan önceki
// aylar koleksiyonda yok; bu aydan önce sayfa "henüz başlamadı" der.
export const PUL_BASLANGIC = '2027-01';
