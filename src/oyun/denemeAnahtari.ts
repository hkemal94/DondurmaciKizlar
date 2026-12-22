import { useSyncExternalStore } from 'react';

// GİZLİ DENEME ANAHTARI (Kemal, 5 Aralık 2026: "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu anla";
// seçim "gizli deneme anahtarı", dört oyunda aynı). İki aşamalı giriş (Kemal, 13 Aralık 2026: "7 kere falan basmak
// istemiyorum; ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin, orada da basit bir şifre
// olsun"; öbür üç oyundaki gibi): Ayarlar → Hakkında → Sürüm satırı (açılır) → "Deneme kodu" düğmesi → kod alanı ve
// "Aç". Doğru kod girilince bu telefon "deneme" olur ve telefonda hatırlanır; yanlış kodda alan sessizce kapanır.
// Deneme modunda dükkân seviyesi kilitleri (çeşit, içecek, eşya, görünüş, tabela, vitrin, ışık, parça, arazi, yardımcı)
// açık; alırken para yine gider, exp ve seviye normal işler (kilit açmak ilerlemeyi doldurmaz). Para tarafı ayrı:
// geliştirme jetonu (belge 0.8). Deneme dükkânından (denemeDukkani.ts, ayrı kayıt yuvası) bağımsızdır; ikisi birlikte de
// çalışır. Gerçek bir kilit değil: kod kaynakta ve web sürümünün dosyalarında okunabilir.
//
// Mağaza sürümünde giriş hiç yok (22 Aralık 2026; öbür üç oyundaki yöntem, docs/deneme-girisi.md): derleme ayarı
// VITE_DENEME_GIRISI=kapali (.env.magaza, `npm run build:magaza`). O derlemede Sürüm satırı düz yazıdır, telefonda kayıtlı
// deneme modu açılmaz; kod ve giriş paketten çıkar. Web'de (GitHub Pages, `npm run build`) giriş açık.

// Derleme anında sabitlenir: mağaza derlemesinde false.
export const DENEME_GIRISI: boolean = import.meta.env.VITE_DENEME_GIRISI !== 'kapali';

export const DENEME_KODU = 'komuta'; // DENEME; öbür üç oyunla aynı
const ANAHTAR = 'dondurmaci-kizlar-deneme-modu';

function oku(): boolean {
  try {
    return localStorage.getItem(ANAHTAR) === '1';
  } catch {
    return false;
  }
}

let acik = DENEME_GIRISI && typeof window !== 'undefined' ? oku() : false;
const dinleyenler = new Set<() => void>();

export const denemeModuAcik = (): boolean => DENEME_GIRISI && acik;

export function denemeModuAyarla(ac: boolean): void {
  if (!DENEME_GIRISI) return;
  acik = ac;
  try {
    if (ac) localStorage.setItem(ANAHTAR, '1');
    else localStorage.removeItem(ANAHTAR);
  } catch {
    // Saklanamazsa yalnız bu açılışta geçerli.
  }
  dinleyenler.forEach((d) => d());
}

// Ekranda deneme moduna bağlı parça (akıcılık göstergesi, Hakkında) açılıp kapanınca yenilenir.
export const useDenemeModu = (): boolean =>
  useSyncExternalStore((d) => {
    dinleyenler.add(d);
    return () => dinleyenler.delete(d);
  }, denemeModuAcik);

// Kod doğruysa deneme modunu açar. Büyük-küçük harf ve baştaki, sondaki boşluk önemsiz.
export function denemeKoduDene(kod: string): boolean {
  if (!DENEME_GIRISI || kod.trim().toLocaleLowerCase('tr-TR') !== DENEME_KODU) return false;
  denemeModuAyarla(true);
  return true;
}
