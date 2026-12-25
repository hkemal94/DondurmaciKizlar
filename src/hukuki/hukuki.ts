// Ayarlar → Hakkında'daki metinler (çıkışa hazırlık, 8 Aralık 2026; belge 0.29): gizlilik politikası,
// kullanım koşulları, KVKK aydınlatma metni, lisanslar ve emeği geçenler. Tek kaynak hukuki.json
// (Türkçe ve İngilizce birlikte); herkese açık sayfalar da oradan üretilir (araclar/hukuki-sayfalari.mjs).
// Uzun hukuki metinler bu yüzden src/metinler'de değil burada. Hukuki metinler TASLAK: hukuki kontrol bekliyor.
import VERI from './hukuki.json';
import { dilOku } from '../metinler';
import { TELEFON } from '../arayuz/telefon';

export type HukukiSayfaId = 'gizlilik' | 'kosullar' | 'kvkk' | 'lisanslar';
// Hakkında'daki sıra
export const HUKUKI_SAYFALAR: HukukiSayfaId[] = ['gizlilik', 'kosullar', 'kvkk', 'lisanslar'];

export interface HukukiSayfa {
  baslik: string;
  taslak: string | null;
  bolumler: { baslik: string; paragraflar: string[] }[];
  not?: string;
}

// {veriSorumlusu} ve {destek} yerine dosyadaki değer (veri sorumlusu H. Kemal Gündoğdu (Kems Company) · contact@kems.company, Kemal 14 Aralık 2026)
const doldur = (s: string) => s.split('{veriSorumlusu}').join(VERI.veriSorumlusu).split('{destek}').join(VERI.destek);

export const DESTEK_EPOSTASI: string = VERI.destek;

// Herkese açık sayfanın adı (oyunun yayın adresine göre; base './'). Telefon uygulamasında web'deki sayfa açılır
export function herkeseAcikAdres(id: HukukiSayfaId): string | null {
  const dosya = VERI.sayfalar[id].dosya;
  if (!dosya) return null;
  return (TELEFON ? 'https://hkemal94.github.io/DondurmaciKizlar/' : import.meta.env.BASE_URL) + dosya;
}

// Kemal'in dolduracağı satır (ör. "[Kemal: emeği geçenler]") dolana kadar ekranda hiç görünmez;
// mağaza derlemesi hatırlatır (scripts/yer-tutucu-denetimi.mjs)
const dolmamis = (s: string) => /\[Kemal\b/.test(s);

export function hukukiSayfa(id: HukukiSayfaId): HukukiSayfa {
  const s = (VERI.sayfalar[id] as unknown as Record<'tr' | 'en', HukukiSayfa>)[dilOku()];
  return {
    baslik: s.baslik,
    taslak: s.taslak,
    bolumler: s.bolumler.map((b) => ({ baslik: doldur(b.baslik), paragraflar: b.paragraflar.filter((p) => !dolmamis(p)).map(doldur) })),
    not: s.not,
  };
}
