// Toplam sayaçlar (belge 0.19; Kemal, 1 Aralık 2026): pul eşikleri bunlara bakar.
// Bu cihazda, dükkân kaydından ayrı saklanır; "Yeni oyun" silmez (pul koleksiyonu gibi).
// Sayım bu kodun geldiği günden başlar. Her gün sonunda o günün sayıları eklenir (durum.ts);
// deneme dükkânının günleri sayılmaz.

export type ToplamTuru = 'musteri' | 'mukemmel' | 'besYildiz' | 'hedef';
export type Toplamlar = Record<ToplamTuru, number>;

const ANAHTAR = 'dondurmaci-kizlar-toplam';
const TURLER: ToplamTuru[] = ['musteri', 'mukemmel', 'besYildiz', 'hedef'];

export function toplamlar(): Toplamlar {
  const t: Toplamlar = { musteri: 0, mukemmel: 0, besYildiz: 0, hedef: 0 };
  try {
    const h = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null') as Partial<Record<ToplamTuru, unknown>> | null;
    if (h && typeof h === 'object')
      for (const tur of TURLER) {
        const d = h[tur];
        if (typeof d === 'number' && Number.isFinite(d) && d > 0) t[tur] = Math.floor(d);
      }
  } catch {
    // Okunamadı; sayaçlar sıfırdan görünür.
  }
  return t;
}

// Günün sayılarını toplama ekler; yeni toplamı verir
export function toplamaEkle(ek: Toplamlar): Toplamlar {
  const t = toplamlar();
  for (const tur of TURLER) t[tur] += Math.max(0, Math.floor(ek[tur]));
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(t));
  } catch {
    // Saklanamadı; oyun sürer.
  }
  return t;
}
