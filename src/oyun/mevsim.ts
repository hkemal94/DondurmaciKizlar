import { AYAR } from './ayarlar';
import { denemeModuAcik } from './denemeAnahtari';

// MEVSİM (belge 0.25; Kemal, 5 Aralık 2026): kış oyunun kendi takviminde gelir. Belli sayıda oyun
// ayı yazdan sonra kış, sonra yaz döner (gerçek takvime bakmaz). Bir ay, yaz ve kışın kaç ay sürdüğü
// ayar dosyasında (mevsim bölümü), hepsi DENEME. Takvim kayıttaki `mevsimBasi` gününden sayılır:
// yeni oyunda 1. gün; bu sürümden önceki kayıtlarda yüklendiği gün (eski oyuncu habersiz kışa düşmesin).

export type Mevsim = 'yaz' | 'kis';
const M = AYAR.mevsim;

function yazGunu() {
  return Math.max(1, M.yazAy) * Math.max(1, M.ayGunu);
}
function kisGunu() {
  return Math.max(0, M.kisAy) * Math.max(1, M.ayGunu);
}

// Döngüde kaçıncı gün (0'dan)
function donguGunu(gun: number, basi: number) {
  const uzunluk = yazGunu() + kisGunu();
  return (((gun - basi) % uzunluk) + uzunluk) % uzunluk;
}

// Takvime göre mevsim (deneme anahtarı hariç)
export function takvimMevsimi(gun: number, basi: number): Mevsim {
  return kisGunu() > 0 && donguGunu(gun, basi) >= yazGunu() ? 'kis' : 'yaz';
}

// Yazdaysak kışa kaç gün var (kış yoksa null)
export function kisaKalanGun(gun: number, basi: number): number | null {
  if (kisGunu() === 0 || takvimMevsimi(gun, basi) === 'kis') return null;
  return yazGunu() - donguGunu(gun, basi);
}

// Mevsimin ilk günü mü
export function mevsimIlkGunu(gun: number, basi: number) {
  const g = donguGunu(gun, basi);
  return g === 0 || g === yazGunu();
}

// ---- "Kışı göster" (yalnız deneme modunda; Ayarlar → Sürüm'ün altında) ----
// Kemal'in kışı beklemeden görmesi için: açıkken takvim ne derse desin oyun kışta. Telefonda
// hatırlanır (oyun kaydından ayrı); deneme modu kapanınca etkisi kalmaz.
const ANAHTAR = 'dondurmaci-kizlar-kisi-goster';
let kisiGoster = (() => {
  try {
    return typeof window !== 'undefined' && localStorage.getItem(ANAHTAR) === '1';
  } catch {
    return false;
  }
})();

export const kisiGosterAcik = (): boolean => kisiGoster && denemeModuAcik();

export function kisiGosterYaz(ac: boolean) {
  kisiGoster = ac;
  try {
    if (ac) localStorage.setItem(ANAHTAR, '1');
    else localStorage.removeItem(ANAHTAR);
  } catch {
    // yalnız bu açılışta geçerli
  }
}

export function mevsimHesapla(gun: number, basi: number): Mevsim {
  return kisiGosterAcik() ? 'kis' : takvimMevsimi(gun, basi);
}
