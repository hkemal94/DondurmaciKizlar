// Bekleyen "Yeni pul!" duyurusu (belge 0.19a; Kemal, 1 Aralık 2026): pul gün sonunda kazanılır,
// duyurusu ertesi sabah kayan yazıda biter. Arada oyun kapanırsa duyuru kaybolmasın diye
// gösterilmemiş pul sayısı bu cihazda ayrıca saklanır. Kayan yazı iki turunu bitirince düşülür.
// Yalnız duyuru bekletme kaydıdır: pul vermez, pul kaydına yazmaz (pullar kazanma.ts'te).

const ANAHTAR = 'dondurmaci-kizlar-pul-duyurusu';

export function bekleyenPulDuyurusu(): number {
  try {
    const n = JSON.parse(localStorage.getItem(ANAHTAR) ?? '0') as unknown;
    if (typeof n === 'number' && Number.isFinite(n) && n > 0) return Math.floor(n);
  } catch {
    // Okunamadı; bekleyen duyuru yok sayılır.
  }
  return 0;
}

function yaz(n: number) {
  try {
    if (n > 0) localStorage.setItem(ANAHTAR, JSON.stringify(n));
    else localStorage.removeItem(ANAHTAR);
  } catch {
    // Saklanamadı; oyun sürer.
  }
}

// Yeni kazanılan pullar bekleyenlere eklenir; birikmiş toplamı verir (birden çok gün tek duyuru)
export function pulDuyurusuEkle(sayi: number): number {
  const toplam = bekleyenPulDuyurusu() + Math.max(0, Math.floor(sayi));
  yaz(toplam);
  return toplam;
}

// Duyurusu biten sayı düşülür (bu arada yeni pul geldiyse o bekler)
export function pulDuyurusuGosterildi(sayi: number) {
  yaz(bekleyenPulDuyurusu() - Math.max(0, Math.floor(sayi)));
}
