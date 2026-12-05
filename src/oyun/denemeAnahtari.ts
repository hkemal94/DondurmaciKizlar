import { AYAR } from './ayarlar';

// GİZLİ DENEME ANAHTARI (Kemal, 5 Aralık 2026: "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu anla";
// seçim "gizli deneme anahtarı", dört oyunda aynı). Ayarlar'daki Sürüm satırına 7 kez art arda dokununca kod penceresi
// açılır; doğru kod girilince bu telefon "deneme" olur ve telefonda hatırlanır. Deneme modunda dükkân seviyesi
// kilitleri (çeşit, içecek, eşya, görünüş, tabela, vitrin, ışık, parça, arazi, yardımcı) açık; alırken para yine
// gider, exp ve seviye normal işler (kilit açmak ilerlemeyi doldurmaz). Para tarafı ayrı: geliştirme jetonu (belge 0.8).
// Deneme dükkânından (denemeDukkani.ts, ayrı kayıt yuvası) bağımsızdır; ikisi birlikte de çalışır.
// Kod tek yerde: ayarlar.json → para → denemeKodu, geliştirme jetonunun yanında (DENEME). Yayından önce kalkar.

export const DENEME_KODU = String(AYAR.para.denemeKodu); // DENEME
const ANAHTAR = 'dondurmaci-kizlar-deneme-modu';

function oku(): boolean {
  try {
    return localStorage.getItem(ANAHTAR) === '1';
  } catch {
    return false;
  }
}

let acik = typeof window !== 'undefined' ? oku() : false;

export const denemeModuAcik = (): boolean => acik;

export function denemeModuAyarla(ac: boolean): void {
  acik = ac;
  try {
    if (ac) localStorage.setItem(ANAHTAR, '1');
    else localStorage.removeItem(ANAHTAR);
  } catch {
    // Saklanamazsa yalnız bu açılışta geçerli.
  }
}

// Kod doğruysa deneme modunu açar.
export function denemeKoduDene(kod: string): boolean {
  if (kod.trim() !== DENEME_KODU) return false;
  denemeModuAyarla(true);
  return true;
}

// Sürüm satırına art arda dokunuş: dokunuşlar arası en çok 1,5 sn; yedincide true döner.
const GEREKEN_DOKUNUS = 7;
const DOKUNUS_ARASI = 1500;
let sayac = 0;
let son = 0;
export function surumDokunusu(simdi = Date.now()): boolean {
  sayac = simdi - son <= DOKUNUS_ARASI ? sayac + 1 : 1;
  son = simdi;
  if (sayac < GEREKEN_DOKUNUS) return false;
  sayac = 0;
  return true;
}
