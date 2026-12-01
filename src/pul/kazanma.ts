import { PUL_BASLANGIC } from './pullar';
import { AYAR } from '../oyun/ayarlar';
import { toplamlar, type ToplamTuru, type Toplamlar } from '../oyun/toplamlar';

// Pul kazanma (belge 0.19; Kemal, 1 Aralık 2026): pul takvimle değil, TOPLAM kazanımla gelir.
// Her geçilen eşik sıradaki pulu verir: ilk eşik koleksiyonun ilk ayının pulunu (2027-01), sonraki
// bir sonrakini (2027-02)… Takvime bakılmaz. Çeyreğin üç pulu tamamlanınca büyük pul seri.ts'ten gelir.
// Eşik türleri sırayla döner (ESIK_SIRASI); sayılar ayar dosyasında (`pul`; Oyun Tasarımcısı önerisi,
// 1 Aralık 2026, gerekçe belge 0.19a). Her turda
// eşik büyür: n. turda ayardaki sayının n katı (DENEME).
//
// Kazanılan pullar bu cihazda saklanır ("YYYY-AA" listesi; seri.ts bunu okur). Kazanılan pul
// kaybolmaz; "Yeni oyun" da silmez (koleksiyon dükkândan ayrı).

const ANAHTAR = 'dondurmaci-kizlar-pul';
const AY_BICIMI = /^\d{4}-(0[1-9]|1[0-2])$/;

export const ESIK_SIRASI: ToplamTuru[] = ['musteri', 'mukemmel', 'besYildiz', 'hedef'];

export interface Esik {
  tur: ToplamTuru;
  hedef: number;
}

// Koleksiyonun ilk ayından n ay sonrası: ayEkle('2027-01', 13) → '2028-02'
function ayEkle(ay: string, n: number): string {
  const sira = Number(ay.slice(0, 4)) * 12 + Number(ay.slice(5, 7)) - 1 + n;
  return `${Math.floor(sira / 12)}-${String((sira % 12) + 1).padStart(2, '0')}`;
}

export function kazanilanAylar(): string[] {
  try {
    const h = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    if (Array.isArray(h)) return [...new Set(h.filter((a): a is string => typeof a === 'string' && AY_BICIMI.test(a)))].sort();
  } catch {
    // Okunamadı; koleksiyon boş görünür.
  }
  return [];
}

// n. eşik (0'dan): türü sıradan, sayısı ayardan × tur
export function esik(n: number): Esik {
  const tur = ESIK_SIRASI[n % ESIK_SIRASI.length];
  const kat = Math.floor(n / ESIK_SIRASI.length) + 1;
  return { tur, hedef: Math.max(1, AYAR.pul[tur]) * kat };
}

// Sıradaki pul: hangi ay ve hangi eşikle gelir
export function siradakiPul(kazanilan: string[] = kazanilanAylar()) {
  return { ay: ayEkle(PUL_BASLANGIC, kazanilan.length), esik: esik(kazanilan.length) };
}

// Toplamlar eşiği geçtiyse sıradaki pulu (gerekirse arka arkaya birkaçını) verir.
// Yeni kazanılan ayları döndürür.
export function pullariKontrolEt(t: Toplamlar = toplamlar()): string[] {
  const liste = kazanilanAylar();
  const yeni: string[] = [];
  for (;;) {
    const s = siradakiPul(liste);
    if (t[s.esik.tur] < s.esik.hedef) break;
    liste.push(s.ay);
    yeni.push(s.ay);
  }
  if (yeni.length) {
    try {
      localStorage.setItem(ANAHTAR, JSON.stringify(liste));
    } catch {
      // Saklanamadı; oyun sürer.
    }
  }
  return yeni;
}
